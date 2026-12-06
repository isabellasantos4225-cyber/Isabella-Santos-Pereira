import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';
import { AppleCategorySlug, AppleProductItem } from '../types';

const DEFAULT_HERO_IMAGE = '/src/assets/images/campaign_hero_apple_black_gold_1796514667509.jpg';

const DEFAULT_CATEGORY_IMAGES: Record<AppleCategorySlug, string> = {
  iphones: '/src/assets/images/studio_iphone_16_pro_max_gold_black_1796515073525.jpg',
  ipads: '/src/assets/images/campaign_ipad_pro_studio_1796514668283.jpg',
  macbooks: '/src/assets/images/campaign_macbook_pro_studio_1796514668674.jpg',
  watch: '/src/assets/images/studio_apple_watch_black_titanium_1796515074777.jpg',
  airpods: '/src/assets/images/real_airpods_pro_photo_1796514316714.jpg',
};

const PRODUCT_SPECIFIC_IMAGES: Record<string, string> = {
  'iphone-16-pro-max': '/src/assets/images/studio_iphone_16_pro_max_gold_black_1796515073525.jpg',
  'iphone-16': '/src/assets/images/studio_iphone_15_lineup_crimson_1796515074826.jpg',
  'iphone-15-pro': '/src/assets/images/campaign_hero_apple_black_gold_1796514667509.jpg',
  'iphone-14-13': '/src/assets/images/studio_iphone_15_lineup_crimson_1796515074826.jpg',
  'macbook-pro': '/src/assets/images/campaign_macbook_pro_studio_1796514668674.jpg',
  'macbook-air': '/src/assets/images/studio_macbook_air_midnight_1796515074081.jpg',
  'apple-watch-ultra-2': '/src/assets/images/studio_apple_watch_black_titanium_1796515074777.jpg',
  'apple-watch-series-10-se': '/src/assets/images/campaign_watch_airpods_studio_1796514669505.jpg',
  'airpods-pro-2': '/src/assets/images/real_airpods_pro_photo_1796514316714.jpg',
  'airpods-max': '/src/assets/images/campaign_watch_airpods_studio_1796514669505.jpg',
};

interface HeroEcosystemVisualProps {
  customHeroUrl?: string;
}

export const HeroEcosystemVisual: React.FC<HeroEcosystemVisualProps> = ({ customHeroUrl }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const activeSrc = customHeroUrl || DEFAULT_HERO_IMAGE;

  return (
    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#040406] ring-1 ring-inset ring-white/10">
      {!imgFailed ? (
        <img
          src={activeSrc}
          alt="Campanha oficial JMW PLACE: iPhone 16 Pro Max Titânio, MacBook Pro e Apple Watch Ultra"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover select-none"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#12141E] to-[#050507] flex flex-col items-center justify-center p-6 text-center">
          <Smartphone className="w-10 h-10 text-[#D4AF37] mb-3" />
          <p className="text-sm font-semibold text-white">Linha Oficial Apple · JMW PLACE</p>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/55 via-transparent to-white/[0.03]"
      />
    </div>
  );
};

interface CategoryVisualProps {
  category: AppleCategorySlug;
  customImageUrl?: string;
  className?: string;
}

export const CategoryShowcaseVisual: React.FC<CategoryVisualProps> = ({
  category,
  customImageUrl,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const activeSrc = customImageUrl || DEFAULT_CATEGORY_IMAGES[category];

  return (
    <div
      className={`relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#050508] ring-1 ring-inset ring-white/10 ${className}`}
    >
      {!imgFailed ? (
        <img
          src={activeSrc}
          alt={`Linha ${category} Apple na JMW PLACE`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] select-none"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#141622] to-[#07080C] flex flex-col items-center justify-center p-4 text-center">
          <Smartphone className="w-8 h-8 text-[#D4AF37] mb-2" />
          <span className="text-xs font-semibold text-zinc-200 uppercase">{category}</span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/[0.03]"
      />
    </div>
  );
};

interface ProductVisualProps {
  product: AppleProductItem;
  customImageUrl?: string;
}

export const ProductCardVisual: React.FC<ProductVisualProps> = ({ product, customImageUrl }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const activeSrc =
    customImageUrl ||
    PRODUCT_SPECIFIC_IMAGES[product.id] ||
    DEFAULT_CATEGORY_IMAGES[product.category];

  return (
    <div className="relative aspect-[4/3] w-full bg-[#050508] overflow-hidden border-b border-white/10">
      {!imgFailed ? (
        <img
          src={activeSrc}
          alt={product.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] select-none"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#141622] to-[#07080C] flex flex-col items-center justify-center p-6 text-center">
          <Smartphone className="w-9 h-9 text-[#D4AF37] mb-2" />
          <span className="text-sm font-semibold text-white">{product.name}</span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0F]/60 via-transparent to-white/[0.03]"
      />
    </div>
  );
};
