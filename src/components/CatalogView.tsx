import { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import {
  ColorOption,
  PageRoute,
  Product,
  SortOption,
  StyleInspiration,
} from '../types/store';
import { formatPrice, getDiscountPercent, sanitizeInput } from '../utils/security';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  products: Product[];
  activeRoute: PageRoute;
  onNavigate: (page: PageRoute) => void;
  favoriteIds: string[];
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product, size: number, color: ColorOption) => void;
  onOpenDetail: (product: Product, selectedColorId: string, selectedSize: number) => void;
}

const ROUTE_META: Record<
  'catalog' | 'men' | 'women' | 'kids' | 'new' | 'sale',
  { title: string; subtitle: string }
> = {
  catalog: {
    title: 'Barcha krossovkalar',
    subtitle:
      'Yugurish, kort va kundalik ko‘cha uslubi uchun saralangan namunaviy katalog.',
  },
  men: {
    title: 'Erkaklar kolleksiyasi',
    subtitle:
      'Texnik amortizatsiya, nafas oluvchi to‘r va minimalistik charm siluetlar.',
  },
  women: {
    title: 'Ayollar kolleksiyasi',
    subtitle:
      'Yengil vazn, marvarid-kumush ranglar va kun bo‘yi qulaylik beruvchi tagliklar.',
  },
  kids: {
    title: 'Bolalar va o‘smirlar',
    subtitle:
      'Maktab, sport va faol harakat uchun egiluvchan hamda chidamli krossovkalar.',
  },
  new: {
    title: 'Yangi kolleksiya',
    subtitle: '2026-yilgi mavsum uchun qo‘shilgan eng so‘nggi modellar.',
  },
  sale: {
    title: 'Chegirmadagi modellar',
    subtitle: 'Tanlangan krossovkalar uchun maxsus pasaytirilgan narxlar.',
  },
};

const CATEGORY_TABS: Array<{ id: PageRoute; label: string }> = [
  { id: 'catalog', label: 'Barchasi' },
  { id: 'men', label: 'Erkaklar' },
  { id: 'women', label: 'Ayollar' },
  { id: 'kids', label: 'Bolalar' },
  { id: 'new', label: 'Yangi kolleksiya' },
  { id: 'sale', label: 'Chegirmalar' },
];

const ALL_STYLES: StyleInspiration[] = [
  'AeroStride',
  'CourtLab',
  'UrbanForm',
  'TrailApex',
  'VelvetRun',
];

const ALL_SIZES = [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45];

export function CatalogView({
  products,
  activeRoute,
  onNavigate,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onOpenDetail,
}: CatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<number | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(2000000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const routeKey =
    activeRoute === 'men' ||
    activeRoute === 'women' ||
    activeRoute === 'kids' ||
    activeRoute === 'new' ||
    activeRoute === 'sale'
      ? activeRoute
      : 'catalog';

  const meta = ROUTE_META[routeKey];

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedStyle('all');
    setSelectedSize('all');
    setMaxPrice(2000000);
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const query = sanitizeInput(searchQuery, 80).toLowerCase();

    const list = products.filter((item) => {
      if (routeKey === 'men' && item.category !== 'Erkaklar') return false;
      if (routeKey === 'women' && item.category !== 'Ayollar') return false;
      if (routeKey === 'kids' && item.category !== 'Bolalar') return false;
      if (routeKey === 'new' && !item.isNew) return false;
      if (routeKey === 'sale' && !(item.oldPrice && item.oldPrice > item.price)) {
        return false;
      }

      if (selectedStyle !== 'all' && item.brandStyle !== selectedStyle) return false;
      if (selectedSize !== 'all' && !item.sizes.includes(selectedSize)) return false;
      if (item.price > maxPrice) return false;

      if (query) {
        const haystack =
          `${item.name} ${item.brandStyle} ${item.category} ${item.shortDesc} ${item.sku}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'newest':
          return Number(b.isNew) - Number(a.isNew);
        case 'discount':
          return (
            getDiscountPercent(b.price, b.oldPrice) -
            getDiscountPercent(a.price, a.oldPrice)
          );
        case 'featured':
        default:
          return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
      }
    });

    return sorted;
  }, [products, routeKey, searchQuery, selectedStyle, selectedSize, maxPrice, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedStyle !== 'all' ||
    selectedSize !== 'all' ||
    maxPrice < 2000000;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      {/* Page Title & Count */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-zinc-200">
        <div className="space-y-2">
          <p className="text-xs font-medium text-zinc-500">
            Sneaker Zone · Namunaviy katalog
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 [text-wrap:balance]">
            {meta.title}
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl">{meta.subtitle}</p>
        </div>

        <p className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
          {filteredProducts.length} ta model topildi
        </p>
      </div>

      {/* Category Segmented Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-1.5 p-1.5 bg-zinc-100 rounded-xl w-full lg:w-fit">
        {CATEGORY_TABS.map((tab) => {
          const isActive = routeKey === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isActive
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Search, Sort & Filter Toolbar */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Model nomi, uslub yoki kod bo‘yicha qidirish..."
            maxLength={80}
            aria-label="Krossovkalarni qidirish"
            className="w-full h-11 pl-10 pr-4 rounded-lg border border-zinc-200 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen((prev) => !prev)}
            aria-expanded={filtersOpen}
            className={`inline-flex items-center gap-2 h-11 px-4 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              filtersOpen || hasActiveFilters
                ? 'border-zinc-950 bg-zinc-950 text-white'
                : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            <span>Filtrlar</span>
          </button>

          <label className="flex items-center gap-2 text-xs text-zinc-600">
            <span className="hidden sm:inline font-medium">Saralash:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Narx va tartib bo‘yicha saralash"
              className="h-11 px-3 rounded-lg border border-zinc-200 bg-white text-xs font-semibold text-zinc-900 focus:outline-none focus:border-zinc-950"
            >
              <option value="featured">Tavsiya etilgan</option>
              <option value="price-asc">Narx: arzondan qimmatga</option>
              <option value="price-desc">Narx: qimmatdan arzonga</option>
              <option value="newest">Yangi modellar</option>
              <option value="discount">Chegirma foizi bo‘yicha</option>
            </select>
          </label>
        </div>
      </div>

      {/* Expandable Filter Controls */}
      {filtersOpen && (
        <div className="mt-4 p-5 rounded-xl bg-zinc-50 border border-zinc-200 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Style / Series Filter */}
          <div className="space-y-2">
            <label
              htmlFor="style-filter"
              className="block text-xs font-semibold text-zinc-800"
            >
              Uslub yo‘nalishi (brend uslubi)
            </label>
            <select
              id="style-filter"
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-white text-xs font-medium text-zinc-900 focus:outline-none focus:border-zinc-950"
            >
              <option value="all">Barcha yo‘nalishlar</option>
              {ALL_STYLES.map((style) => (
                <option key={style} value={style}>
                  {style}
                </option>
              ))}
            </select>
          </div>

          {/* Size Filter */}
          <div className="space-y-2">
            <label
              htmlFor="size-filter"
              className="block text-xs font-semibold text-zinc-800"
            >
              O‘lcham (EU)
            </label>
            <select
              id="size-filter"
              value={selectedSize}
              onChange={(e) =>
                setSelectedSize(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-white text-xs font-medium text-zinc-900 tabular-nums focus:outline-none focus:border-zinc-950"
            >
              <option value="all">Barcha o‘lchamlar</option>
              {ALL_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size} EU
                </option>
              ))}
            </select>
          </div>

          {/* Max Price Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="price-filter" className="font-semibold text-zinc-800">
                Maksimal narx
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {formatPrice(maxPrice)}
              </span>
            </div>
            <input
              id="price-filter"
              type="range"
              min={600000}
              max={2000000}
              step={50000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-zinc-400 tabular-nums">
              <span>600 000</span>
              <span>2 000 000 so‘m</span>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="md:col-span-3 flex justify-end pt-2 border-t border-zinc-200">
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Filtrlarni tozalash</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favoriteIds.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 py-16 px-6 text-center rounded-2xl border border-zinc-200 bg-zinc-50">
          <p className="font-display text-lg font-bold text-zinc-950">
            Tanlangan filtrlar bo‘yicha krossovka topilmadi
          </p>
          <p className="text-sm text-zinc-500 mt-1 max-w-md mx-auto">
            Qidiruv so‘zini o‘zgartiring yoki narx va o‘lcham filtrlarini tozalab qayta
            tekshiring.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-950 text-white text-xs font-semibold hover:bg-blue-600 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Barcha filtrlarni tiklash</span>
          </button>
        </div>
      )}
    </section>
  );
}
