import { useEffect, useState } from 'react';
import { Check, Heart, ShoppingBag, X } from 'lucide-react';
import { ColorOption, Product } from '../types/store';
import { formatPrice, getDiscountPercent } from '../utils/security';
import { SneakerVisual } from './SneakerVisual';

interface ProductDetailModalProps {
  product: Product | null;
  initialColorId?: string;
  initialSize?: number;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product, size: number, color: ColorOption) => void;
}

export function ProductDetailModal({
  product,
  initialColorId,
  initialSize,
  isFavorite,
  onClose,
  onToggleFavorite,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<number>(40);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColorId(initialColorId ?? product.colors[0].id);
      setSelectedSize(initialSize ?? product.sizes[Math.min(2, product.sizes.length - 1)]);
      setJustAdded(false);
    }
  }, [product, initialColorId, initialSize]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
  const discountPercent = getDiscountPercent(product.price, product.oldPrice);

  const handleBuy = () => {
    onAddToCart(product, selectedSize, activeColor);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-zinc-200 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Oynani yopish"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/90 border border-zinc-200 text-zinc-800 hover:bg-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Studio Gallery */}
          <div className="md:col-span-6 bg-[#ECEDF0] flex flex-col justify-between">
            <div className="aspect-[4/3] md:aspect-auto md:h-full min-h-[280px] group">
              <SneakerVisual product={product} activeColor={activeColor} />
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              {/* Unboxed Kicker Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 pr-8">
                <span className="font-semibold text-zinc-800">{product.brandStyle}</span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-zinc-400">{product.sku}</span>
                {product.isNew && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-blue-600">Yangi kolleksiya</span>
                  </>
                )}
              </div>

              <div>
                <h2
                  id="pdp-title"
                  className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-zinc-950 tracking-tight"
                >
                  {product.name}
                </h2>
                <p className="text-xs text-zinc-500 mt-1">{product.inspiredNote}</p>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xl font-bold text-zinc-950 tabular-nums">
                  {formatPrice(product.price)}
                </span>
                {product.oldPrice && product.oldPrice > product.price && (
                  <>
                    <span className="font-mono text-sm text-zinc-400 line-through tabular-nums">
                      {formatPrice(product.oldPrice)}
                    </span>
                    <span className="font-mono text-xs font-semibold text-rose-600 tabular-nums">
                      -{discountPercent}% chegirma
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm text-zinc-600 leading-relaxed">{product.fullDesc}</p>

              {/* Color Selection */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-800">Rang</span>
                  <span className="text-zinc-500">{activeColor.name}</span>
                </div>
                {product.colors.length > 1 ? (
                  <div className="flex items-center gap-2.5">
                    {product.colors.map((color) => {
                      const isSelected = color.id === activeColor.id;
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => setSelectedColorId(color.id)}
                          aria-label={`Rang: ${color.name}`}
                          aria-pressed={isSelected}
                          className={`w-7 h-7 rounded-full border transition-transform ${
                            isSelected
                              ? 'ring-2 ring-zinc-950 ring-offset-2 scale-105 border-zinc-400'
                              : 'border-zinc-300 hover:scale-105'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs text-zinc-600">
                    <span
                      className="w-4 h-4 rounded-full border border-zinc-300"
                      style={{ backgroundColor: activeColor.hex }}
                      aria-hidden="true"
                    />
                    <span>Ushbu model faqat shu rangda taqdim etiladi</span>
                  </div>
                )}
              </div>

              {/* Size Selection */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-800">O‘lcham (EU)</span>
                  <span className="font-mono text-zinc-500 tabular-nums">
                    Tanlangan: {selectedSize}
                  </span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={isSelected}
                        className={`h-10 rounded-lg border font-mono text-xs font-semibold transition-colors tabular-nums ${
                          isSelected
                            ? 'bg-zinc-950 text-white border-zinc-950'
                            : 'bg-white text-zinc-800 border-zinc-200 hover:border-zinc-400'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Technical Specs Table */}
              <div className="pt-3 border-t border-zinc-200 space-y-2 text-xs">
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-zinc-500">Ustki qism</span>
                  <span className="col-span-2 text-zinc-800 font-medium">
                    {product.specs.upper}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-zinc-500">Taglik</span>
                  <span className="col-span-2 text-zinc-800 font-medium">
                    {product.specs.sole}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-zinc-500">Vazni</span>
                  <span className="col-span-2 text-zinc-800 font-medium tabular-nums">
                    {product.specs.weight}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-zinc-500">Yo‘nalish</span>
                  <span className="col-span-2 text-zinc-800 font-medium">
                    {product.specs.purpose}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleBuy}
                className={`flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg text-sm font-semibold text-white transition-colors ${
                  justAdded
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-zinc-950 hover:bg-blue-600'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Savatchaga qo‘shildi</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Savatchaga qo‘shish</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-label={isFavorite ? 'Sevimlilardan olish' : 'Sevimlilarga qo‘shish'}
                aria-pressed={isFavorite}
                className={`inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors ${
                  isFavorite
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
