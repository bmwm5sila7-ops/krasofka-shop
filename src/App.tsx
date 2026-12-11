import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PRODUCTS } from './data/products';
import { CartItem, ColorOption, OrderRecord, PageRoute, Product } from './types/store';
import { safeReadStorage, safeWriteStorage } from './utils/security';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { CatalogView } from './components/CatalogView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CartCheckoutView } from './components/CartCheckoutView';
import { FavoritesView } from './components/FavoritesView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  cart: 'sneaker_zone_cart_v1',
  favorites: 'sneaker_zone_favorites_v1',
  orders: 'sneaker_zone_orders_v1',
} as const;

const isCartArray = (val: unknown): val is CartItem[] =>
  Array.isArray(val) &&
  val.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.key === 'string' &&
      typeof item.productId === 'string' &&
      typeof item.selectedSize === 'number' &&
      typeof item.selectedColorId === 'string' &&
      typeof item.quantity === 'number' &&
      item.quantity > 0
  );

const isStringArray = (val: unknown): val is string[] =>
  Array.isArray(val) && val.every((item) => typeof item === 'string');

const isOrderArray = (val: unknown): val is OrderRecord[] =>
  Array.isArray(val) &&
  val.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.orderNumber === 'string' &&
      typeof item.total === 'number'
  );

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    safeReadStorage<CartItem[]>(STORAGE_KEYS.cart, [], isCartArray)
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEYS.favorites, [], isStringArray)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    safeReadStorage<OrderRecord[]>(STORAGE_KEYS.orders, [], isOrderArray)
  );

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [detailModal, setDetailModal] = useState<{
    product: Product;
    colorId: string;
    size: number;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.cart, cartItems);
  }, [cartItems]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.favorites, favoriteIds);
  }, [favoriteIds]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.orders, orders);
  }, [orders]);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (productId: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(
        exists ? 'Sevimlilardan olib tashlandi' : 'Sevimlilar ro‘yxatiga qo‘shildi'
      );
      return next;
    });
  };

  const handleAddToCart = (product: Product, size: number, color: ColorOption) => {
    const key = `${product.id}__${size}__${color.id}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          selectedSize: size,
          selectedColorId: color.id,
          quantity: 1,
        },
      ];
    });
    showToast(`${product.name} (${size} EU) savatchaga qo‘shildi`);
  };

  const handleUpdateCartQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);

  const isCatalogRoute =
    currentPage === 'catalog' ||
    currentPage === 'men' ||
    currentPage === 'women' ||
    currentPage === 'kids' ||
    currentPage === 'new' ||
    currentPage === 'sale';

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={totalCartCount}
        favoritesCount={favoriteIds.length}
        onOpenCartDrawer={() => setCartDrawerOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'home' && (
              <>
                <HeroSection onNavigate={handleNavigate} />

                {/* Section 2: Featured Collection (3-column grid) */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-zinc-200">
                    <div>
                      <p className="text-xs font-medium text-zinc-500">
                        Tanlangan modellar
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 mt-1">
                        Mavsumning asosiy krossovkalari
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleNavigate('men')}
                        className="px-3.5 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-900 transition-colors"
                      >
                        Erkaklar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate('women')}
                        className="px-3.5 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-900 transition-colors"
                      >
                        Ayollar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate('kids')}
                        className="px-3.5 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-900 transition-colors"
                      >
                        Bolalar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate('catalog')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-xs font-semibold transition-colors"
                      >
                        <span>Barcha modellar</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {featuredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isFavorite={favoriteIds.includes(product.id)}
                        onToggleFavorite={handleToggleFavorite}
                        onAddToCart={handleAddToCart}
                        onOpenDetail={(prod, colorId, size) =>
                          setDetailModal({ product: prod, colorId, size })
                        }
                      />
                    ))}
                  </div>
                </section>

                {/* Section 3: Brand Story / Audience Entry */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
                  <div className="rounded-2xl bg-zinc-100 border border-zinc-200 p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-3">
                      <p className="text-xs font-medium text-zinc-500">
                        Sneaker Zone · Sifat va shaffoflik
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 [text-wrap:balance]">
                        Har bir juftlik qulaylik, muvozanat va toza chiziqlar asosida tanlangan.
                      </h2>
                      <p className="text-sm text-zinc-600 leading-relaxed max-w-2xl">
                        Katalogimizdagi modellar jahon yugurish va streetwear estetikasi
                        asosida shakllantirilgan namunaviy kolleksiyadir. Do‘konimiz haqida
                        batafsil o‘qing yoki savollaringiz bo‘lsa, bizga yozing.
                      </p>
                    </div>

                    <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => handleNavigate('about')}
                        className="px-5 py-3 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-xs font-semibold transition-colors"
                      >
                        Biz haqimizda
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate('sale')}
                        className="px-5 py-3 rounded-lg bg-white border border-zinc-300 hover:border-zinc-500 text-zinc-900 text-xs font-semibold transition-colors"
                      >
                        Chegirmalarni ko‘rish
                      </button>
                    </div>
                  </div>
                </section>
              </>
            )}

            {isCatalogRoute && (
              <CatalogView
                products={PRODUCTS}
                activeRoute={currentPage}
                onNavigate={handleNavigate}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
                onOpenDetail={(prod, colorId, size) =>
                  setDetailModal({ product: prod, colorId, size })
                }
              />
            )}

            {currentPage === 'favorites' && (
              <FavoritesView
                products={PRODUCTS}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
                onOpenDetail={(prod, colorId, size) =>
                  setDetailModal({ product: prod, colorId, size })
                }
                onNavigate={handleNavigate}
              />
            )}

            {currentPage === 'cart' && (
              <CartCheckoutView
                cartItems={cartItems}
                products={PRODUCTS}
                orders={orders}
                onUpdateQuantity={handleUpdateCartQuantity}
                onRemoveItem={handleRemoveCartItem}
                onClearCart={handleClearCart}
                onPlaceOrder={handlePlaceOrder}
                onNavigate={handleNavigate}
              />
            )}

            {currentPage === 'about' && <AboutView onNavigate={handleNavigate} />}

            {currentPage === 'contact' && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductDetailModal
        product={detailModal?.product ?? null}
        initialColorId={detailModal?.colorId}
        initialSize={detailModal?.size}
        isFavorite={detailModal ? favoriteIds.includes(detailModal.product.id) : false}
        onClose={() => setDetailModal(null)}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        products={PRODUCTS}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onNavigate={handleNavigate}
      />

      {/* Non-blocking Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-zinc-950 text-white text-xs font-medium shadow-xl border border-zinc-800"
          >
            <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
