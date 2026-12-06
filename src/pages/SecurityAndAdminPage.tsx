import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  KeyRound,
  Lock,
  Server,
  Shield,
  Trash2,
  Upload,
} from 'lucide-react';
import { APPLE_CATALOG, APPLE_CATEGORIES } from '../data/appleCatalog';
import { CustomerFeedback, PageRoute, SecurityReportData, StorePublicConfig } from '../types';

/* ============================================================================
   SECTION 14: RELATÓRIO DE SEGURANÇA (SERVIDOR + CLOUDFLARE / HOSPEDAGEM)
   ============================================================================ */
export const SecurityReportPage: React.FC<{ onNavigate: (route: PageRoute) => void }> = ({
  onNavigate,
}) => {
  const [report, setReport] = useState<SecurityReportData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/security/report')
      .then((r) => r.json())
      .then((data) => {
        setReport(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      <div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-[#D4AF37] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a Central de Acesso</span>
        </button>
      </div>

      <header className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
          ARQUITETURA DE DEFESA · JMW PLACE
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Relatório de Segurança e Infraestrutura
        </h1>
        <p className="mt-3 text-base text-zinc-300 leading-relaxed">
          Transparência técnica sobre as camadas de segurança realmente configuradas no servidor e
          na aplicação web, e as medidas complementares recomendadas na camada de DNS/Hospedagem
          (Cloudflare).
        </p>
      </header>

      {loading ? (
        <div className="p-8 rounded-2xl bg-[#0C0E14] border border-white/10 text-sm text-zinc-400">
          Carregando diagnóstico de segurança do servidor...
        </div>
      ) : report ? (
        <>
          {/* Implemented in Server & Application */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-[#D4AF37]" />
              <h2 className="text-2xl font-bold text-white">
                1. Medidas Implementadas e Ativas no Servidor e Aplicação
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {report.implementedInAppAndServer.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl studio-card studio-card-gold border border-white/10 p-6 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tabular text-[#D4AF37]">0{idx + 1}</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{item.status}</span>
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Dependent on Hosting / Cloudflare Edge */}
          <section className="rounded-3xl studio-card studio-card-navy border border-blue-400/25 p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <Server className="w-6 h-6 text-[#93C5FD]" />
              <h2 className="text-2xl font-bold text-white">
                2. Medidas Dependentes da Hospedagem e Borda (Avaliação Cloudflare)
              </h2>
            </div>
            <p className="text-sm text-zinc-300 max-w-3xl leading-relaxed">
              Para proteção contra ataques DDoS volumétricos de rede (Camadas 3 e 4) que saturam a
              largura de banda antes de chegar ao servidor Node.js, a utilização da{' '}
              <strong className="text-white">Cloudflare</strong> na frente do domínio oficial da
              JMW PLACE é altamente recomendada:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {report.hostingAndCloudflareDependent.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl studio-card border border-white/10 p-6 space-y-2.5"
                >
                  <p className="text-xs text-[#93C5FD] font-medium">
                    Requisito: {item.dependency}
                  </p>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {item.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      <div className="pt-4 border-t border-white/10">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 hover:border-[#D4AF37] text-sm font-medium text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a Página Inicial</span>
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   PAINEL ADMINISTRATIVO PROTEGIDO (Logo Oficial, Links, Fotos e Feedbacks Reais)
   Session token held strictly in React memory (never localStorage)
   ============================================================================ */
interface AdminPortalProps {
  onConfigUpdated: () => Promise<void>;
  onNavigate: (route: PageRoute) => void;
}

export const AdminPortalPage: React.FC<AdminPortalProps> = ({ onConfigUpdated, onNavigate }) => {
  const [adminStatus, setAdminStatus] = useState<{
    isConfigured: boolean;
    totpEnabled: boolean;
  } | null>(null);

  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [needsTotpInput, setNeedsTotpInput] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Dashboard state
  const [dashConfig, setDashConfig] = useState<StorePublicConfig | null>(null);
  const [allFeedbacks, setAllFeedbacks] = useState<CustomerFeedback[]>([]);
  const [securityEvents, setSecurityEvents] = useState<
    Array<{ id: string; timestamp: string; category: string; detail: string; ipHash: string }>
  >([]);
  const [mlUrlInput, setMlUrlInput] = useState('');
  const [igUrlInput, setIgUrlInput] = useState('');
  const [selectedAssetSlot, setSelectedAssetSlot] = useState('hero');
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  // 2FA setup state
  const [totpSetupInfo, setTotpSetupInfo] = useState<{
    base32Secret: string;
    otpauthUri: string;
  } | null>(null);
  const [verify2faCode, setVerify2faCode] = useState('');

  // Admin direct feedback form
  const [fbName, setFbName] = useState('');
  const [fbProduct, setFbProduct] = useState('');
  const [fbCategory, setFbCategory] = useState<CustomerFeedback['category']>('depoimento');
  const [fbMessage, setFbMessage] = useState('');
  const [fbPhoto, setFbPhoto] = useState<string | undefined>(undefined);

  useEffect(() => {
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((d) => setAdminStatus(d))
      .catch(() => {});
  }, []);

  const loadDashboard = async (token: string) => {
    const res = await fetch('/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      setSessionToken(null);
      return;
    }
    const data = await res.json();
    setDashConfig(data.config);
    setMlUrlInput(data.config.mercadoLivreUrl || '');
    setIgUrlInput(data.config.instagramUrl || '');
    setAllFeedbacks(data.allFeedbacks || []);
    setSecurityEvents(data.securityEvents || []);
    setAdminStatus({ isConfigured: true, totpEnabled: data.totpEnabled });
  };

  const handleSetupOrLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const endpoint = adminStatus?.isConfigured ? '/api/admin/login' : '/api/admin/setup';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, totpCode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Falha na autenticação.');
        return;
      }
      if (data.requireTotp) {
        setNeedsTotpInput(true);
        return;
      }
      setSessionToken(data.token);
      setPassword('');
      setTotpCode('');
      await loadDashboard(data.token);
    } catch {
      setAuthError('Erro de comunicação com o servidor.');
    }
  };

  const readFileAsDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      if (file.size > 1_950_000) {
        reject(new Error('Envie uma imagem de até 1,9 MB (PNG, JPG ou WebP).'));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Falha ao ler arquivo.'));
      reader.readAsDataURL(file);
    });

  const handleSaveUrls = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionToken) return;
    setSaveBanner(null);
    const res = await fetch('/api/admin/config', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionToken}`,
      },
      body: JSON.stringify({
        mercadoLivreUrl: mlUrlInput.trim() || null,
        instagramUrl: igUrlInput.trim(),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setSaveBanner(`Erro: ${data.error}`);
      return;
    }
    setDashConfig(data.config);
    setSaveBanner('Links oficiais atualizados com sucesso!');
    await onConfigUpdated();
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !sessionToken) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify({ officialLogoDataUrl: dataUrl }),
      });
      const data = await res.json();
      if (res.ok) {
        setDashConfig(data.config);
        setSaveBanner('Logo oficial atualizada preservando proporções originais!');
        await onConfigUpdated();
      } else {
        setSaveBanner(`Erro: ${data.error}`);
      }
    } catch (err) {
      setSaveBanner(err instanceof Error ? err.message : 'Erro ao enviar logo.');
    }
  };

  const handleProductPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !sessionToken || !dashConfig) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const nextImages = {
        ...dashConfig.customProductImages,
        [selectedAssetSlot]: dataUrl,
      };
      const res = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify({ customProductImages: nextImages }),
      });
      const data = await res.json();
      if (res.ok) {
        setDashConfig(data.config);
        setSaveBanner('Imagem de produto atualizada com sucesso!');
        await onConfigUpdated();
      }
    } catch (err) {
      setSaveBanner(err instanceof Error ? err.message : 'Erro ao enviar foto.');
    }
  };

  const handleAddVerifiedFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionToken) return;
    const res = await fetch('/api/admin/feedbacks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionToken}`,
      },
      body: JSON.stringify({
        customerName: fbName,
        productPurchased: fbProduct,
        category: fbCategory,
        rating: 5,
        message: fbMessage,
        imageDataUrl: fbPhoto,
      }),
    });
    if (res.ok) {
      setFbName('');
      setFbProduct('');
      setFbMessage('');
      setFbPhoto(undefined);
      await loadDashboard(sessionToken);
      await onConfigUpdated();
      setSaveBanner('Feedback real publicado com sucesso!');
    }
  };

  const handleApproveToggle = async (id: string, approved: boolean) => {
    if (!sessionToken) return;
    await fetch(`/api/admin/feedbacks/${id}/approve`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionToken}`,
      },
      body: JSON.stringify({ approved }),
    });
    await loadDashboard(sessionToken);
    await onConfigUpdated();
  };

  const handleDeleteFeedback = async (id: string) => {
    if (!sessionToken) return;
    await fetch(`/api/admin/feedbacks/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${sessionToken}` },
    });
    await loadDashboard(sessionToken);
    await onConfigUpdated();
  };

  const handleStart2fa = async () => {
    if (!sessionToken) return;
    const res = await fetch('/api/admin/2fa/setup', {
      method: 'POST',
      headers: { Authorization: `Bearer ${sessionToken}` },
    });
    if (res.ok) {
      setTotpSetupInfo(await res.json());
    }
  };

  const handleVerify2fa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionToken) return;
    const res = await fetch('/api/admin/2fa/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionToken}`,
      },
      body: JSON.stringify({ code: verify2faCode }),
    });
    const data = await res.json();
    if (res.ok) {
      setTotpSetupInfo(null);
      setVerify2faCode('');
      setSaveBanner('Autenticação de 2 Fatores (2FA TOTP) ativada!');
      await loadDashboard(sessionToken);
    } else {
      setSaveBanner(`Erro 2FA: ${data.error}`);
    }
  };

  const handleExportBackup = async () => {
    if (!sessionToken) return;
    const res = await fetch('/api/admin/backup', {
      headers: { Authorization: `Bearer ${sessionToken}` },
    });
    if (!res.ok) return;
    const payload = await res.json();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jmw-place-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-[#D4AF37] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para o Site</span>
        </button>
      </div>

      {!sessionToken ? (
        <div className="max-w-md mx-auto rounded-2xl bg-[#0C0E14] border border-[#D4AF37]/35 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <Lock className="w-6 h-6 text-[#D4AF37]" />
            <div>
              <h1 className="text-xl font-bold text-white">Gestão Oficial JMW PLACE</h1>
              <p className="text-xs text-zinc-400">
                {adminStatus?.isConfigured
                  ? 'Acesso restrito protegido por criptografia Scrypt'
                  : 'Primeiro acesso: defina sua senha administrativa no servidor'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSetupOrLogin} className="space-y-4">
            <div>
              <label htmlFor="adm-pass" className="block text-xs font-medium text-zinc-300 mb-1.5">
                {adminStatus?.isConfigured
                  ? 'Senha Administrativa'
                  : 'Criar Senha Administrativa (mín. 8 caracteres)'}
              </label>
              <input
                id="adm-pass"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            {(needsTotpInput || adminStatus?.totpEnabled) && adminStatus?.isConfigured && (
              <div>
                <label htmlFor="adm-totp" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Código 2FA (6 dígitos do Autenticador)
                </label>
                <input
                  id="adm-totp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value)}
                  placeholder="000000"
                  className="w-full px-4 py-3 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white font-mono-tabular focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            )}

            {authError && <p className="text-xs text-[#EF4444]">{authError}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C453] text-[#050507] font-semibold text-sm transition-colors cursor-pointer"
            >
              {adminStatus?.isConfigured ? 'Autenticar no Painel' : 'Ativar Proteção Administrativa'}
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Painel Administrativo JMW PLACE
              </h1>
              <p className="text-sm text-zinc-400">
                Gerencie a logo oficial, link do Mercado Livre, fotos próprias dos produtos e feedbacks verificados.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleExportBackup}
                className="px-4 py-2 rounded-xl border border-[#D4AF37]/40 text-xs font-semibold text-[#F5E1A4] inline-flex items-center gap-2 hover:bg-[#D4AF37]/10 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Exportar Backup Assinado</span>
              </button>
            </div>
          </div>

          {saveBanner && (
            <div className="p-4 rounded-xl bg-[#0A1628] border border-[#D4AF37]/50 text-sm text-white">
              {saveBanner}
            </div>
          )}

          {/* 1. Upload Official Logo & Official Store Links */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#0C0E14] border border-white/10 p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-[#D4AF37]" />
                <span>Logo Oficial e Imagens Próprias</span>
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Anexe o arquivo original da logo JMW PLACE (PNG, JPG ou WebP). O sistema preserva
                100% da proporção original em todas as páginas sem recortes.
              </p>
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Enviar Logo Oficial JMW PLACE
                </label>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleLogoUpload}
                  className="w-full text-xs text-zinc-300 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#D4AF37] file:text-[#050507] file:font-semibold"
                />
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <label htmlFor="slot-sel" className="block text-xs font-medium text-zinc-300">
                  Substituir foto de vitrine ou produto específico
                </label>
                <select
                  id="slot-sel"
                  value={selectedAssetSlot}
                  onChange={(e) => setSelectedAssetSlot(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#06070A] border border-white/15 text-xs text-white"
                >
                  <option value="hero">Vitrine Principal (Página Inicial)</option>
                  {APPLE_CATEGORIES.map((c) => (
                    <option key={c.slug} value={`cat-${c.slug}`}>
                      Capa da Categoria: {c.title}
                    </option>
                  ))}
                  {APPLE_CATALOG.map((p) => (
                    <option key={p.id} value={p.id}>
                      Produto: {p.name}
                    </option>
                  ))}
                </select>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleProductPhotoUpload}
                  className="w-full text-xs text-zinc-300 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-white/15 file:text-white file:font-semibold"
                />
              </div>
            </div>

            <form
              onSubmit={handleSaveUrls}
              className="rounded-2xl bg-[#0C0E14] border border-white/10 p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-white">Endereços Oficiais de Venda</h2>
                <div>
                  <label htmlFor="ml-url" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Link Oficial da Loja no Mercado Livre
                  </label>
                  <input
                    id="ml-url"
                    type="url"
                    value={mlUrlInput}
                    onChange={(e) => setMlUrlInput(e.target.value)}
                    placeholder="https://lista.mercadolivre.com.br/..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white placeholder-zinc-500"
                  />
                </div>
                <div>
                  <label htmlFor="ig-url" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Link Oficial do Instagram
                  </label>
                  <input
                    id="ig-url"
                    type="url"
                    value={igUrlInput}
                    onChange={(e) => setIgUrlInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C453] text-[#050507] font-semibold text-sm cursor-pointer"
              >
                Salvar Endereços Oficiais
              </button>
            </form>
          </div>

          {/* 2. Manage Real Customer Feedbacks */}
          <div className="rounded-2xl bg-[#0C0E14] border border-white/10 p-6 space-y-6">
            <h2 className="text-lg font-bold text-white">
              Publicar e Moderar Feedbacks Reais ("Quem Compra, Recomenda!")
            </h2>

            <form onSubmit={handleAddVerifiedFeedback} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                required
                placeholder="Nome do cliente real"
                value={fbName}
                onChange={(e) => setFbName(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white"
              />
              <input
                type="text"
                required
                placeholder="Aparelho entregue (ex: iPhone 15 Pro)"
                value={fbProduct}
                onChange={(e) => setFbProduct(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white"
              />
              <select
                value={fbCategory}
                onChange={(e) => setFbCategory(e.target.value as CustomerFeedback['category'])}
                className="px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white"
              >
                <option value="depoimento">Depoimento</option>
                <option value="print_conversa">Print de Conversa</option>
                <option value="foto_cliente">Foto de Cliente</option>
                <option value="produto_recebido">Produto Recebido</option>
                <option value="avaliacao">Avaliação</option>
              </select>
              <input
                type="text"
                required
                placeholder="Mensagem ou descrição do print/avaliação..."
                value={fbMessage}
                onChange={(e) => setFbMessage(e.target.value)}
                className="md:col-span-2 px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white"
              />
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (f) setFbPhoto(await readFileAsDataUrl(f));
                }}
                className="text-xs text-zinc-300 file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-white/15 file:text-white"
              />
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#050507] font-semibold text-xs sm:text-sm cursor-pointer"
                >
                  Publicar Feedback Verificado
                </button>
              </div>
            </form>

            {allFeedbacks.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-3">
                {allFeedbacks.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-white">
                        {item.customerName} · <span className="text-zinc-400 font-normal">{item.productPurchased}</span>
                      </p>
                      <p className="text-xs text-zinc-300 mt-1">{item.message}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleApproveToggle(item.id, !item.approved)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                          item.approved
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {item.approved ? 'Publicado' : 'Aprovar'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteFeedback(item.id)}
                        aria-label="Remover avaliação"
                        className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. Two-Factor Auth (2FA) & Security Event Monitor */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#0C0E14] border border-white/10 p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#D4AF37]" />
                <span>Autenticação de Dois Fatores (2FA TOTP)</span>
              </h2>
              {adminStatus?.totpEnabled ? (
                <p className="text-sm text-emerald-400">
                  2FA está ativo na conta administrativa da JMW PLACE.
                </p>
              ) : totpSetupInfo ? (
                <form onSubmit={handleVerify2fa} className="space-y-3">
                  <p className="text-xs text-zinc-300">
                    Adicione esta chave secreta no Google Authenticator ou Senhas da Apple:
                  </p>
                  <code className="block p-3 rounded-lg bg-black border border-white/10 text-xs text-[#D4AF37] font-mono-tabular break-all">
                    {totpSetupInfo.base32Secret}
                  </code>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={verify2faCode}
                    onChange={(e) => setVerify2faCode(e.target.value)}
                    placeholder="Código de 6 dígitos"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white font-mono-tabular"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#050507] font-semibold text-xs cursor-pointer"
                  >
                    Confirmar e Ativar 2FA
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={handleStart2fa}
                  className="px-5 py-2.5 rounded-xl border border-[#D4AF37]/50 text-xs font-semibold text-[#F5E1A4] hover:bg-[#D4AF37]/10 cursor-pointer"
                >
                  Configurar 2FA no Autenticador
                </button>
              )}
            </div>

            <div className="rounded-2xl bg-[#0C0E14] border border-white/10 p-6 space-y-3">
              <h2 className="text-lg font-bold text-white">Monitoramento de Eventos de Segurança</h2>
              <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                {securityEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="text-xs p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between gap-3"
                  >
                    <span className="text-zinc-300 truncate">{ev.detail}</span>
                    <span className="text-zinc-500 font-mono-tabular shrink-0">
                      {ev.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
