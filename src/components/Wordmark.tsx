import { STUDIO_INFO } from '../config/studio';

interface WordmarkProps {
  tone?: 'dark' | 'light';
  showArabicSub?: boolean;
}

export function Wordmark({ tone = 'dark', showArabicSub = false }: WordmarkProps) {
  const primaryColor = tone === 'light' ? 'text-[#F8F5EF]' : 'text-[#292521]';
  const subColor = tone === 'light' ? 'text-[#DFD1BE]' : 'text-[#A69380]';

  return (
    <span className="inline-flex flex-col items-center leading-none select-none whitespace-nowrap shrink-0">
      <span
        dir="ltr"
        className={`font-[Cormorant_Garamond,Georgia,serif] text-lg sm:text-xl md:text-2xl tracking-[0.22em] font-medium uppercase ${primaryColor}`}
      >
        {STUDIO_INFO.brandEnShort}
      </span>
      <span
        dir="ltr"
        className={`font-[Manrope,sans-serif] text-[9px] sm:text-[10px] tracking-[0.42em] uppercase mt-1 ${subColor}`}
      >
        {STUDIO_INFO.brandEnSub}
      </span>
      {showArabicSub && (
        <span className={`font-[Noto_Naskh_Arabic,serif] text-xs mt-1.5 ${subColor}`}>
          {STUDIO_INFO.brandAr}
        </span>
      )}
    </span>
  );
}
