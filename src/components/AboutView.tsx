import { useState } from 'react';
import { ArrowRight, ImageOff } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/products';
import { PageRoute } from '../types/store';

interface AboutViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-14">
      {/* Editorial Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium text-zinc-500">Sneaker Zone · Biz haqimizda</p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.08] [text-wrap:balance]">
            Minimalizm, qulaylik va harakat erkinligi uchun yaratilgan do‘kon.
          </h1>
          <p className="text-base text-zinc-600 leading-relaxed">
            Sneaker Zone — kundalik shahar hayoti va sport mashg‘ulotlari uchun saralangan
            zamonaviy krossovkalar platformasi. Biz ortiqcha shovqinsiz, toza dizayn va aniq
            texnik mezonlar asosida modellarni taqdim etamiz.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-xs font-semibold transition-colors"
            >
              <span>Katalogni ko‘rish</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center px-5 py-3 rounded-lg border border-zinc-200 hover:border-zinc-400 text-zinc-900 text-xs font-semibold transition-colors"
            >
              Biz bilan bog‘lanish
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-200">
            {!imgError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt="Sneaker Zone studiya ko‘rinishi"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-zinc-900">
                <div className="w-11 h-11 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 mb-3">
                  <ImageOff className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-display text-base font-bold text-white">Sneaker Zone</p>
                <p className="text-xs text-zinc-400 mt-1">Studiya arxivi</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Three Principles */}
      <div className="pt-10 border-t border-zinc-200 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <p className="font-mono text-xs text-blue-600 font-semibold">01.</p>
          <h2 className="font-display text-xl font-bold text-zinc-950">
            Material va amortizatsiya nazorati
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Har bir model nafas oluvchi to‘r, elastik EVA ko‘pik yoki sirpanmaydigan
            protektor kabi amaliy ko‘rsatkichlar asosida katalogga kiritiladi.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-mono text-xs text-blue-600 font-semibold">02.</p>
          <h2 className="font-display text-xl font-bold text-zinc-950">
            Erkaklar, ayollar va bolalar uchun
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed">
            30 EU dan 45 EU gacha bo‘lgan keng o‘lchamlar jadvali butun oila uchun mos
            keladigan modellarni bir joydan topishga yordam beradi.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-mono text-xs text-blue-600 font-semibold">03.</p>
          <h2 className="font-display text-xl font-bold text-zinc-950">
            Shaffof namunaviy katalog
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Katalogdagi AeroStride, CourtLab, UrbanForm va boshqa seriyalar mashhur sport
            hamda streetwear uslublaridan ilhomlangan namunaviy modellardir. Sneaker Zone
            Nike, Adidas yoki Puma brendlarining rasmiy hamkori hisoblanmaydi.
          </p>
        </div>
      </div>
    </section>
  );
}
