import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { PageRoute } from '../types/store';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
  favoritesCount: number;
  onOpenCartDrawer: () => void;
}

const DESKTOP_NAV_ITEMS: Array<{ id: PageRoute; label: string }> = [
  { id: 'catalog', label: 'Katalog' },
  { id: 'new', label: 'Yangi' },
  { id: 'sale', label: 'Chegirmalar' },
  { id: 'favorites', label: 'Sevimlilar' },
  { id: 'contact', label: 'Aloqa' },
];

const MOBILE_ALL_PAGES: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'catalog', label: 'Barcha krossovkalar' },
  { id: 'men', label: 'Erkaklar' },
  { id: 'women', label: 'Ayollar' },
  { id: 'kids', label: 'Bolalar' },
  { id: 'new', label: 'Yangi kolleksiya' },
  { id: 'sale', label: 'Chegirmalar' },
  { id: 'favorites', label: 'Sevimlilar' },
  { id: 'cart', label: 'Savatcha' },
  { id: 'about', label: 'Biz haqimizda' },
  { id: 'contact', label: 'Aloqa' },
];

export function Header({
  currentPage,
  onNavigate,
  cartCount,
  favoritesCount,
  onOpenCartDrawer,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const isCatalogGroup =
    currentPage === 'catalog' ||
    currentPage === 'men' ||
    currentPage === 'women' ||
    currentPage === 'kids';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          Sneaker Zone
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'catalog' ? isCatalogGroup : currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                  isActive ? 'text-zinc-950 font-semibold' : 'hover:text-zinc-950'
                }`}
              >
                <span>
                  {item.id === 'favorites' && favoritesCount > 0
                    ? `${item.label} (${favoritesCount})`
                    : item.label}
                </span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-blue-600"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCartDrawer}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-zinc-950 hover:bg-blue-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            aria-label={`Savatcha, ${cartCount} ta mahsulot`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Savatcha ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-zinc-900 hover:bg-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-4 py-4">
          <nav aria-label="Mobil navigatsiya" className="grid grid-cols-2 gap-2">
            {MOBILE_ALL_PAGES.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap truncate ${
                    isActive
                      ? 'bg-zinc-950 text-white'
                      : 'bg-zinc-50 text-zinc-800 hover:bg-zinc-100'
                  }`}
                >
                  {item.id === 'favorites' && favoritesCount > 0
                    ? `${item.label} (${favoritesCount})`
                    : item.id === 'cart' && cartCount > 0
                    ? `${item.label} (${cartCount})`
                    : item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
