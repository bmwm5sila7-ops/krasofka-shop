import { useState } from 'react';
import { ArrowRight, ImageOff } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/products';
import { PageRoute } from '../types/store';

interface HeroSectionProps {
  onNavigate: (page: PageRoute) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section className="bg-zinc-950 text-white border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                Sneaker Zone · 2026 Kolleksiyasi · Toshkent
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.05] text-white [text-wrap:balance]">
                Har qadamda muvozanat va zamonaviy uslub.
              </h1>

              <p className="text-base text-zinc-300 leading-relaxed max-w-lg">
                Qora, oq va kumush ranglar uyg‘unligidagi erkaklar, ayollar hamda bolalar
                krossovkalari. Tanlangan siluetlar, aniq o‘lchamlar va tezkor buyurtma
                rasmiylashtirish.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Katalogni ko‘rish</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('new')}
                className="inline-flex items-center px-5 py-3 rounded-lg border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900 text-zinc-100 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                Yangi kolleksiya
              </button>

              <button
                type="button"
                onClick={() => onNavigate('sale')}
                className="inline-flex items-center px-4 py-3 text-sm font-medium text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-600 hover:decoration-white transition-colors whitespace-nowrap shrink-0"
              >
                Chegirmalar
              </button>
            </div>
          </div>

          {/* Right Flagship Imagery */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/9] lg:h-full lg:min-h-[400px] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="AeroStride Obsidian Run 01 — Sneaker Zone flagman krossovkasi"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900">
                  <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 mb-3">
                    <ImageOff className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-bold text-white">
                    AeroStride Obsidian Run 01
                  </p>
                  <p className="text-xs text-zinc-400 mt-1">
                    Sneaker Zone Studiya Flagman Modeli
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-zinc-300">Flagman model · Yangi kelgan</p>
                  <p className="font-display text-lg sm:text-xl font-bold text-white">
                    AeroStride Obsidian Run 01
                  </p>
                </div>
                <p className="font-mono text-sm sm:text-base font-semibold text-white tabular-nums">
                  1 490 000 so‘m
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Store Highlights Strip below Hero Split */}
        <div className="mt-10 pt-8 border-t border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-lg font-bold text-white tabular-nums">30 – 45</p>
            <p className="text-xs text-zinc-400 mt-1">
              Bolalar, ayollar va erkaklar uchun to‘liq o‘lchamlar
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-white tabular-nums">24 soat</p>
            <p className="text-xs text-zinc-400 mt-1">
              Toshkent bo‘ylab tezkor kuryer yetkazib berish
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-white tabular-nums">-25% gacha</p>
            <p className="text-xs text-zinc-400 mt-1">
              Mavsumiy chegirmalar tanlangan modellarda
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-white">Kafolatlangan sifat</p>
            <p className="text-xs text-zinc-400 mt-1">
              Topshirib olishda tekshirish va 14 kunlik almashtirish
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
