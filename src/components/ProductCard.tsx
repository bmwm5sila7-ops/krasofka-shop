import { useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { ColorOption, Product } from '../types/store';
import { formatPrice, getDiscountPercent } from '../utils/security';
import { SneakerVisual } from './SneakerVisual';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product, size: number, color: ColorOption) => void;
  onOpenDetail: (product: Product, selectedColorId: string, selectedSize: number) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onOpenDetail,
}: ProductCardProps) {
  const [selectedColorId, setSelectedColorId] = useState<string>(product.colors[0].id);
  const [selectedSize, setSelectedSize] = useState<number>(
    product.sizes[Math.min(2, product.sizes.length - 1)]
  );

  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
  const discountPercent = getDiscountPercent(product.price, product.oldPrice);

  return (
    <article className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(9,9,11,0.08)]">
      {/* 4:3 Studio Image Area */}
      <button
        type="button"
        onClick={() => onOpenDetail(product, activeColor.id, selectedSize)}
        className="relative aspect-[4/3] w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
        aria-label={`${product.name} tafsilotlarini ochish`}
      >
        <SneakerVisual product={product} activeColor={activeColor} />
      </button>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {/* Clean Unboxed Metadata Line (Zero-Pill Discipline) */}
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
            <div className="flex items-center gap-1.5 truncate">
              <span className="font-semibold text-zinc-700">{product.brandStyle}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
              {product.isNew && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-blue-600">Yangi</span>
                </>
              )}
            </div>

            {discountPercent > 0 && (
              <span className="font-mono text-xs font-semibold text-rose-600 tabular-nums shrink-0">
                -{discountPercent}%
              </span>
            )}
          </div>

          {/* Product Title & Short Summary */}
          <div>
            <button
              type="button"
              onClick={() => onOpenDetail(product, activeColor.id, selectedSize)}
              className="text-left font-display text-base font-bold text-zinc-950 hover:text-blue-600 transition-colors line-clamp-1 focus-visible:outline-none focus-visible:underline"
            >
              {product.name}
            </button>
            <p className="mt-1 text-xs text-zinc-500 line-clamp-2 leading-relaxed">
              {product.shortDesc}
            </p>
          </div>

          {/* Price Baseline */}
          <div className="flex items-baseline gap-2.5 pt-0.5">
            <span className="font-mono text-[15px] font-semibold text-zinc-950 tabular-nums">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="font-mono text-xs text-zinc-400 line-through tabular-nums">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          {/* Color Selector (interactive only when multiple real colorway images exist) */}
          <div className="flex items-center justify-between gap-3 pt-1">
            {product.colors.length > 1 ? (
              <div className="flex items-center gap-2" role="group" aria-label="Rang tanlash">
                {product.colors.map((color) => {
                  const isSelected = color.id === activeColor.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColorId(color.id)}
                      title={color.name}
                      aria-label={`Rang: ${color.name}`}
                      aria-pressed={isSelected}
                      className={`w-5 h-5 rounded-full border transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 ${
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
              <div className="flex items-center gap-1.5">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-zinc-300 shrink-0"
                  style={{ backgroundColor: activeColor.hex }}
                  aria-hidden="true"
                />
                <span className="text-[11px] text-zinc-500">Yagona rang</span>
              </div>
            )}
            <span className="text-[11px] font-medium text-zinc-600 truncate">
              {activeColor.name}
            </span>
          </div>

          {/* Size Quick Selector */}
          <div className="space-y-1.5">
            <span className="block text-[11px] font-medium text-zinc-500">O‘lcham (EU)</span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="O‘lcham tanlash">
              {product.sizes.map((size) => {
                const isSelected = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={isSelected}
                    className={`min-w-[34px] h-8 px-2 text-xs font-mono font-medium rounded border transition-colors duration-150 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isSelected
                        ? 'bg-zinc-950 text-white border-zinc-950'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-3 border-t border-zinc-100 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedSize, activeColor)}
            className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Savatchaga</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-label={
              isFavorite ? `${product.name}ni sevimlilardan olish` : `${product.name}ni sevimlilarga qo‘shish`
            }
            aria-pressed={isFavorite}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              isFavorite
                ? 'bg-rose-50 border-rose-200 text-rose-600'
                : 'bg-white border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onOpenDetail(product, activeColor.id, selectedSize)}
            className="inline-flex items-center justify-center h-10 px-3 rounded-lg border border-zinc-200 hover:border-zinc-400 text-zinc-800 text-xs font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Tafsilotlar
          </button>
        </div>
      </div>
    </article>
  );
}
