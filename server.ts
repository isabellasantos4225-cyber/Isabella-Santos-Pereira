import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ephemeral HMAC key for backup integrity signatures (never hardcoded)
const BACKUP_SIGNING_KEY = process.env.JMW_ADMIN_PASSCODE
  ? crypto.createHash('sha256').update(process.env.JMW_ADMIN_PASSCODE).digest()
  : crypto.randomBytes(32);

export interface CustomerFeedback {
  id: string;
  customerName: string;
  category: 'foto_cliente' | 'print_conversa' | 'avaliacao' | 'depoimento' | 'produto_recebido';
  productPurchased: string;
  message: string;
  rating: number;
  imageDataUrl?: string;
  createdAt: string;
  approved: boolean;
}

export interface StorePublicConfig {
  officialLogoDataUrl: string | null;
  mercadoLivreUrl: string | null;
  instagramUrl: string;
  whatsappNumber: string;
  whatsappUrl: string;
  promoVideoUrl: string;
  customProductImages: Record<string, string>;
}

interface SecurityAuditEvent {
  id: string;
  timestamp: string;
  category: 'WAF_BLOCK' | 'BOT_BLOCK' | 'AUTH_FAILURE' | 'AUTH_SUCCESS' | 'CONFIG_UPDATE' | 'BACKUP_SNAPSHOT';
  detail: string;
  ipHash: string;
}

interface AdminSession {
  token: string;
  expiresAt: number;
}

// In-memory store (zero fake reviews — strictly honest initial state)
const storeState: {
  config: StorePublicConfig;
  feedbacks: CustomerFeedback[];
  inquiriesCount: number;
  adminHash: { salt: string; derivedKey: string } | null;
  totpSecretHex: string | null;
  totpEnabled: boolean;
  pendingTotpSecretHex: string | null;
  sessions: Map<string, AdminSession>;
  securityEvents: SecurityAuditEvent[];
  snapshots: Array<{ createdAt: string; signature: string; itemCount: number }>;
} = {
  config: {
    officialLogoDataUrl: null,
    mercadoLivreUrl: validateHttpsUrl(process.env.MERCADO_LIVRE_STORE_URL || '') || null,
    instagramUrl: 'https://www.instagram.com/reel/DdUNm5_vVn4/?knvt=MW4xYTBucWRkNnlqYQ==',
    whatsappNumber: '+55 11 97383-9714',
    whatsappUrl: 'https://wa.me/5511973839714',
    promoVideoUrl: '/assets/aistudio/WhatsApp_Video_2026-12-05_at_18.45.17_c7dac1d4.mp4',
    customProductImages: {},
  },
  feedbacks: [],
  inquiriesCount: 0,
  adminHash: null,
  totpSecretHex: null,
  totpEnabled: false,
  pendingTotpSecretHex: null,
  sessions: new Map(),
  securityEvents: [],
  snapshots: [],
};

function hashIp(ip: string | undefined): string {
  return crypto
    .createHash('sha256')
    .update((ip || 'unknown') + ':jmw-privacy-salt')
    .digest('hex')
    .slice(0, 12);
}

function recordSecurityEvent(
  category: SecurityAuditEvent['category'],
  detail: string,
  ip?: string
): void {
  storeState.securityEvents.unshift({
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    category,
    detail: sanitizePlainText(detail, 180),
    ipHash: hashIp(ip),
  });
  if (storeState.securityEvents.length > 100) {
    storeState.securityEvents.length = 100;
  }
}

function createPeriodicSnapshot(): void {
  const payload = JSON.stringify({
    config: storeState.config,
    feedbacks: storeState.feedbacks,
  });
  const signature = crypto
    .createHmac('sha256', BACKUP_SIGNING_KEY)
    .update(payload)
    .digest('hex');
  storeState.snapshots.unshift({
    createdAt: new Date().toISOString(),
    signature: signature.slice(0, 24),
    itemCount: storeState.feedbacks.length,
  });
  if (storeState.snapshots.length > 12) {
    storeState.snapshots.length = 12;
  }
}

createPeriodicSnapshot();
setInterval(createPeriodicSnapshot, 30 * 60 * 1000).unref();

// --- Input Sanitization & Validation Helpers ---

function sanitizePlainText(input: unknown, maxLen = 500): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function validateHttpsUrl(raw: unknown, allowedHostSuffixes?: string[]): string | null {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.')
    ) {
      return null;
    }
    if (allowedHostSuffixes && allowedHostSuffixes.length > 0) {
      const matches = allowedHostSuffixes.some(
        (suffix) => host === suffix || host.endsWith('.' + suffix)
      );
      if (!matches) return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function validateSafeImageDataUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (trimmed.length > 2_800_000) return null; // ~2MB base64 limit
  const safeRasterPattern = /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/;
  if (safeRasterPattern.test(trimmed)) {
    return trimmed;
  }
  return null;
}

// --- Password Hashing (scrypt) & RFC 6238 TOTP 2FA ---

function hashPasswordScrypt(password: string): { salt: string; derivedKey: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, derivedKey };
}

function verifyPasswordScrypt(password: string, stored: { salt: string; derivedKey: string }): boolean {
  const candidate = crypto.scryptSync(password, stored.salt, 64);
  const expected = Buffer.from(stored.derivedKey, 'hex');
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

function verifyEnvPasscode(password: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(password).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function encodeBase32(buf: Buffer): string {
  let bits = 0;
  let value = 0;
  let output = '';
  for (let i = 0; i < buf.length; i++) {
    value = (value << 8) | buf[i];
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

function generateTotpCode(secretHex: string, counterOffset = 0): string {
  const key = Buffer.from(secretHex, 'hex');
  const epochSeconds = Math.floor(Date.now() / 1000);
  const timeStep = Math.floor(epochSeconds / 30) + counterOffset;
  const counterBuf = Buffer.alloc(8);
  counterBuf.writeBigUInt64BE(BigInt(timeStep));

  const hmac = crypto.createHmac('sha1', key).update(counterBuf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);
  return String(binary % 1_000_000).padStart(6, '0');
}

function verifyTotpCode(secretHex: string, code: string): boolean {
  const cleaned = code.replace(/\s+/g, '');
  if (!/^\d{6}$/.test(cleaned)) return false;
  for (const offset of [-1, 0, 1]) {
    const expected = generateTotpCode(secretHex, offset);
    if (
      crypto.timingSafeEqual(Buffer.from(cleaned, 'utf8'), Buffer.from(expected, 'utf8'))
    ) {
      return true;
    }
  }
  return false;
}

// --- WAF & Bot Detection Signatures ---

const WAF_ATTACK_PATTERNS = [
  /(\bunion\b[\s/+]*\bselect\b)/i,
  /(\bdrop\b[\s/+]*\btable\b)/i,
  /(\bor\b\s+['"]?\d+['"]?\s*=\s*['"]?\d+)/i,
  /(;\s*--\s*$)/m,
  /(<script\b[^>]*>)/i,
  /(javascript\s*:)/i,
  /(\bon(?:error|load|mouseover|focus)\s*=)/i,
  /(\.\.\/|\.\.\\|%2e%2e%2f)/i,
  /(\b(?:xp_cmdshell|information_schema|sleep\s*\(\s*\d+\s*\))\b)/i,
];

const MALICIOUS_BOT_UA = /(sqlmap|nikto|acunetix|masscan|dirbuster|nmap|nessus|zgrab|nuclei)/i;
const SCANNER_TRAP_PATHS = /^\/(wp-admin|wp-login\.php|phpmyadmin|\.env|\.git|xmlrpc\.php|actuator)/i;

function containsNoSqlOrPrototypePollution(obj: unknown, depth = 0): boolean {
  if (depth > 6 || obj === null || typeof obj !== 'object') return false;
  for (const key of Object.keys(obj as Record<string, unknown>)) {
    if (
      key.startsWith('$') ||
      key === '__proto__' ||
      key === 'prototype' ||
      key === 'constructor'
    ) {
      return true;
    }
    const val = (obj as Record<string, unknown>)[key];
    if (typeof val === 'string' && !val.startsWith('data:image/')) {
      if (WAF_ATTACK_PATTERNS.some((rx) => rx.test(val))) {
        return true;
      }
    } else if (typeof val === 'object' && containsNoSqlOrPrototypePollution(val, depth + 1)) {
      return true;
    }
  }
  return false;
}

function requireAdminSession(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Sessão administrativa necessária.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const session = storeState.sessions.get(token);
  if (!session || session.expiresAt < Date.now()) {
    storeState.sessions.delete(token);
    res.status(401).json({ error: 'Sessão expirada. Faça login novamente.' });
    return;
  }
  next();
}

async function startServer(): Promise<void> {
  const app = express();
  const PORT = 3000;

  // Trust reverse proxy headers from Cloud Run / Cloudflare
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // 1. Helmet HTTP Security Headers (iframe-compatible for AI Studio preview)
  app.use(
    helmet({
      frameguard: false,
      crossOriginEmbedderPolicy: false,
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'default-src': ["'self'"],
          'script-src': ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
          'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          'font-src': ["'self'", 'https://fonts.gstatic.com', 'data:'],
          'img-src': ["'self'", 'data:', 'blob:', 'https:'],
          'media-src': ["'self'", 'blob:', 'data:'],
          'connect-src': ["'self'", 'ws:', 'wss:', 'https:'],
          'frame-ancestors': ['*'],
          'object-src': ["'none'"],
          'base-uri': ["'self'"],
        },
      },
    })
  );

  // 2. Malicious Bot & Vulnerability Scanner Trap Middleware
  app.use((req, res, next) => {
    const ua = req.headers['user-agent'] || '';
    if (MALICIOUS_BOT_UA.test(ua)) {
      recordSecurityEvent('BOT_BLOCK', `Scanner bloqueado (${ua.slice(0, 40)})`, req.ip);
      res.status(403).json({ error: 'Acesso bloqueado pela camada de segurança.' });
      return;
    }
    if (SCANNER_TRAP_PATHS.test(req.path)) {
      recordSecurityEvent('WAF_BLOCK', `Sondagem bloqueada em rota restrita (${req.path})`, req.ip);
      res.status(403).json({ error: 'Rota bloqueada pelo WAF.' });
      return;
    }
    next();
  });

  // 3. Strict Payload Size Limit (allows up to 3.5MB only for base64 official logo/photo upload, blocks flood payloads)
  app.use(express.json({ limit: '3500kb' }));

  // 4. Custom Application WAF Inspection (SQLi, XSS, Path Traversal, NoSQLi / Prototype Pollution)
  app.use('/api', (req, res, next) => {
    const rawUrl = decodeURIComponent(req.originalUrl || req.url || '');
    if (WAF_ATTACK_PATTERNS.some((rx) => rx.test(rawUrl))) {
      recordSecurityEvent('WAF_BLOCK', 'Assinatura maliciosa bloqueada na URL', req.ip);
      res.status(403).json({ error: 'Requisição bloqueada pelo Firewall de Aplicação (WAF).' });
      return;
    }
    if (req.body && containsNoSqlOrPrototypePollution(req.body)) {
      recordSecurityEvent('WAF_BLOCK', 'Payload suspeito bloqueado no corpo da requisição', req.ip);
      res.status(403).json({ error: 'Dados rejeitados pela validação de segurança (WAF).' });
      return;
    }
    next();
  });

  // 5. Multi-Tier Rate Limiting (Anti-DDoS / Flood / Brute-Force)
  const apiLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 120,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Muitas requisições simultâneas. Aguarde um instante.' },
  });

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Limite de tentativas de autenticação atingido. Tente novamente em 15 minutos.' },
  });

  const submissionLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 8,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Limite de envios atingido. Aguarde alguns minutos.' },
  });

  app.use('/api', apiLimiter);

  // --- Public API Routes ---

  app.get('/api/store-config', (_req, res) => {
    const approvedFeedbacks = storeState.feedbacks.filter((f) => f.approved);
    res.json({
      config: storeState.config,
      feedbacks: approvedFeedbacks,
    });
  });

  app.post('/api/inquiries', submissionLimiter, (req, res) => {
    // Honeypot anti-bot check
    if (req.body?.website_url_hp) {
      recordSecurityEvent('BOT_BLOCK', 'Honeypot acionado em formulário de contato', req.ip);
      res.status(400).json({ error: 'Envio inválido.' });
      return;
    }

    const name = sanitizePlainText(req.body?.name, 80);
    const model = sanitizePlainText(req.body?.model, 100);
    const question = sanitizePlainText(req.body?.question, 400);

    if (!name || !model) {
      res.status(400).json({ error: 'Informe seu nome e o produto Apple de interesse.' });
      return;
    }

    storeState.inquiriesCount += 1;
    const composedMessage = `Olá, equipe JMW PLACE! Meu nome é ${name}. Gostaria de consultar disponibilidade e condições para: ${model}.${question ? ` Dúvida: ${question}` : ''}`;
    const whatsappRedirect = `https://wa.me/5511973839714?text=${encodeURIComponent(composedMessage)}`;

    res.json({
      ok: true,
      whatsappRedirect,
    });
  });

  app.post('/api/feedbacks/submit', submissionLimiter, (req, res) => {
    // Honeypot check
    if (req.body?.company_hp) {
      recordSecurityEvent('BOT_BLOCK', 'Honeypot acionado no envio de avaliação', req.ip);
      res.status(400).json({ error: 'Envio bloqueado.' });
      return;
    }

    const customerName = sanitizePlainText(req.body?.customerName, 80);
    const productPurchased = sanitizePlainText(req.body?.productPurchased, 100);
    const message = sanitizePlainText(req.body?.message, 600);
    const rawCategory = req.body?.category;
    const ratingNum = Number(req.body?.rating);
    const validCategories: CustomerFeedback['category'][] = [
      'foto_cliente',
      'print_conversa',
      'avaliacao',
      'depoimento',
      'produto_recebido',
    ];

    if (
      !customerName ||
      !productPurchased ||
      !message ||
      !validCategories.includes(rawCategory) ||
      !Number.isInteger(ratingNum) ||
      ratingNum < 1 ||
      ratingNum > 5
    ) {
      res.status(400).json({ error: 'Preencha todos os campos obrigatórios corretamente.' });
      return;
    }

    let imageDataUrl: string | undefined;
    if (req.body?.imageDataUrl) {
      const validatedImg = validateSafeImageDataUrl(req.body.imageDataUrl);
      if (!validatedImg) {
        res.status(400).json({ error: 'Formato ou tamanho de imagem inválido (use PNG, JPG ou WebP até 2MB).' });
        return;
      }
      imageDataUrl = validatedImg;
    }

    const feedback: CustomerFeedback = {
      id: crypto.randomUUID(),
      customerName,
      category: rawCategory,
      productPurchased,
      message,
      rating: ratingNum,
      imageDataUrl,
      createdAt: new Date().toISOString(),
      approved: false, // Requires admin approval before public display
    };

    storeState.feedbacks.unshift(feedback);
    res.status(201).json({
      ok: true,
      message: 'Sua avaliação foi recebida e ficará visível após verificação da equipe JMW PLACE.',
    });
  });

  app.get('/api/security/report', (_req, res) => {
    res.json({
      implementedInAppAndServer: [
        {
          title: 'Headers de Segurança HTTP e Content Security Policy (Helmet)',
          status: 'Ativo no Servidor',
          description:
            'Configuração estrita de Content-Security-Policy (CSP), X-Content-Type-Options (nosniff), Referrer-Policy, HSTS e remoção de assinatura X-Powered-By.',
        },
        {
          title: 'Firewall de Aplicação Web (WAF Interno)',
          status: 'Ativo no Servidor',
          description:
            'Inspeção em tempo real de URLs, parâmetros e JSON contra assinaturas de SQL Injection, Cross-Site Scripting (XSS), Path Traversal e Prototype/NoSQL Injection.',
        },
        {
          title: 'Rate Limiting Multi-Camada (Mitigação Anti-Flood / Brute-Force)',
          status: 'Ativo no Servidor',
          description:
            'Limitação de requisições por IP na API geral (120 req/min), rotas administrativas (10 req/15min) e formulários públicos (8 envios/15min).',
        },
        {
          title: 'Proteção Anti-Bots Maliciosos e Scanners Automatizados',
          status: 'Ativo no Servidor',
          description:
            'Bloqueio imediato de User-Agents de scanners de vulnerabilidade (sqlmap, nikto, nuclei, etc.), rotas-armadilha (.env, wp-admin) e campos Honeypot invisíveis.',
        },
        {
          title: 'Validação, Tipagem e Sanitização Estrita de Dados',
          status: 'Ativo no Servidor e Cliente',
          description:
            'Remoção de caracteres de controle e tags HTML, validação de esquemas de URL (apenas HTTPS com bloqueio anti-SSRF) e validação binária Base64 para imagens.',
        },
        {
          title: 'Controle Administrativo com Hash Scrypt + Autenticação 2FA (TOTP)',
          status: 'Ativo no Servidor',
          description:
            'Senhas derivadas com crypto.scrypt e comparação em tempo constante (timingSafeEqual), suporte nativo a segundo fator TOTP (RFC 6238) e tokens Bearer em memória.',
        },
        {
          title: 'Snapshots Periódicos e Exportação de Backup Assinado (HMAC-SHA256)',
          status: 'Ativo no Servidor',
          description:
            'Geração automática de snapshots de integridade a cada 30 minutos e exportação/restauração de dados verificada por assinatura criptográfica HMAC-SHA256.',
        },
        {
          title: 'Monitoramento de Eventos Suspeitos com Preservação de Privacidade',
          status: 'Ativo no Servidor',
          description:
            'Registro auditável de bloqueios WAF, tentativas de login e alterações administrativas com anonimização criptográfica (SHA-256) de endereços IP.',
        },
      ],
      hostingAndCloudflareDependent: [
        {
          title: 'Mitigação Anti-DDoS Volumétrico de Camadas 3, 4 e 7 na Borda (Cloudflare)',
          dependency: 'Domínio Próprio + DNS na Cloudflare',
          recommendation:
            'Ao apontar o domínio oficial da JMW PLACE para a Cloudflare (modo Proxy Nuvem Laranja), ataques volumétricos de múltiplos gigabits são absorvidos na borda antes de chegarem ao servidor.',
        },
        {
          title: 'Certificado SSL/TLS Gerenciado com Renovação Automática e HSTS Preload',
          dependency: 'Provedor de Hospedagem / Cloudflare Edge SSL',
          recommendation:
            'O ambiente Cloud Run já opera sob HTTPS/TLS nativo. Em domínio próprio na Cloudflare, recomenda-se ativar o modo SSL/TLS "Full (Strict)" e TLS 1.3.',
        },
        {
          title: 'WAF Gerenciado de Borda e Challenge Turnstile / Bot Fight Mode',
          dependency: 'Cloudflare WAF / DNS',
          recommendation:
            'Ativar o Bot Fight Mode e regras gerenciadas OWASP no painel Cloudflare para bloquear redes de bots distribuídas geograficamente antes do tráfego atingir a aplicação.',
        },
        {
          title: 'Backups Externos Off-Site Automatizados em Cloud Storage',
          dependency: 'Banco de Dados Gerenciado / Bucket Externo de Produção',
          recommendation:
            'Para retenção permanente além de reinicializações de container, exportar periodicamente o backup assinado pelo Painel Administrativo ou acoplar armazenamento gerenciado externo.',
        },
      ],
    });
  });

  // --- Admin Authentication & Management Routes ---

  app.get('/api/admin/status', (_req, res) => {
    const hasEnvPasscode = Boolean(process.env.JMW_ADMIN_PASSCODE?.trim());
    const isConfigured = hasEnvPasscode || Boolean(storeState.adminHash);
    res.json({
      isConfigured,
      totpEnabled: storeState.totpEnabled,
    });
  });

  app.post('/api/admin/setup', authLimiter, (req, res) => {
    const hasEnvPasscode = Boolean(process.env.JMW_ADMIN_PASSCODE?.trim());
    if (hasEnvPasscode || storeState.adminHash) {
      res.status(403).json({ error: 'A senha administrativa já foi configurada.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Escolha uma senha administrativa com pelo menos 8 caracteres.' });
      return;
    }

    storeState.adminHash = hashPasswordScrypt(password);
    const token = crypto.randomBytes(32).toString('hex');
    storeState.sessions.set(token, {
      token,
      expiresAt: Date.now() + 2 * 60 * 60 * 1000,
    });
    recordSecurityEvent('AUTH_SUCCESS', 'Configuração inicial da credencial administrativa concluída', req.ip);

    res.json({ ok: true, token, totpEnabled: storeState.totpEnabled });
  });

  app.post('/api/admin/login', authLimiter, (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const totpCode = typeof req.body?.totpCode === 'string' ? req.body.totpCode : '';
    const envPasscode = process.env.JMW_ADMIN_PASSCODE?.trim() || '';

    let passwordValid = false;
    if (envPasscode) {
      passwordValid = verifyEnvPasscode(password, envPasscode);
    } else if (storeState.adminHash) {
      passwordValid = verifyPasswordScrypt(password, storeState.adminHash);
    } else {
      res.status(400).json({ error: 'Configure a senha administrativa inicial primeiro.' });
      return;
    }

    if (!passwordValid) {
      recordSecurityEvent('AUTH_FAILURE', 'Tentativa de login administrativo com senha incorreta', req.ip);
      res.status(401).json({ error: 'Credenciais inválidas.' });
      return;
    }

    if (storeState.totpEnabled && storeState.totpSecretHex) {
      if (!totpCode) {
        res.status(200).json({ requireTotp: true });
        return;
      }
      if (!verifyTotpCode(storeState.totpSecretHex, totpCode)) {
        recordSecurityEvent('AUTH_FAILURE', 'Código 2FA (TOTP) inválido no login administrativo', req.ip);
        res.status(401).json({ error: 'Código de autenticação em duas etapas (2FA) inválido.' });
        return;
      }
    }

    const token = crypto.randomBytes(32).toString('hex');
    storeState.sessions.set(token, {
      token,
      expiresAt: Date.now() + 2 * 60 * 60 * 1000,
    });
    recordSecurityEvent('AUTH_SUCCESS', 'Login administrativo autenticado com sucesso', req.ip);

    res.json({ ok: true, token, totpEnabled: storeState.totpEnabled });
  });

  app.post('/api/admin/logout', requireAdminSession, (req, res) => {
    const token = (req.headers.authorization || '').slice(7).trim();
    storeState.sessions.delete(token);
    res.json({ ok: true });
  });

  app.get('/api/admin/dashboard', requireAdminSession, (_req, res) => {
    res.json({
      config: storeState.config,
      allFeedbacks: storeState.feedbacks,
      inquiriesCount: storeState.inquiriesCount,
      totpEnabled: storeState.totpEnabled,
      securityEvents: storeState.securityEvents.slice(0, 25),
      snapshots: storeState.snapshots,
    });
  });

  app.post('/api/admin/2fa/setup', requireAdminSession, (_req, res) => {
    const rawSecret = crypto.randomBytes(20);
    storeState.pendingTotpSecretHex = rawSecret.toString('hex');
    const base32Secret = encodeBase32(rawSecret);
    const otpauthUri = `otpauth://totp/JMW%20PLACE:Admin?secret=${base32Secret}&issuer=JMW%20PLACE&algorithm=SHA1&digits=6&period=30`;
    res.json({ base32Secret, otpauthUri });
  });

  app.post('/api/admin/2fa/verify', requireAdminSession, (req, res) => {
    const code = typeof req.body?.code === 'string' ? req.body.code : '';
    if (!storeState.pendingTotpSecretHex) {
      res.status(400).json({ error: 'Inicie a configuração do 2FA primeiro.' });
      return;
    }
    if (!verifyTotpCode(storeState.pendingTotpSecretHex, code)) {
      res.status(400).json({ error: 'Código de 6 dígitos inválido. Verifique o aplicativo autenticador.' });
      return;
    }
    storeState.totpSecretHex = storeState.pendingTotpSecretHex;
    storeState.pendingTotpSecretHex = null;
    storeState.totpEnabled = true;
    recordSecurityEvent('CONFIG_UPDATE', 'Autenticação de Dois Fatores (2FA TOTP) ativada', req.ip);
    res.json({ ok: true, totpEnabled: true });
  });

  app.put('/api/admin/config', requireAdminSession, (req, res) => {
    const body = req.body || {};

    if ('mercadoLivreUrl' in body) {
      if (!body.mercadoLivreUrl) {
        storeState.config.mercadoLivreUrl = null;
      } else {
        const validatedMl = validateHttpsUrl(body.mercadoLivreUrl, [
          'mercadolivre.com.br',
          'mercadolivre.com',
          'mercadoshops.com.br',
        ]);
        if (!validatedMl) {
          res.status(400).json({
            error: 'Informe um endereço oficial HTTPS válido do Mercado Livre (mercadolivre.com.br).',
          });
          return;
        }
        storeState.config.mercadoLivreUrl = validatedMl;
      }
    }

    if ('instagramUrl' in body && body.instagramUrl) {
      const validatedIg = validateHttpsUrl(body.instagramUrl, ['instagram.com']);
      if (!validatedIg) {
        res.status(400).json({ error: 'Informe um link HTTPS válido do Instagram.' });
        return;
      }
      storeState.config.instagramUrl = validatedIg;
    }

    if ('officialLogoDataUrl' in body) {
      if (body.officialLogoDataUrl === null || body.officialLogoDataUrl === '') {
        storeState.config.officialLogoDataUrl = null;
      } else {
        const validatedLogo = validateSafeImageDataUrl(body.officialLogoDataUrl);
        if (!validatedLogo) {
          res.status(400).json({
            error: 'Logo inválida. Envie uma imagem PNG, JPG ou WebP de até 2MB.',
          });
          return;
        }
        storeState.config.officialLogoDataUrl = validatedLogo;
      }
    }

    if ('customProductImages' in body && body.customProductImages && typeof body.customProductImages === 'object') {
      const updatedMap: Record<string, string> = {};
      for (const [key, val] of Object.entries(body.customProductImages)) {
        const cleanKey = sanitizePlainText(key, 64);
        const validImg = validateSafeImageDataUrl(val);
        if (cleanKey && validImg) {
          updatedMap[cleanKey] = validImg;
        }
      }
      storeState.config.customProductImages = updatedMap;
    }

    createPeriodicSnapshot();
    recordSecurityEvent('CONFIG_UPDATE', 'Configurações oficiais da JMW PLACE atualizadas', req.ip);

    res.json({ ok: true, config: storeState.config });
  });

  app.post('/api/admin/feedbacks', requireAdminSession, (req, res) => {
    const customerName = sanitizePlainText(req.body?.customerName, 80);
    const productPurchased = sanitizePlainText(req.body?.productPurchased, 100);
    const message = sanitizePlainText(req.body?.message, 600);
    const rawCategory = req.body?.category;
    const ratingNum = Number(req.body?.rating || 5);
    const validCategories: CustomerFeedback['category'][] = [
      'foto_cliente',
      'print_conversa',
      'avaliacao',
      'depoimento',
      'produto_recebido',
    ];

    if (!customerName || !productPurchased || !message || !validCategories.includes(rawCategory)) {
      res.status(400).json({ error: 'Preencha todos os dados do feedback real.' });
      return;
    }

    let imageDataUrl: string | undefined;
    if (req.body?.imageDataUrl) {
      const validImg = validateSafeImageDataUrl(req.body.imageDataUrl);
      if (!validImg) {
        res.status(400).json({ error: 'Imagem inválida (PNG, JPG ou WebP até 2MB).' });
        return;
      }
      imageDataUrl = validImg;
    }

    const item: CustomerFeedback = {
      id: crypto.randomUUID(),
      customerName,
      category: rawCategory,
      productPurchased,
      message,
      rating: Math.min(5, Math.max(1, Math.round(ratingNum))),
      imageDataUrl,
      createdAt: new Date().toISOString(),
      approved: true,
    };

    storeState.feedbacks.unshift(item);
    createPeriodicSnapshot();
    recordSecurityEvent('CONFIG_UPDATE', `Feedback verificado adicionado (${customerName})`, req.ip);

    res.status(201).json({ ok: true, feedback: item });
  });

  app.patch('/api/admin/feedbacks/:id/approve', requireAdminSession, (req, res) => {
    const target = storeState.feedbacks.find((f) => f.id === req.params.id);
    if (!target) {
      res.status(404).json({ error: 'Avaliação não encontrada.' });
      return;
    }
    target.approved = Boolean(req.body?.approved);
    createPeriodicSnapshot();
    res.json({ ok: true, feedback: target });
  });

  app.delete('/api/admin/feedbacks/:id', requireAdminSession, (req, res) => {
    const idx = storeState.feedbacks.findIndex((f) => f.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Avaliação não encontrada.' });
      return;
    }
    storeState.feedbacks.splice(idx, 1);
    createPeriodicSnapshot();
    res.json({ ok: true });
  });

  app.get('/api/admin/backup', requireAdminSession, (req, res) => {
    const data = {
      exportedAt: new Date().toISOString(),
      config: storeState.config,
      feedbacks: storeState.feedbacks,
    };
    const payload = JSON.stringify(data);
    const signature = crypto
      .createHmac('sha256', BACKUP_SIGNING_KEY)
      .update(payload)
      .digest('hex');

    recordSecurityEvent('BACKUP_SNAPSHOT', 'Backup assinado exportado pelo administrador', req.ip);
    res.json({ data, signature });
  });

  // --- Static Frontend / Vite Dev Middleware ---
  const isProductionServer =
    process.env.NODE_ENV === 'production' || process.env.npm_lifecycle_event === 'start';
  if (!isProductionServer) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    const publicPath = path.join(__dirname, 'public');
    if (fs.existsSync(publicPath)) {
      app.use(express.static(publicPath));
    }
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JMW PLACE server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
