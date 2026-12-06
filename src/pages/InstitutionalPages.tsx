import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Instagram,
  MessageCircle,
  PackageCheck,
  Send,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { CategoryShowcaseVisual, HeroEcosystemVisual } from '../components/AppleStudioVisuals';
import { PromoVideoPlayer } from '../components/PromoVideoPlayer';
import { PageRoute, StorePublicConfig } from '../types';

interface SharedPageProps {
  config: StorePublicConfig;
  onNavigate: (route: PageRoute) => void;
}

/* ============================================================================
   SECTION 13: COMO COMPRAR
   ============================================================================ */
export const HowToBuyPage: React.FC<SharedPageProps> = ({ config, onNavigate }) => {
  const [mlNoticeOpen, setMlNoticeOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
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
          GUIA DE COMPRA · JMW PLACE
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Como Comprar na JMW PLACE
        </h1>
        <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
          Trabalhamos exclusivamente no formato online para oferecer praticidade, transparência e
          atendimento individualizado. Você pode consultar disponibilidade, tirar todas as suas
          dúvidas e concluir seu pedido por dois canais oficiais:
        </p>
      </header>

      {/* Two Official Purchase Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* Option 1: WhatsApp Official */}
        <div className="rounded-2xl studio-card studio-card-gold border border-[#D4AF37]/35 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl studio-icon-badge border border-[#D4AF37]/35 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <p className="mt-5 text-xs font-mono-tabular text-[#D4AF37]">OPÇÃO 01 · ATENDIMENTO DIRETO</p>
            <h2 className="mt-1.5 text-2xl font-bold text-white">Diretamente pelo WhatsApp</h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Converse diretamente com um especialista da nossa equipe pelo número oficial{' '}
              <strong className="text-white font-mono-tabular">{config.whatsappNumber}</strong>.
              Antes de realizar o pedido, você pode:
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <span>Consultar disponibilidade imediata de modelos, cores e capacidades.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <span>Tirar dúvidas técnicas sobre aparelhos novos lacrados ou seminovos selecionados.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <span>Confirmar condições de pagamento e detalhes da entrega antes de fechar.</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <a
              href={config.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-xl studio-btn-gold text-[#050507] font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>COMPRE PELO WHATSAPP</span>
            </a>
          </div>
        </div>

        {/* Option 2: Mercado Livre */}
        <div className="rounded-2xl studio-card studio-card-navy border border-blue-400/25 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl studio-icon-badge border border-blue-400/30 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-[#93C5FD]" />
            </div>
            <p className="mt-5 text-xs font-mono-tabular text-[#93C5FD]">OPÇÃO 02 · PLATAFORMA OFICIAL</p>
            <h2 className="mt-1.5 text-2xl font-bold text-white">Pelo Mercado Livre</h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Também realizamos nossas vendas pelo Mercado Livre, oferecendo toda a praticidade e
              acompanhamento da plataforma para sua compra online.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#93C5FD] mt-0.5 shrink-0" />
                <span>Consulte nossa equipe caso queira o link direto de um aparelho específico.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#93C5FD] mt-0.5 shrink-0" />
                <span>Processamento organizado assim que o pagamento é confirmado.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#93C5FD] mt-0.5 shrink-0" />
                <span>Suporte próximo da JMW PLACE antes e após a finalização da compra.</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
            {config.mercadoLivreUrl ? (
              <a
                href={config.mercadoLivreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-white hover:bg-zinc-200 text-[#050507] font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Acessar Loja Oficial no Mercado Livre</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setMlNoticeOpen((prev) => !prev)}
                  className="w-full py-3.5 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Loja Oficial Mercado Livre (Link em breve)</span>
                </button>
                {mlNoticeOpen && (
                  <p className="text-xs text-zinc-300 bg-black/40 border border-white/10 rounded-xl p-3 leading-relaxed">
                    O botão já está preparado para o endereço oficial da nossa loja no Mercado Livre.
                    Enquanto atualizamos o link geral, chame nossa equipe no WhatsApp para receber o
                    link direto do aparelho desejado.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Visual Banner + Transparency Note */}
      <section className="rounded-2xl studio-card studio-card-gold border border-white/10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-3">
          <h3 className="text-xl font-bold text-white">Transparência em Primeiro Lugar</h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            A JMW PLACE trabalha atualmente exclusivamente online e não possui loja física no
            momento. Todo o nosso atendimento é focado em oferecer clareza, agilidade e segurança
            pelos nossos canais verificados.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('entrega')}
              className="px-5 py-2.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 text-xs sm:text-sm font-semibold text-[#F5E1A4] transition-colors cursor-pointer"
            >
              Ver prazos e etapas de entrega →
            </button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <CategoryShowcaseVisual
            category="iphones"
            customImageUrl={config.customProductImages['cat-iphones']}
          />
        </div>
      </section>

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
   SECTION 9: ENTREGAMOS ATÉ VOCÊ!
   ============================================================================ */
export const DeliveryPage: React.FC<SharedPageProps> = ({ config, onNavigate }) => {
  const steps = [
    {
      step: '01',
      title: 'Pagamento aprovado',
      description:
        'Assim que o pagamento é aprovado e confirmado pela plataforma ou atendimento oficial, seu pedido entra imediatamente em nossa fila prioritária.',
      icon: ShieldCheck,
    },
    {
      step: '02',
      title: 'Preparação do pedido',
      description:
        'Realizamos a conferência rigorosa do aparelho, verificação de embalagem protetora e organização documental com total cuidado.',
      icon: ClipboardCheck,
    },
    {
      step: '03',
      title: 'Envio do aparelho',
      description:
        'O produto é despachado com acompanhamento ativo da equipe JMW PLACE, mantendo você informado sobre a movimentação.',
      icon: Send,
    },
    {
      step: '04',
      title: 'Entrega ao cliente',
      description:
        'Seu Apple chega até você dentro do prazo informado de até 2 dias úteis após confirmação do pagamento, conforme as condições do pedido.',
      icon: PackageCheck,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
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

      {/* Hero Delivery Header */}
      <section className="rounded-3xl studio-card studio-card-navy border border-[#D4AF37]/35 p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
              LOGÍSTICA E COMPROMISSO · JMW PLACE
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-bold text-white tracking-tight">
              ENTREGAMOS ATÉ VOCÊ!
            </h1>
            <p className="mt-3 text-xl sm:text-2xl font-semibold text-[#F5E1A4]">
              Seu próximo Apple chega até você!
            </p>
            <p className="mt-4 text-sm sm:text-base text-zinc-200 leading-relaxed">
              Após a aprovação e confirmação do pagamento, o prazo informado para entrega é de{' '}
              <strong className="text-white font-semibold font-mono-tabular">até 2 dias úteis</strong>,
              conforme as condições do pedido.
            </p>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              Nosso compromisso envolve organização criteriosa, comunicação clara pelo WhatsApp e
              acompanhamento do pedido em todas as etapas.
            </p>
          </div>

          <div className="lg:col-span-5">
            <CategoryShowcaseVisual
              category="macbooks"
              customImageUrl={config.customProductImages['cat-macbooks']}
            />
          </div>
        </div>
      </section>

      {/* 4 Visual Steps */}
      <section aria-labelledby="etapas-entrega-heading" className="space-y-8">
        <div>
          <h2 id="etapas-entrega-heading" className="text-2xl sm:text-3xl font-bold text-white">
            As 4 Etapas da Sua Entrega
          </h2>
          <p className="mt-1 text-sm sm:text-base text-zinc-400">
            Processo estruturado do momento da confirmação até o aparelho em suas mãos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="rounded-2xl studio-card studio-card-gold border border-white/10 border-t-2 border-t-[#D4AF37]/75 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                    <span className="text-xs font-bold font-mono-tabular tracking-wider text-[#D4AF37]">
                      ETAPA {s.step}
                    </span>
                    <div className="w-9 h-9 rounded-lg studio-icon-badge border border-[#D4AF37]/30 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">{s.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Direct Support Banner */}
      <section className="rounded-2xl studio-card border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#D4AF37]" />
            <span>Dúvidas sobre condições de entrega para sua região?</span>
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            Fale diretamente com nossa equipe pelo WhatsApp antes de realizar seu pedido.
          </p>
        </div>
        <a
          href={config.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl studio-btn-gold text-[#050507] font-semibold text-sm whitespace-nowrap"
        >
          Consultar pelo WhatsApp
        </a>
      </section>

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
   SECTION 7: PROMOÇÕES — FIQUE POR DENTRO DAS NOSSAS OFERTAS!
   ============================================================================ */
export const PromotionsPage: React.FC<SharedPageProps> = ({ config, onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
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

      <section className="rounded-3xl studio-card-red border border-[#DC2626]/45 p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#EF4444]">
              OPORTUNIDADES ESPECIAIS · JMW PLACE
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold text-white tracking-tight">
              FIQUE POR DENTRO DAS NOSSAS OFERTAS!
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-200 leading-relaxed">
              Quer aproveitar oportunidades especiais? Acompanhe nosso Instagram e fique por dentro
              das promoções, novidades e condições especiais da JMW PLACE.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-xl studio-btn-red text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <Instagram className="w-5 h-5 shrink-0" />
                <span>ACOMPANHE NOSSAS PROMOÇÕES</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('produtos')}
                className="px-6 py-4 rounded-xl border border-white/15 hover:border-[#D4AF37] text-white font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Ver Catálogo Apple</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroEcosystemVisual customHeroUrl={config.customProductImages['hero']} />
          </div>
        </div>
      </section>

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
   SECTION 11 & SECTION 8: CONHEÇA A JMW PLACE (Vídeo Oficial + Transparência Online)
   ============================================================================ */
export const AboutCompanyPage: React.FC<SharedPageProps> = ({ config, onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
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

      {/* SECTION 11: VÍDEO DE APRESENTAÇÃO */}
      <section className="space-y-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
            CONHEÇA A JMW PLACE
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold text-white tracking-tight">
            A EXPERIÊNCIA APPLE COMEÇA AQUI.
          </h1>
          <p className="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed">
            Conheça a JMW PLACE e descubra um universo de tecnologia, qualidade e inovação.
          </p>
        </div>

        {/* Full-Width Embedded Modern Video Player */}
        <PromoVideoPlayer
          src={config.promoVideoUrl}
          onContactClick={() => onNavigate('contato')}
        />
      </section>

      {/* SECTION 8: NOSSA EMPRESA – TRANSPARÊNCIA */}
      <section className="rounded-3xl studio-card studio-card-navy border border-[#D4AF37]/30 p-6 sm:p-10 lg:p-12 space-y-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
            NOSSA EMPRESA · COMPROMISSO E TRANSPARÊNCIA
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
            Atendimento 100% Online e Personalizado
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-100 leading-relaxed">
            A JMW PLACE nasceu com o propósito de proporcionar aos clientes uma experiência de
            compra prática, transparente e de qualidade. Trabalhamos com atendimento online,
            oferecendo produtos Apple e atendimento personalizado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/10">
          <div className="p-5 rounded-2xl studio-card border border-white/10">
            <h3 className="text-base font-bold text-white">Operação Exclusivamente Online</h3>
            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
              Trabalhamos atualmente de forma exclusivamente online. Não possuímos loja física no
              momento.
            </p>
          </div>

          <div className="p-5 rounded-2xl studio-card border border-white/10">
            <h3 className="text-base font-bold text-white">Vendas pelo Mercado Livre</h3>
            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
              Nossas vendas são realizadas pelo Mercado Livre com organização rigorosa em cada
              pedido confirmado.
            </p>
          </div>

          <div className="p-5 rounded-2xl studio-card border border-white/10">
            <h3 className="text-base font-bold text-white">Atendimento Direto no WhatsApp</h3>
            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
              Consulte disponibilidade de aparelhos, tire dúvidas e realize seu pedido falando
              diretamente com nossa equipe pelo WhatsApp oficial.
            </p>
          </div>
        </div>
      </section>

      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 hover:border-[#D4AF37] text-sm font-medium text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a Página Inicial</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('contato')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl studio-btn-gold text-[#050507] font-semibold text-sm cursor-pointer"
        >
          <span>Acessar Canais Oficiais</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   SECTION 6: CANAIS OFICIAIS DE VENDA — "A JMW PLACE ESTÁ ONDE VOCÊ PRECISA!"
   ============================================================================ */
export const ContactChannelsPage: React.FC<SharedPageProps> = ({ config, onNavigate }) => {
  const [name, setName] = useState('');
  const [model, setModel] = useState('iPhone 16 Pro Max');
  const [question, setQuestion] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [mlPendingTip, setMlPendingTip] = useState(false);

  const handleDirectWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          model,
          question,
          website_url_hp: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Não foi possível preparar a mensagem.');
        setSubmitting(false);
        return;
      }
      setSubmitting(false);
      // Redirect cleanly via anchor navigation on user-initiated action
      window.location.assign(data.whatsappRedirect);
    } catch {
      setFormError('Erro de conexão. Utilize o botão direto do WhatsApp abaixo.');
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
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
          ATENDIMENTO E CANAIS VERIFICADOS
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-bold text-white tracking-tight">
          A JMW PLACE ESTÁ ONDE VOCÊ PRECISA!
        </h1>
        <p className="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed">
          Utilize exclusivamente nossos canais oficiais abaixo para consultar aparelhos, acompanhar
          novidades e realizar sua compra com total segurança.
        </p>
      </header>

      {/* Three Official Channels Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* 1. MERCADO LIVRE */}
        <div className="rounded-2xl studio-card studio-card-navy border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl studio-icon-badge border border-white/15 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">MERCADO LIVRE</h2>
            <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
              Trabalhamos com vendas pelo Mercado Livre, garantindo praticidade e organização na
              aquisição do seu produto Apple.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
            {config.mercadoLivreUrl ? (
              <a
                href={config.mercadoLivreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-white hover:bg-zinc-200 text-[#050507] font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Acessar Loja Mercado Livre</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setMlPendingTip((v) => !v)}
                  className="w-full py-3.5 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-[#D4AF37]/40 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Loja Oficial (Link em Atualização)</span>
                </button>
                {mlPendingTip && (
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Este botão está preparado para receber o endereço oficial da nossa loja no
                    Mercado Livre. Solicite o link do anúncio desejado diretamente em nosso WhatsApp!
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        {/* 2. WHATSAPP */}
        <div className="rounded-2xl studio-card studio-card-gold border border-[#D4AF37]/50 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl studio-icon-badge border border-[#D4AF37]/35 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">WHATSAPP</h2>
            <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
              Nosso atendimento é realizado diretamente pelo WhatsApp, onde os clientes podem
              consultar aparelhos, tirar dúvidas, verificar disponibilidade e realizar pedidos.
            </p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <span className="text-xs text-zinc-400 block">Número oficial:</span>
              <span className="text-base font-bold text-white font-mono-tabular">
                {config.whatsappNumber}
              </span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <a
              href={config.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-xl studio-btn-gold text-[#050507] font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>COMPRE PELO WHATSAPP</span>
            </a>
          </div>
        </div>

        {/* 3. INSTAGRAM */}
        <div className="rounded-2xl studio-card studio-card-red border border-[#DC2626]/40 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl studio-icon-badge border border-[#DC2626]/35 flex items-center justify-center">
              <Instagram className="w-6 h-6 text-[#EF4444]" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">INSTAGRAM</h2>
            <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
              Acompanhe a <strong className="text-white">JMW PLACE</strong> no Instagram para ver
              apresentações de aparelhos, novidades da linha Apple e condições especiais.
            </p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <span className="text-xs text-zinc-400 block">Perfil oficial:</span>
              <span className="text-base font-bold text-white">JMW PLACE</span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-xl studio-btn-red text-white font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span>Acessar Instagram JMW PLACE</span>
            </a>
          </div>
        </div>
      </div>

      {/* Validated Quick Consultation Form -> Direct WhatsApp */}
      <section className="rounded-2xl studio-card studio-card-gold border border-white/10 p-6 sm:p-8 lg:p-10">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-white">
            Consultar Aparelho com Mensagem Pronta
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Informe o modelo Apple que você procura para iniciar o atendimento direto em nosso
            WhatsApp oficial.
          </p>
        </div>

        <form onSubmit={handleDirectWhatsAppSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Honeypot field hidden from real users */}
          <input
            type="text"
            name="website_url_hp"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div>
            <label htmlFor="inq-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
              Seu nome
            </label>
            <input
              id="inq-name"
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Lucas Almeida"
              className="w-full px-4 py-3 rounded-xl bg-[#050609] border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label htmlFor="inq-model" className="block text-xs font-medium text-zinc-300 mb-1.5">
              Produto Apple de interesse
            </label>
            <select
              id="inq-model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#050609] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="iPhone 16 Pro Max / 16 Pro">iPhone 16 Pro Max / 16 Pro</option>
              <option value="iPhone 16 / 16 Plus">iPhone 16 / 16 Plus</option>
              <option value="Linha iPhone 15 / 15 Pro">Linha iPhone 15 / 15 Pro</option>
              <option value="iPhone 14 / iPhone 13">iPhone 14 / iPhone 13</option>
              <option value="iPad Pro / iPad Air / iPad">iPad Pro / iPad Air / iPad</option>
              <option value="MacBook Pro / MacBook Air">MacBook Pro / MacBook Air</option>
              <option value="Apple Watch">Apple Watch</option>
              <option value="AirPods">AirPods</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="inq-question" className="block text-xs font-medium text-zinc-300 mb-1.5">
              Capacidade, cor ou dúvida (opcional)
            </label>
            <input
              id="inq-question"
              type="text"
              maxLength={300}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ex.: 256 GB Titânio Natural, gostaria de saber valores e prazo"
              className="w-full px-4 py-3 rounded-xl bg-[#050609] border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          {formError && (
            <div className="md:col-span-2 text-xs text-[#EF4444]">{formError}</div>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-7 py-3.5 rounded-xl studio-btn-gold disabled:opacity-50 text-[#050507] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{submitting ? 'Preparando atendimento...' : 'Iniciar conversa no WhatsApp'}</span>
            </button>
          </div>
        </form>
      </section>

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
