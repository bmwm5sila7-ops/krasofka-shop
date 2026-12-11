import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { ColorOption, Product } from '../types/store';

interface SneakerVisualProps {
  product: Product;
  activeColor: ColorOption;
  className?: string;
}

export function SneakerVisual({ product, activeColor, className = '' }: SneakerVisualProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const imageSrc = activeColor.imageUrl;

  useEffect(() => {
    setImageError(false);
    setIsLoaded(false);
  }, [imageSrc]);

  const isDarkHeroPhoto =
    imageSrc.includes('hero_sneaker_zone') || product.id === 'sz-01';

  if (imageSrc && !imageError) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${
          isDarkHeroPhoto ? 'bg-zinc-950' : 'bg-[#ECEDF0]'
        } ${className}`}
      >
        {!isLoaded && (
          <div
            aria-hidden="true"
            className={`absolute inset-0 animate-pulse ${
              isDarkHeroPhoto ? 'bg-zinc-900' : 'bg-zinc-200/70'
            }`}
          />
        )}

        <img
          key={imageSrc}
          src={imageSrc}
          alt={`${product.name} — ${activeColor.name}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setImageError(true)}
          className={`w-full h-full object-cover object-center transition-all duration-300 ease-out group-hover:scale-[1.03] ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }

  // Resilient Fallback Placeholder if image fails to load
  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-zinc-100 via-zinc-200/70 to-zinc-300/60 border border-zinc-200/80 ${className}`}
      role="img"
      aria-label={`${product.name} — zaxira tasvir`}
    >
      <div className="w-12 h-12 rounded-xl bg-white/80 border border-zinc-300 flex items-center justify-center text-zinc-500 mb-3 shadow-xs">
        <ImageOff className="w-5 h-5" aria-hidden="true" />
      </div>
      <p className="font-display text-sm font-bold text-zinc-900 line-clamp-1">
        {product.name}
      </p>
      <p className="text-[11px] text-zinc-600 mt-1">
        {activeColor.name} · {product.sku}
      </p>
    </div>
  );
}
