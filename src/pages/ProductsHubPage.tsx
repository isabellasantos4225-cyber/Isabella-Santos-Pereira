import React from 'react';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { CategoryShowcaseVisual, ProductCardVisual } from '../components/AppleStudioVisuals';
import { APPLE_CATALOG, APPLE_CATEGORIES } from '../data/appleCatalog';
import { PageRoute, StorePublicConfig } from '../types';

interface ProductsHubPageProps {
  config: StorePublicConfig;
  onNavigate: (route: PageRoute) => void;
}

export const ProductsHubPage: React.FC<ProductsHubPageProps> = ({ config, onNavigate }) => {
  const featuredIphones = APPLE_CATALOG.filter((item) => item.category === 'iphones').slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-20">
      {/* Top Back Navigation */}
      <div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-[#D4AF37] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a Página Inicial</span>
        </button>
      </div>

      {/* SECTION 3: TEMOS TODA LINHA APPLE */}
      <section>
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
            PORTFÓLIO OFICIAL · JMW PLACE
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold text-white tracking-tight">
            TEMOS TODA LINHA APPLE
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
            Explore cada categoria oficial Apple abaixo para visualizar os modelos em destaque,
            capacidades e detalhes técnicos com atendimento direto da nossa equipe.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {APPLE_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onNavigate(cat.route)}
              className="group text-left rounded-2xl studio-card studio-card-gold border border-white/10 hover:border-[#D4AF37]/65 overflow-hidden hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer"
            >
              <div className="p-4 pb-0">
                <CategoryShowcaseVisual
                  category={cat.slug}
                  customImageUrl={config.customProductImages[`cat-${cat.slug}`]}
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-bold text-white group-hover:text-[#F5E1A4] transition-colors">
                    {cat.title}
                  </h2>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all shrink-0" />
                </div>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{cat.subtitle}</p>
                <span className="mt-4 inline-block text-xs font-semibold text-[#D4AF37] tracking-wide">
                  Abrir página de {cat.title} →
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 4: SEÇÃO ESPECIAL DE IPHONES — Pure Black, Crimson Red & Crisp White */}
      <section className="rounded-3xl studio-card-red border border-[#DC2626]/45 p-6 sm:p-10 lg:p-12 shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#EF4444]">
              DESTAQUE ESPECIAL · APPLE IPHONE
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
              Toda a linha do iPhone
            </h2>
            <p className="mt-2 text-lg text-zinc-200">
              Encontre o modelo ideal para você.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('categoria-iphones')}
            className="self-start lg:self-auto px-6 py-3.5 rounded-xl studio-btn-red text-white font-semibold text-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Ver página completa de iPhones</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredIphones.map((iphone) => {
            const waText = encodeURIComponent(
              `Olá, equipe JMW PLACE! Gostaria de consultar a disponibilidade e valores do ${iphone.name}.`
            );
            return (
              <div
                key={iphone.id}
                className="group rounded-2xl studio-card border border-white/10 hover:border-[#DC2626]/70 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <ProductCardVisual
                    product={iphone}
                    customImageUrl={config.customProductImages[iphone.id]}
                  />
                  <div className="p-6">
                    <p className="text-xs text-[#EF4444] font-semibold tracking-wide">{iphone.conditionNote}</p>
                    <h3 className="mt-1.5 text-lg font-bold text-white">{iphone.name}</h3>
                    <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{iphone.tagline}</p>
                    <div className="mt-4 text-xs text-zinc-400 font-mono-tabular">
                      {iphone.capacities.join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={`https://wa.me/5511973839714?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-b from-white to-zinc-200 hover:from-white hover:to-white text-[#050507] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DC2626] shrink-0" />
                    <span>Consultar disponibilidade</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Return Navigation */}
      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 hover:border-[#D4AF37] text-sm font-medium text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a Central de Acesso</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('como-comprar')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A1628] hover:bg-[#102340] border border-blue-400/25 text-sm font-medium text-white transition-colors cursor-pointer"
        >
          <span>Entenda Como Comprar</span>
          <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
        </button>
      </div>
    </div>
  );
};
