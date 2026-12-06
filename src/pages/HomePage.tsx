import React from 'react';
import {
  ArrowRight,
  Building2,
  Gift,
  MessageCircle,
  ShoppingBag,
  Smartphone,
  Star,
  Truck,
} from 'lucide-react';
import { HeroEcosystemVisual } from '../components/AppleStudioVisuals';
import { JMWLogo } from '../components/JMWLogo';
import { PromoVideoPlayer } from '../components/PromoVideoPlayer';
import { PageRoute, StorePublicConfig } from '../types';

interface HomePageProps {
  config: StorePublicConfig;
  onNavigate: (route: PageRoute) => void;
}

interface HubLinkItem {
  number: string;
  label: string;
  subtitle: string;
  route: PageRoute;
  accent: 'gold' | 'red' | 'navy';
  icon: React.FC<{ className?: string }>;
}

const HUB_LINKS: HubLinkItem[] = [
  {
    number: '01',
    label: 'NOSSOS PRODUTOS',
    subtitle: 'iPhones, iPads, MacBooks, Apple Watch e AirPods',
    route: 'produtos',
    accent: 'gold',
    icon: Smartphone,
  },
  {
    number: '02',
    label: 'COMO COMPRAR',
    subtitle: 'Atendimento pelo WhatsApp e vendas via Mercado Livre',
    route: 'como-comprar',
    accent: 'navy',
    icon: ShoppingBag,
  },
  {
    number: '03',
    label: 'ENTREGAMOS ATÉ VOCÊ',
    subtitle: 'Prazo de até 2 dias úteis após confirmação do pagamento',
    route: 'entrega',
    accent: 'navy',
    icon: Truck,
  },
  {
    number: '04',
    label: 'FEEDBACKS DE CLIENTES',
    subtitle: 'Avaliações, depoimentos e registros de quem recomenda',
    route: 'feedbacks',
    accent: 'gold',
    icon: Star,
  },
  {
    number: '05',
    label: 'OFERTAS E PROMOÇÕES',
    subtitle: 'Novidades e condições especiais no nosso Instagram',
    route: 'promocoes',
    accent: 'red',
    icon: Gift,
  },
  {
    number: '06',
    label: 'CONHEÇA A JMW PLACE',
    subtitle: 'Vídeo oficial de apresentação e nossa transparência online',
    route: 'sobre',
    accent: 'gold',
    icon: Building2,
  },
  {
    number: '07',
    label: 'FALE CONOSCO',
    subtitle: 'Canais oficiais: WhatsApp, Mercado Livre e Instagram',
    route: 'contato',
    accent: 'red',
    icon: MessageCircle,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ config, onNavigate }) => {
  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      {/* 1. HERO SECTION — Official Identity, Editorial Precision & Photorealistic Apple Showcase */}
      <section className="relative pt-10 sm:pt-14 overflow-hidden">
        {/* Subtle studio radial ambient glow behind hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] opacity-40"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(212,175,55,0.14) 0%, rgba(10,22,40,0.18) 45%, transparent 72%)',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          {/* Official Logo Centered */}
          <div className="flex justify-center">
            <JMWLogo logoUrl={config.officialLogoDataUrl} size="lg" showSubtitle />
          </div>

          {/* Editorial Headline */}
          <h1 className="mt-8 text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.02em] text-white leading-[1.08] max-w-3xl mx-auto">
            O melhor da Apple está na palma da sua mão.
          </h1>

          {/* Refined Short Presentation */}
          <p className="mt-5 text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            A <strong className="text-white font-semibold">JMW PLACE</strong> oferece toda a linha
            Apple com atendimento online especializado, procedência transparente e suporte
            dedicado do primeiro contato até a entrega.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('produtos')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl studio-btn-gold text-[#050507] font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer"
            >
              <span>Conheça nossos produtos</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <a
              href={config.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl studio-btn-red text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Fale conosco pelo WhatsApp</span>
            </a>
          </div>

          {/* Photorealistic Apple & iPhone Showcase Framed with Specular Metallic Bezel */}
          <div className="mt-12 p-1.5 sm:p-2 rounded-[22px] bg-gradient-to-b from-[#F2D479]/35 via-white/10 to-white/[0.02] shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
            <HeroEcosystemVisual customHeroUrl={config.customProductImages['hero']} />
          </div>

          {/* Clean Unboxed Institutional Pillar Strip */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-y border-white/10 py-4 text-left sm:text-center">
            <div className="px-4 py-2 sm:py-1">
              <p className="text-xs font-semibold tracking-wide text-[#D4AF37]">ATENDIMENTO ONLINE</p>
              <p className="mt-0.5 text-sm text-zinc-300">Suporte direto e personalizado no WhatsApp</p>
            </div>
            <div className="px-4 py-2 sm:py-1">
              <p className="text-xs font-semibold tracking-wide text-[#D4AF37]">LINHA COMPLETA APPLE</p>
              <p className="mt-0.5 text-sm text-zinc-300">Novos lacrados e seminovos selecionados</p>
            </div>
            <div className="px-4 py-2 sm:py-1">
              <p className="text-xs font-semibold tracking-wide text-[#D4AF37]">PRAZO TRANSPARENTE</p>
              <p className="mt-0.5 text-sm text-zinc-300">Entrega em até 2 dias úteis após aprovação</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VÍDEO DE APRESENTAÇÃO NO INÍCIO — Conheça a JMW PLACE */}
      <section aria-labelledby="video-home-heading" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
              CONHEÇA A JMW PLACE
            </p>
            <h2 id="video-home-heading" className="mt-2 text-2xl sm:text-4xl font-bold text-white tracking-tight">
              A EXPERIÊNCIA APPLE COMEÇA AQUI.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-300 max-w-md leading-relaxed">
            Conheça a JMW PLACE e descubra um universo de tecnologia, qualidade e inovação.
          </p>
        </div>

        <PromoVideoPlayer
          src={config.promoVideoUrl}
          onContactClick={() => onNavigate('contato')}
        />
      </section>

      {/* 3. CENTRAL DE ACESSO DOS CLIENTES — Executive Hub Navigation */}
      <section aria-labelledby="central-acesso-heading" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
              NAVEGAÇÃO ORGANIZADA · JMW PLACE
            </p>
            <h2 id="central-acesso-heading" className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Central de Acesso do Cliente
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Acesse diretamente a página desejada para consultar produtos, prazos, canais de compra e avaliações.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HUB_LINKS.map((item, idx) => {
            const IconComponent = item.icon;
            const isLastOdd = idx === HUB_LINKS.length - 1 && HUB_LINKS.length % 2 !== 0;

            const surfaceClass =
              item.accent === 'red'
                ? 'studio-card studio-card-red hover:border-[#DC2626]/65'
                : item.accent === 'navy'
                ? 'studio-card studio-card-navy hover:border-[#60A5FA]/50'
                : 'studio-card studio-card-gold hover:border-[#D4AF37]/65';

            const iconBoxClass =
              item.accent === 'red'
                ? 'studio-icon-badge border-[#DC2626]/35 text-[#EF4444]'
                : item.accent === 'navy'
                ? 'studio-icon-badge border-blue-400/30 text-[#93C5FD]'
                : 'studio-icon-badge border-[#D4AF37]/35 text-[#D4AF37]';

            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`group w-full text-left p-5 sm:p-6 rounded-2xl border border-white/10 ${surfaceClass} hover:-translate-y-0.5 flex items-center justify-between gap-5 cursor-pointer ${
                  isLastOdd ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${iconBoxClass}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono-tabular">
                      <span>{item.number}</span>
                      <span aria-hidden="true">/</span>
                      <span>JMW PLACE</span>
                    </div>
                    <h3 className="mt-0.5 text-base sm:text-lg font-bold text-white tracking-wide group-hover:text-[#F5E1A4] transition-colors">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-zinc-400 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="w-9 h-9 rounded-lg studio-icon-badge border border-white/10 group-hover:border-[#D4AF37]/50 flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#D4AF37] group-hover:translate-x-0.5 transition-all duration-150" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
