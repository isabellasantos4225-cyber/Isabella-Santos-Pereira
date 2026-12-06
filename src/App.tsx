import React, { useCallback, useEffect, useState } from 'react';
import { Instagram, Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { JMWLogo } from './components/JMWLogo';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { FeedbacksPage } from './pages/FeedbacksPage';
import { HomePage } from './pages/HomePage';
import {
  AboutCompanyPage,
  ContactChannelsPage,
  DeliveryPage,
  HowToBuyPage,
  PromotionsPage,
} from './pages/InstitutionalPages';
import { ProductsHubPage } from './pages/ProductsHubPage';
import { AdminPortalPage, SecurityReportPage } from './pages/SecurityAndAdminPage';
import { CustomerFeedback, PageRoute, StorePublicConfig } from './types';

const DEFAULT_CONFIG: StorePublicConfig = {
  officialLogoDataUrl: null,
  mercadoLivreUrl: null,
  instagramUrl: 'https://www.instagram.com/reel/DdUNm5_vVn4/?knvt=MW4xYTBucWRkNnlqYQ==',
  whatsappNumber: '+55 11 97383-9714',
  whatsappUrl: 'https://wa.me/5511973839714',
  promoVideoUrl: '/assets/aistudio/WhatsApp_Video_2026-12-05_at_18.45.17_c7dac1d4.mp4',
  customProductImages: {},
};

const VALID_ROUTES: PageRoute[] = [
  'home',
  'produtos',
  'categoria-iphones',
  'categoria-ipads',
  'categoria-macbooks',
  'categoria-watch',
  'categoria-airpods',
  'como-comprar',
  'entrega',
  'feedbacks',
  'promocoes',
  'sobre',
  'contato',
  'seguranca',
  'admin',
];

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as PageRoute;
  if (VALID_ROUTES.includes(raw)) {
    return raw;
  }
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [config, setConfig] = useState<StorePublicConfig>(DEFAULT_CONFIG);
  const [feedbacks, setFeedbacks] = useState<CustomerFeedback[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fetchStoreData = useCallback(async () => {
    try {
      const res = await fetch('/api/store-config');
      if (!res.ok) return;
      const data = await res.json();
      if (data.config) {
        setConfig(data.config);
      }
      if (Array.isArray(data.feedbacks)) {
        setFeedbacks(data.feedbacks);
      }
    } catch {
      // Fallback to default static config if offline
    }
  }, []);

  useEffect(() => {
    fetchStoreData();
  }, [fetchStoreData]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute === route) {
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = nextRoute === 'home' ? '' : `#/${nextRoute}`;
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ label: string; target: PageRoute }> = [
    { label: 'Início', target: 'home' },
    { label: 'Produtos', target: 'produtos' },
    { label: 'Como Comprar', target: 'como-comprar' },
    { label: 'Entrega', target: 'entrega' },
    { label: 'Conheça a JMW', target: 'sobre' },
  ];

  const isProductSection =
    route === 'produtos' || route.startsWith('categoria-');

  return (
    <div className="min-h-screen flex flex-col bg-[#050507] text-[#F5F5F7]">
      {/* TOP BAR CONTRACT: Strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 h-16 bg-[#050507]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark / Official Logo */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37] rounded-lg"
          >
            <JMWLogo logoUrl={config.officialLogoDataUrl} size="sm" />
          </button>

          {/* Zone 2: 5 Clean Single-Line Text Navigation Links */}
          <nav aria-label="Navegação Principal" className="hidden lg:flex items-center gap-7 text-sm font-medium">
            {navItems.map((item) => {
              const isActive =
                item.target === 'produtos' ? isProductSection : route === item.target;
              return (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => navigate(item.target)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                    isActive
                      ? 'text-white border-[#D4AF37]'
                      : 'text-zinc-400 border-transparent hover:text-white hover:border-white/30'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (+ Mobile Menu Button on smaller screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={config.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg studio-btn-gold text-[#050507] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            >
              WhatsApp Oficial
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
              className="lg:hidden w-10 h-10 rounded-lg border border-white/15 text-white flex items-center justify-center hover:border-[#D4AF37] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#090B10] border-b border-white/15 px-4 py-5 shadow-2xl">
            <div className="flex flex-col space-y-2">
              {[
                { label: 'Página Inicial (Central de Acesso)', target: 'home' as PageRoute },
                { label: 'Nossos Produtos (Toda Linha Apple)', target: 'produtos' as PageRoute },
                { label: 'Toda a Linha do iPhone', target: 'categoria-iphones' as PageRoute },
                { label: 'Como Comprar', target: 'como-comprar' as PageRoute },
                { label: 'Entregamos Até Você', target: 'entrega' as PageRoute },
                { label: 'Feedbacks de Clientes', target: 'feedbacks' as PageRoute },
                { label: 'Ofertas e Promoções', target: 'promocoes' as PageRoute },
                { label: 'Conheça a JMW PLACE', target: 'sobre' as PageRoute },
                { label: 'Fale Conosco', target: 'contato' as PageRoute },
              ].map((m) => (
                <button
                  key={m.target}
                  type="button"
                  onClick={() => navigate(m.target)}
                  className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    route === m.target
                      ? 'bg-[#D4AF37]/15 text-[#F5E1A4]'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* MAIN PAGE ROUTER */}
      <main className="flex-1">
        {route === 'home' && <HomePage config={config} onNavigate={navigate} />}
        {route === 'produtos' && <ProductsHubPage config={config} onNavigate={navigate} />}
        {route === 'categoria-iphones' && (
          <CategoryDetailPage categorySlug="iphones" config={config} onNavigate={navigate} />
        )}
        {route === 'categoria-ipads' && (
          <CategoryDetailPage categorySlug="ipads" config={config} onNavigate={navigate} />
        )}
        {route === 'categoria-macbooks' && (
          <CategoryDetailPage categorySlug="macbooks" config={config} onNavigate={navigate} />
        )}
        {route === 'categoria-watch' && (
          <CategoryDetailPage categorySlug="watch" config={config} onNavigate={navigate} />
        )}
        {route === 'categoria-airpods' && (
          <CategoryDetailPage categorySlug="airpods" config={config} onNavigate={navigate} />
        )}
        {route === 'como-comprar' && <HowToBuyPage config={config} onNavigate={navigate} />}
        {route === 'entrega' && <DeliveryPage config={config} onNavigate={navigate} />}
        {route === 'feedbacks' && (
          <FeedbacksPage feedbacks={feedbacks} onNavigate={navigate} />
        )}
        {route === 'promocoes' && <PromotionsPage config={config} onNavigate={navigate} />}
        {route === 'sobre' && <AboutCompanyPage config={config} onNavigate={navigate} />}
        {route === 'contato' && <ContactChannelsPage config={config} onNavigate={navigate} />}
        {route === 'seguranca' && <SecurityReportPage onNavigate={navigate} />}
        {route === 'admin' && (
          <AdminPortalPage onConfigUpdated={fetchStoreData} onNavigate={navigate} />
        )}
      </main>

      {/* SECTION 15: OFFICIAL FOOTER */}
      <footer className="mt-16 bg-[#06070B] relative">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            {/* Brand & Phrase */}
            <div className="md:col-span-5 flex flex-col items-start">
              <JMWLogo logoUrl={config.officialLogoDataUrl} size="md" />
              <p className="mt-4 text-base font-semibold text-white">
                JMW PLACE – O seu universo Apple começa aqui.
              </p>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
                Atendimento exclusivamente online e personalizado para toda a linha Apple.
              </p>
            </div>

            {/* Quick Internal Pages */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
                CENTRAL DE PÁGINAS
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm text-zinc-300">
                <button
                  type="button"
                  onClick={() => navigate('produtos')}
                  className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Nossos Produtos
                </button>
                <button
                  type="button"
                  onClick={() => navigate('como-comprar')}
                  className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Como Comprar
                </button>
                <button
                  type="button"
                  onClick={() => navigate('entrega')}
                  className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Entregamos Até Você
                </button>
                <button
                  type="button"
                  onClick={() => navigate('feedbacks')}
                  className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Feedbacks
                </button>
                <button
                  type="button"
                  onClick={() => navigate('promocoes')}
                  className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Ofertas
                </button>
                <button
                  type="button"
                  onClick={() => navigate('sobre')}
                  className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Conheça a JMW
                </button>
              </div>
            </div>

            {/* Official Sales & Social Channels */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
                CANAIS OFICIAIS
              </h3>
              <div className="flex flex-col space-y-2.5 text-sm">
                <a
                  href={config.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>WhatsApp ({config.whatsappNumber})</span>
                </a>

                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#EF4444] shrink-0" />
                  <span>Instagram · JMW PLACE</span>
                </a>

                {config.mercadoLivreUrl ? (
                  <a
                    href={config.mercadoLivreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#93C5FD] shrink-0" />
                    <span>Mercado Livre Oficial</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('contato')}
                    className="inline-flex items-center gap-2 text-left text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#93C5FD] shrink-0" />
                    <span>Mercado Livre (Link em atualização)</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} JMW PLACE. Todos os direitos reservados.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => navigate('seguranca')}
                className="hover:text-zinc-300 transition-colors cursor-pointer"
              >
                Relatório de Segurança
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="hover:text-zinc-300 transition-colors cursor-pointer"
              >
                Gestão Oficial
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
