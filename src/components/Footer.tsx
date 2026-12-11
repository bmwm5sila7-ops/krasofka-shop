import { PageRoute } from '../types/store';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-zinc-800">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              Sneaker Zone
            </button>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
              Qora, oq va kumush ranglar estetikasi asosidagi zamonaviy krossovkalar
              namunaviy internet-do‘koni.
            </p>
          </div>

          {/* Categories */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-white">Katalog</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white transition-colors"
                >
                  Barcha krossovkalar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('men')}
                  className="hover:text-white transition-colors"
                >
                  Erkaklar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('women')}
                  className="hover:text-white transition-colors"
                >
                  Ayollar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('kids')}
                  className="hover:text-white transition-colors"
                >
                  Bolalar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('new')}
                  className="hover:text-white transition-colors"
                >
                  Yangi kolleksiya
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sale')}
                  className="hover:text-white transition-colors"
                >
                  Chegirmalar
                </button>
              </li>
            </ul>
          </div>

          {/* Store Pages */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-white">Do‘kon va yordam</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  Bosh sahifa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('favorites')}
                  className="hover:text-white transition-colors"
                >
                  Sevimlilar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cart')}
                  className="hover:text-white transition-colors"
                >
                  Savatcha
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  Biz haqimizda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Aloqa
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>© 2026 Sneaker Zone. Barcha huquqlar himoyalangan.</p>
          <p>
            Namunaviy katalog: Nike, Adidas yoki Puma brendlari bilan rasmiy hamkorlik
            mavjud emas.
          </p>
        </div>
      </div>
    </footer>
  );
}
