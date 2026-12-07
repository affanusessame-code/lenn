import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  tone?: 'dark' | 'light';
}

export function LanguageSwitcher({ tone = 'dark' }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  const activeClass =
    tone === 'light'
      ? 'text-[#F8F5EF] border-b border-[#B39A68]'
      : 'text-[#292521] border-b border-[#B39A68]';

  const inactiveClass =
    tone === 'light'
      ? 'text-[#DFD1BE]/75 hover:text-[#F8F5EF]'
      : 'text-[#A69380] hover:text-[#292521]';

  const dividerClass = tone === 'light' ? 'text-[#DFD1BE]/40' : 'text-[#A69380]/50';

  return (
    <div
      className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase shrink-0"
      role="group"
      aria-label={lang === 'ar' ? 'تغيير اللغة' : 'Switch language'}
    >
      <button
        type="button"
        onClick={() => setLang('ar')}
        aria-pressed={lang === 'ar'}
        aria-label="التبديل إلى العربية"
        className={`pb-0.5 transition-colors cursor-pointer whitespace-nowrap min-h-[32px] px-1 focus-visible:outline-2 focus-visible:outline-[#B39A68] ${
          lang === 'ar' ? activeClass : inactiveClass
        }`}
      >
        AR
      </button>
      <span aria-hidden="true" className={dividerClass}>
        /
      </span>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        aria-label="Switch to English"
        className={`pb-0.5 transition-colors cursor-pointer whitespace-nowrap min-h-[32px] px-1 focus-visible:outline-2 focus-visible:outline-[#B39A68] ${
          lang === 'en' ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
    </div>
  );
}
