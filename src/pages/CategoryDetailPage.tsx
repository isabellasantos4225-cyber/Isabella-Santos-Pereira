import React from 'react';
import { ArrowLeft, Check, MessageCircle } from 'lucide-react';
import { CategoryShowcaseVisual, ProductCardVisual } from '../components/AppleStudioVisuals';
import { APPLE_CATALOG, APPLE_CATEGORIES, PILLARS_IPAD_MACBOOK } from '../data/appleCatalog';
import { AppleCategorySlug, PageRoute, StorePublicConfig } from '../types';

interface CategoryDetailPageProps {
  categorySlug: AppleCategorySlug;
  config: StorePublicConfig;
  onNavigate: (route: PageRoute) => void;
}

export const CategoryDetailPage: React.FC<CategoryDetailPageProps> = ({
  categorySlug,
  config,
  onNavigate,
}) => {
  const categoryMeta =
    APPLE_CATEGORIES.find((c) => c.slug === categorySlug) || APPLE_CATEGORIES[0];
  const products = APPLE_CATALOG.filter((p) => p.category === categorySlug);

  const isIphonePage = categorySlug === 'iphones';
  const isIpadOrMac = categorySlug === 'ipads' || categorySlug === 'macbooks';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
      {/* Top Breadcrumb & Category Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3 text-sm">
          <button
            type="button"
            onClick={() => onNavigate('produtos')}
            className="inline-flex items-center gap-2 font-medium text-zinc-300 hover:text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Todas as Categorias</span>
          </button>
          <span className="text-zinc-600" aria-hidden="true">/</span>
          <span className="font-semibold text-white">{categoryMeta.title}</span>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0B0D13] border border-white/10 overflow-x-auto">
          {APPLE_CATEGORIES.map((cat) => {
            const active = cat.slug === categorySlug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onNavigate(cat.route)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? isIphonePage && cat.slug === 'iphones'
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-[#D4AF37] text-[#050507]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Hero Presentation */}
      <section
        className={`rounded-3xl p-6 sm:p-10 lg:p-12 border ${
          isIphonePage
            ? 'bg-gradient-to-br from-[#0A0506] via-[#050507] to-[#040406] border-[#DC2626]/45'
            : categorySlug === 'macbooks'
            ? 'bg-gradient-to-br from-[#0A1628] via-[#090D18] to-[#050507] border-[#D4AF37]/30'
            : 'bg-gradient-to-br from-[#0D0F16] to-[#07080C] border-[#D4AF37]/30'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p
              className={`text-xs font-semibold tracking-[0.22em] ${
                isIphonePage ? 'text-[#EF4444]' : 'text-[#D4AF37]'
              }`}
            >
              LINHA OFICIAL APPLE · JMW PLACE
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1]">
              {categoryMeta.headline}
            </h1>
            <p className="mt-3 text-lg sm:text-xl text-zinc-100 font-medium">
              {categoryMeta.subtitle}
            </p>
            <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
              {categoryMeta.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/5511973839714?text=${encodeURIComponent(
                  `Olá, equipe JMW PLACE! Quero consultar os modelos disponíveis da categoria ${categoryMeta.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-6 py-3.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                  isIphonePage
                    ? 'bg-[#DC2626] hover:bg-[#EF4444] text-white'
                    : 'bg-[#D4AF37] hover:bg-[#E5C453] text-[#050507]'
                }`}
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Consultar {categoryMeta.title} no WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <CategoryShowcaseVisual
              category={categorySlug}
              customImageUrl={config.customProductImages[`cat-${categorySlug}`]}
            />
          </div>
        </div>
      </section>

      {/* SECTION 5: Exclusive 5 Pillars for iPads & MacBooks */}
      {isIpadOrMac && (
        <section aria-labelledby="pilares-heading" className="space-y-8">
          <div className="pb-4 border-b border-white/10">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
              ENGENHARIA E QUALIDADE APPLE
            </p>
            <h2 id="pilares-heading" className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              Diferenciais da Linha {categoryMeta.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PILLARS_IPAD_MACBOOK.map((pillar) => (
              <div
                key={pillar.index}
                className="p-5 rounded-2xl bg-[#0A1424]/70 border border-white/10 border-t-2 border-t-[#D4AF37]/60 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono-tabular text-[#D4AF37]">{pillar.index}.</span>
                  <h3 className="mt-2 text-base font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Large Detailed Product Cards with Structured Spec Rows */}
      <section className="space-y-8">
        <div className="pb-4 border-b border-white/10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Modelos da linha {categoryMeta.title}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-zinc-400">
            Consulte cores, capacidades de armazenamento e disponibilidade em tempo real diretamente com nossa equipe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product) => {
            const waMessage = encodeURIComponent(
              `Olá, JMW PLACE! Gostaria de verificar disponibilidade e condições para o modelo: ${product.name}.`
            );

            return (
              <article
                key={product.id}
                className={`group rounded-2xl studio-card border overflow-hidden flex flex-col justify-between ${
                  isIphonePage
                    ? 'studio-card-red border-white/10 hover:border-[#DC2626]/70'
                    : 'studio-card-gold border-white/10 hover:border-[#D4AF37]/60'
                }`}
              >
                <div>
                  <ProductCardVisual
                    product={product}
                    customImageUrl={config.customProductImages[product.id]}
                  />

                  <div className="p-6 sm:p-8">
                    <p
                      className={`text-xs font-semibold tracking-wide ${
                        isIphonePage ? 'text-[#EF4444]' : 'text-[#D4AF37]'
                      }`}
                    >
                      {product.conditionNote}
                    </p>
                    <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-white">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {product.tagline}
                    </p>

                    {/* Structured Technical Spec Rows */}
                    <dl className="mt-6 border-y border-white/10 divide-y divide-white/[0.06] text-xs sm:text-sm">
                      <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-zinc-400 font-medium shrink-0">Capacidades</dt>
                        <dd className="text-white font-mono-tabular sm:text-right">
                          {product.capacities.join(' · ')}
                        </dd>
                      </div>
                      <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-zinc-400 font-medium shrink-0">Acabamentos</dt>
                        <dd className="text-zinc-200 sm:text-right">
                          {product.finishes.join(' · ')}
                        </dd>
                      </div>
                    </dl>

                    <ul className="mt-5 space-y-2.5">
                      {product.highlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isIphonePage ? 'text-[#EF4444]' : 'text-[#D4AF37]'
                            }`}
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                  <a
                    href={`https://wa.me/5511973839714?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap ${
                      isIphonePage
                        ? 'studio-btn-red text-white'
                        : 'studio-btn-gold text-[#050507]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Consultar este modelo pelo WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Footer Back Controls */}
      <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('produtos')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 hover:border-[#D4AF37] text-sm font-medium text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para Categorias Apple</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          <span>Ir para a Página Inicial</span>
        </button>
      </div>
    </div>
  );
};
