import { useState } from 'react';
import { ColorOption, Product } from '../types/store';

interface SneakerVisualProps {
  product: Product;
  activeColor: ColorOption;
  className?: string;
}

export function SneakerVisual({ product, activeColor, className = '' }: SneakerVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (product.imageUrl && !imageError) {
    const isDarkHeroPhoto = product.id === 'sz-01';
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${
          isDarkHeroPhoto ? 'bg-zinc-950' : 'bg-[#ECEDF0]'
        } ${className}`}
      >
        <img
          src={product.imageUrl}
          alt={`${product.name} — ${activeColor.name}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        {product.colors.length > 1 && (
          <div
            className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/85 backdrop-blur-xs px-2 py-1 rounded text-[11px] font-medium text-zinc-800 border border-zinc-200/70"
            aria-hidden="true"
          >
            <span
              className="w-2.5 h-2.5 rounded-full border border-zinc-400/60"
              style={{ backgroundColor: activeColor.hex }}
            />
            <span>{activeColor.name}</span>
          </div>
        )}
      </div>
    );
  }

  // Studio-rendered dynamic colorway SVG for vector editions or image fallback
  const primary = activeColor.hex;
  const secondary = activeColor.secondaryHex;
  const accent = activeColor.accentHex;
  const silhouette = product.vectorSilhouette ?? 'runner';

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F4F4F6] via-[#EAECEF] to-[#DFDFE4] overflow-hidden ${className}`}
    >
      {/* Subtle studio floor shadow */}
      <svg
        viewBox="0 0 400 300"
        className="w-[88%] h-[88%] drop-shadow-[0_14px_18px_rgba(9,9,11,0.12)] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        role="img"
        aria-label={`${product.name} — ${activeColor.name}`}
      >
        <ellipse cx="202" cy="236" rx="142" ry="12" fill="rgba(9,9,11,0.12)" />

        {silhouette === 'court' ? (
          <g>
            {/* Midsole */}
            <path
              d="M52 204 C52 222 68 228 96 228 L314 228 C334 228 346 218 346 204 L344 192 L54 192 Z"
              fill="#FFFFFF"
              stroke="#D4D4D8"
              strokeWidth="2"
            />
            {/* Outsole tread */}
            <path
              d="M58 223 L338 223 L332 230 L66 230 Z"
              fill={secondary}
            />
            {/* Main upper */}
            <path
              d="M58 193 C56 168 62 135 80 112 C94 128 118 134 140 120 C156 108 168 92 182 88 L226 118 C258 138 308 148 336 166 C346 174 346 184 344 193 Z"
              fill={primary}
              stroke="#A1A1AA"
              strokeWidth="1.5"
            />
            {/* Heel tab */}
            <path
              d="M59 156 C64 132 72 118 82 111 C92 124 102 130 114 134 L94 166 Z"
              fill={secondary}
            />
            {/* Side stripe */}
            <path
              d="M126 168 L236 156 L248 166 L132 180 Z"
              fill={accent}
            />
            {/* Toe overlay */}
            <path
              d="M276 162 C308 164 334 172 344 192 L286 192 Z"
              fill={secondary}
              opacity="0.25"
            />
            {/* Laces */}
            <g stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round">
              <line x1="184" y1="98" x2="198" y2="106" />
              <line x1="200" y1="109" x2="215" y2="117" />
              <line x1="217" y1="120" x2="233" y2="128" />
              <line x1="235" y1="131" x2="251" y2="138" />
            </g>
          </g>
        ) : silhouette === 'junior' ? (
          <g>
            {/* Sculpted Foam Midsole */}
            <path
              d="M48 198 C46 218 66 228 98 228 L316 228 C340 228 352 214 348 196 L332 188 L56 186 Z"
              fill="#FFFFFF"
              stroke="#D4D4D8"
              strokeWidth="2"
            />
            <path
              d="M66 216 L130 216 L142 224 L62 224 Z"
              fill={accent}
            />
            {/* Upper body */}
            <path
              d="M56 187 C56 154 66 122 86 102 C102 120 124 126 146 112 C164 100 176 82 192 80 L236 116 C270 138 318 146 340 166 C348 175 348 186 346 194 Z"
              fill={primary}
              stroke="#71717A"
              strokeWidth="1.5"
            />
            {/* Dynamic midfoot cage */}
            <path
              d="M122 186 L160 116 L186 126 L154 186 Z"
              fill={secondary}
              opacity="0.9"
            />
            <path
              d="M168 186 L204 126 L224 136 L196 186 Z"
              fill={accent}
            />
            {/* Toe bumper */}
            <path
              d="M284 156 C318 160 338 170 346 194 L292 194 Z"
              fill={secondary}
              opacity="0.45"
            />
            {/* Laces */}
            <g stroke={accent} strokeWidth="4" strokeLinecap="round">
              <line x1="190" y1="92" x2="206" y2="100" />
              <line x1="208" y1="104" x2="224" y2="112" />
              <line x1="226" y1="116" x2="242" y2="124" />
            </g>
          </g>
        ) : (
          <g>
            {/* Runner sculpted sole */}
            <path
              d="M46 196 C46 218 68 228 104 228 L316 228 C342 228 354 212 348 194 L328 184 L54 182 Z"
              fill="#FFFFFF"
              stroke="#D4D4D8"
              strokeWidth="2"
            />
            <path
              d="M54 220 L338 220 L330 229 L64 229 Z"
              fill={secondary}
            />
            {/* Upper runner silhouette */}
            <path
              d="M54 184 C56 154 64 126 84 106 C100 124 126 128 148 114 C166 102 178 86 192 84 L234 118 C268 138 318 146 340 164 C348 173 348 184 346 192 Z"
              fill={primary}
              stroke="#A1A1AA"
              strokeWidth="1.5"
            />
            {/* Heel counter */}
            <path
              d="M54 184 C56 156 64 134 78 122 L114 140 L102 184 Z"
              fill={accent}
            />
            {/* Side dynamic overlay */}
            <path
              d="M116 176 C158 168 212 152 252 142 L262 154 C224 166 172 180 122 186 Z"
              fill={secondary}
            />
            {/* Laces */}
            <g stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round">
              <line x1="188" y1="95" x2="204" y2="103" />
              <line x1="205" y1="107" x2="221" y2="115" />
              <line x1="223" y1="119" x2="239" y2="127" />
              <line x1="241" y1="131" x2="257" y2="138" />
            </g>
          </g>
        )}
      </svg>

      <div
        className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/85 backdrop-blur-xs px-2 py-1 rounded text-[11px] font-medium text-zinc-800 border border-zinc-200/70"
        aria-hidden="true"
      >
        <span
          className="w-2.5 h-2.5 rounded-full border border-zinc-400/60"
          style={{ backgroundColor: activeColor.hex }}
        />
        <span>{activeColor.name}</span>
      </div>
    </div>
  );
}
