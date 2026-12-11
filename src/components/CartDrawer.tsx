import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, PageRoute, Product } from '../types/store';
import { formatPrice } from '../utils/security';
import { SneakerVisual } from './SneakerVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  products: Product[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  products,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resolvedItems = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const color =
        product.colors.find((c) => c.id === item.selectedColorId) ?? product.colors[0];
      return { item, product, color };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.item.quantity,
    0
  );

  const handleGoToCart = () => {
    onClose();
    onNavigate('cart');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Savatcha oynasi"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-extrabold text-zinc-950">
              Savatcha
            </h2>
            <p className="text-xs text-zinc-500 tabular-nums">
              {resolvedItems.reduce((acc, r) => acc + r.item.quantity, 0)} ta mahsulot
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Savatchani yopish"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {resolvedItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-zinc-300 mx-auto" aria-hidden="true" />
              <p className="font-display text-base font-bold text-zinc-900">
                Savatchangiz hozircha bo‘sh
              </p>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                Katalogdan yoqqan krossovkani tanlang, o‘lcham va rangini belgilab
                savatchaga qo‘shing.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('catalog');
                }}
                className="inline-flex items-center px-4 py-2.5 rounded-lg bg-zinc-950 text-white text-xs font-semibold hover:bg-blue-600 transition-colors"
              >
                Katalogga o‘tish
              </button>
            </div>
          ) : (
            resolvedItems.map(({ item, product, color }) => (
              <div
                key={item.key}
                className="flex gap-4 pb-4 border-b border-zinc-100 last:border-none"
              >
                <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0 bg-[#ECEDF0] border border-zinc-200">
                  <SneakerVisual product={product} activeColor={color} />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-zinc-950 truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {color.name} · {item.selectedSize} EU
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label={`${product.name}ni o‘chirish`}
                      className="p-1.5 text-zinc-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 mt-2">
                    <div className="inline-flex items-center border border-zinc-200 rounded-lg">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, -1)}
                        aria-label="Sonini kamaytirish"
                        className="w-7 h-7 inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, 1)}
                        aria-label="Sonini oshirish"
                        className="w-7 h-7 inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="font-mono text-xs font-semibold text-zinc-950 tabular-nums">
                      {formatPrice(product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {resolvedItems.length > 0 && (
          <div className="p-6 border-t border-zinc-200 bg-zinc-50 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Jami mahsulotlar</span>
              <span className="font-mono font-bold text-zinc-950 tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-zinc-500">
              1 200 000 so‘mdan yuqori buyurtmalarda Toshkent bo‘ylab yetkazib berish bepul.
            </p>
            <button
              type="button"
              onClick={handleGoToCart}
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-sm font-semibold transition-colors"
            >
              <span>Savatcha va buyurtma berish</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
