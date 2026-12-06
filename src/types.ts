export type PageRoute =
  | 'home'
  | 'produtos'
  | 'categoria-iphones'
  | 'categoria-ipads'
  | 'categoria-macbooks'
  | 'categoria-watch'
  | 'categoria-airpods'
  | 'como-comprar'
  | 'entrega'
  | 'feedbacks'
  | 'promocoes'
  | 'sobre'
  | 'contato'
  | 'seguranca'
  | 'admin';

export type AppleCategorySlug = 'iphones' | 'ipads' | 'macbooks' | 'watch' | 'airpods';

export interface AppleProductItem {
  id: string;
  category: AppleCategorySlug;
  name: string;
  tagline: string;
  conditionNote: string;
  capacities: string[];
  finishes: string[];
  highlights: string[];
  visualVariant:
    | 'iphone-pro-max'
    | 'iphone-pro'
    | 'iphone-standard'
    | 'iphone-classic'
    | 'ipad-pro'
    | 'ipad-air'
    | 'ipad-standard'
    | 'macbook-pro'
    | 'macbook-air'
    | 'watch-ultra'
    | 'watch-series'
    | 'airpods-pro'
    | 'airpods-max';
}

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

export interface SecurityReportData {
  implementedInAppAndServer: Array<{
    title: string;
    status: string;
    description: string;
  }>;
  hostingAndCloudflareDependent: Array<{
    title: string;
    dependency: string;
    recommendation: string;
  }>;
}
