import { ExternalLink, Instagram } from 'lucide-react';
import { STUDIO_MEDIA } from '../config/media';
import { STUDIO_INFO } from '../config/studio';
import { useLanguage } from '../context/LanguageContext';
import { EditorialImage } from './EditorialImage';

const STRIP_ASSETS = [
  STUDIO_MEDIA.heroNewborn,
  STUDIO_MEDIA.familyWarmth,
  STUDIO_MEDIA.childrenWonder,
  STUDIO_MEDIA.beautyEditorial,
  STUDIO_MEDIA.foodCulinary,
  STUDIO_MEDIA.brandProduct,
];

export function SocialStrip() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#DFD1BE]/80">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 sm:mb-18">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-[#B39A68]" aria-hidden="true" />
              <p className="editorial-kicker">{t.social.kicker}</p>
            </div>
            <h2
              className={`font-editorial text-[#292521] font-normal ${
                lang === 'ar'
                  ? 'text-3xl sm:text-5xl leading-[1.3]'
                  : 'text-4xl sm:text-5xl leading-[1.15]'
              }`}
            >
              {t.social.headline}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#292521] text-[#F8F5EF] text-xs sm:text-sm hover:bg-[#3d3731] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
              <span>{t.social.instagramBtn}</span>
            </a>

            <a
              href={STUDIO_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#292521] border-b border-[#DFD1BE] hover:border-[#B39A68] pb-1 transition-colors whitespace-nowrap"
            >
              <span>{t.social.tiktokBtn}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#A69380]" strokeWidth={1.5} />
            </a>

            <a
              href={STUDIO_INFO.snapchatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#292521] border-b border-[#DFD1BE] hover:border-[#B39A68] pb-1 transition-colors whitespace-nowrap"
            >
              <span>{t.social.snapchatBtn}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#A69380]" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Staggered 6-frame Curated Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 items-start">
          {STRIP_ASSETS.map((asset, index) => (
            <a
              key={asset.id}
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.social.instagramBtn}
              className={`group block overflow-hidden ${
                index % 2 === 1 ? 'lg:mt-6 aspect-[4/5]' : 'aspect-square'
              }`}
            >
              <EditorialImage
                asset={asset}
                className="w-full h-full"
                imgClassName="transition-transform duration-1000 group-hover:scale-[1.05]"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
            </a>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#A69380]">{t.social.snapchatHandleLabel}</p>
      </div>
    </section>
  );
}
