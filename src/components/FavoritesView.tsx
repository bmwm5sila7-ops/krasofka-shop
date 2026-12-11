import { Heart } from 'lucide-react';
import { ColorOption, PageRoute, Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface FavoritesViewProps {
  products: Product[];
  favoriteIds: string[];
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product, size: number, color: ColorOption) => void;
  onOpenDetail: (product: Product, selectedColorId: string, selectedSize: number) => void;
  onNavigate: (page: PageRoute) => void;
}

export function FavoritesView({
  products,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onOpenDetail,
  onNavigate,
}: FavoritesViewProps) {
  const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <div className="pb-8 border-b border-zinc-200 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-zinc-500">Sneaker Zone · Saqlanganlar</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 mt-1">
            Sevimlilar ro‘yxati
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Yoqtirgan krossovkalaringiz brauzer xotirasida saqlanadi va keyinroq savatchaga
            qo‘shishingiz mumkin.
          </p>
        </div>

        <span className="font-mono text-xs text-zinc-500 tabular-nums">
          {favoriteProducts.length} ta model
        </span>
      </div>

      {favoriteProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 py-16 px-6 text-center rounded-2xl border border-zinc-200 bg-zinc-50 space-y-3">
          <Heart className="w-10 h-10 text-zinc-300 mx-auto" aria-hidden="true" />
          <p className="font-display text-xl font-bold text-zinc-950">
            Sevimlilar ro‘yxati hozircha bo‘sh
          </p>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            Har bir mahsulot kartasidagi yurakcha tugmasini bosib, o‘zingizga yoqqan
            modellarni shu yerga jamlang.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="mt-2 inline-flex items-center px-5 py-2.5 rounded-lg bg-zinc-950 text-white text-xs font-semibold hover:bg-blue-600 transition-colors"
          >
            Katalogga o‘tish
          </button>
        </div>
      )}
    </section>
  );
}
