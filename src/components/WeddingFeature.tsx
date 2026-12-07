import { ExternalLink, Instagram } from 'lucide-react';
import { STUDIO_INFO } from '../config/studio';
import { useLanguage } from '../context/LanguageContext';

export function WeddingFeature() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-20 sm:py-28 px-6 sm:px-10 lg:px-16 border-t border-[#DFD1BE]/80">
      <div className="max-w-4xl mx-auto border-y border-[#DFD1BE] py-14 sm:py-20 text-center">
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="h-px w-8 bg-[#B39A68]" aria-hidden="true" />
          <p className="editorial-kicker">{t.wedding.kicker}</p>
          <span className="h-px w-8 bg-[#B39A68]" aria-hidden="true" />
        </div>

        <h2
          className={`font-editorial text-[#292521] font-normal mb-5 ${
            lang === 'ar'
              ? 'text-3xl sm:text-5xl leading-[1.3]'
              : 'text-4xl sm:text-5xl leading-[1.15]'
          }`}
        >
          {t.wedding.headline}
        </h2>

        <p className="text-base text-[#292521]/80 leading-[1.85] max-w-xl mx-auto mb-9">
          {t.wedding.description}
        </p>

        <a
          href={STUDIO_INFO.weddingInstagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 border border-[#292521] text-[#292521] text-sm hover:bg-[#292521] hover:text-[#F8F5EF] transition-colors whitespace-nowrap"
        >
          <Instagram className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
          <span>{t.wedding.cta}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-70" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
