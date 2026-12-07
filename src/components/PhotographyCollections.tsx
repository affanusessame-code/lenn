import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { PHOTOGRAPHY_CATEGORIES, type CategorySlug } from '../config/categories';
import { useLanguage } from '../context/LanguageContext';
import { buildCategoryWhatsAppUrl } from '../utils/booking';
import { EditorialImage } from './EditorialImage';

interface PhotographyCollectionsProps {
  onBookCategory?: (category: CategorySlug) => void;
}

export function PhotographyCollections({ onBookCategory }: PhotographyCollectionsProps) {
  const { t, lang, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="collections"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#DFD1BE]/80"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-[#B39A68]" aria-hidden="true" />
              <p className="editorial-kicker">{t.collections.kicker}</p>
            </div>
            <h2
              className={`font-editorial text-[#292521] font-normal ${
                lang === 'ar'
                  ? 'text-3xl sm:text-5xl leading-[1.3]'
                  : 'text-4xl sm:text-5xl lg:text-[54px] leading-[1.12]'
              }`}
            >
              {t.collections.headline}
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#292521]/75 leading-[1.85] lg:pb-1">
            {t.collections.subtitle}
          </p>
        </div>

        {/* Magazine Spreads with Varied Asymmetrical Compositions */}
        <div className="space-y-20 sm:space-y-28 lg:space-y-32">
          {PHOTOGRAPHY_CATEGORIES.map((category, index) => {
            const title = lang === 'ar' ? category.titleAr : category.titleEn;
            const altTitle = lang === 'ar' ? category.titleEn : category.titleAr;
            const description = lang === 'ar' ? category.descriptionAr : category.descriptionEn;
            const note = lang === 'ar' ? category.editorialNoteAr : category.editorialNoteEn;
            const waUrl = buildCategoryWhatsAppUrl(category.id, lang);

            // Cycle 3 distinct editorial spread proportions so no two consecutive spreads feel identical
            const layoutMode = index % 3;
            const isReversed = index % 2 === 1;

            const imageSpanClass =
              layoutMode === 0
                ? isReversed
                  ? 'lg:col-span-7 lg:order-2'
                  : 'lg:col-span-7 lg:order-1'
                : layoutMode === 1
                  ? 'lg:col-span-6 lg:col-start-2 lg:order-1'
                  : 'lg:col-span-6 lg:col-start-7 lg:order-2';

            const textSpanClass =
              layoutMode === 0
                ? isReversed
                  ? 'lg:col-span-5 lg:order-1 lg:pe-8'
                  : 'lg:col-span-5 lg:order-2 lg:ps-8'
                : layoutMode === 1
                  ? 'lg:col-span-4 lg:col-start-9 lg:order-2'
                  : 'lg:col-span-5 lg:col-start-1 lg:order-1';

            const aspectClass =
              category.media.aspectRatio === '3:4'
                ? 'aspect-[3/4] sm:aspect-[4/4.6]'
                : layoutMode === 0
                  ? 'aspect-[16/11]'
                  : 'aspect-[4/3]';

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Full-Bleed Editorial Image */}
                <div className={imageSpanClass}>
                  <Link
                    to={`/photography/${category.id}`}
                    className="group block overflow-hidden focus-visible:outline-2 focus-visible:outline-[#B39A68]"
                  >
                    <div className={`w-full overflow-hidden ${aspectClass}`}>
                      <EditorialImage
                        asset={category.media}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
                        sizes="(max-width: 1024px) 100vw, 56vw"
                      />
                    </div>
                  </Link>
                </div>

                {/* Editorial Monograph Copy */}
                <div className={textSpanClass}>
                  <div className="flex items-baseline gap-4 mb-5">
                    <span
                      dir="ltr"
                      className="font-[Cormorant_Garamond,serif] text-3xl sm:text-4xl text-[#B39A68] tabular-nums"
                    >
                      {category.number}
                    </span>
                    <span className="h-px flex-1 bg-[#DFD1BE]" aria-hidden="true" />
                    <span
                      dir={lang === 'ar' ? 'ltr' : 'rtl'}
                      className={`text-xs text-[#A69380] ${
                        lang === 'ar' ? 'tracking-[0.16em] uppercase text-[11px]' : ''
                      }`}
                    >
                      {altTitle}
                    </span>
                  </div>

                  <h3
                    className={`font-editorial text-[#292521] font-normal mb-4 ${
                      lang === 'ar'
                        ? 'text-2xl sm:text-4xl leading-[1.35]'
                        : 'text-3xl sm:text-4xl leading-[1.18]'
                    }`}
                  >
                    {title}
                  </h3>

                  <p className="text-base sm:text-[17px] text-[#292521]/85 leading-[1.85] mb-3">
                    {description}
                  </p>

                  <p className="text-sm text-[#A69380] leading-[1.8] mb-9">{note}</p>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-5 border-t border-[#DFD1BE]/80">
                    <Link
                      to={`/photography/${category.id}`}
                      className="group inline-flex items-center gap-2.5 text-sm font-medium text-[#292521] hover:text-[#B39A68] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B39A68]"
                    >
                      <span className="border-b border-[#292521] group-hover:border-[#B39A68] pb-0.5">
                        {t.collections.exploreBtn}
                      </span>
                      <ArrowIcon
                        className={`w-4 h-4 text-[#B39A68] transition-transform ${
                          isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                        }`}
                        strokeWidth={1.5}
                      />
                    </Link>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#292521] text-[#F8F5EF] text-xs sm:text-sm hover:bg-[#3d3731] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B39A68]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#B39A68]" strokeWidth={1.5} />
                      <span>{t.collections.bookCategoryBtn}</span>
                    </a>

                    {onBookCategory && (
                      <button
                        type="button"
                        onClick={() => onBookCategory(category.id)}
                        className="text-xs sm:text-sm text-[#A69380] hover:text-[#292521] transition-colors cursor-pointer py-1 whitespace-nowrap"
                      >
                        {t.packages.bookInquiryBtn}
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
