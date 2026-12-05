import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'dark', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Unaltered square brand logo preserving exact form, ratio, and original #D1F3FC colors */}
      <span
        className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        } ${
          isLightText
            ? 'border border-white/25 bg-[var(--brand-logo)]'
            : 'bg-[var(--brand-logo)]'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-logo-ink)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-[var(--brand-logo)]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
