import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { PHOTOGRAPHY_CATEGORIES, type CategorySlug } from '../config/categories';
import { STUDIO_PACKAGES } from '../config/packages';
import { STUDIO_INFO } from '../config/studio';
import { useLanguage } from '../context/LanguageContext';
import { buildCategoryWhatsAppUrl } from '../utils/booking';
import { EditorialImage } from './EditorialImage';

interface PackagesShowcaseProps {
  onBookCategory: (category: CategorySlug) => void;
}

export function PackagesShowcase({ onBookCategory }: PackagesShowcaseProps) {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategorySlug>(
    STUDIO_PACKAGES[0]?.category ?? 'newborn'
  );

  const activePkg =
    STUDIO_PACKAGES.find((p) => p.category === activeCategory) ?? STUDIO_PACKAGES[0];
  const activeMeta = PHOTOGRAPHY_CATEGORIES.find((c) => c.id === activePkg.category);

  return (
    <section
      id="packages"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#DFD1BE]/80 bg-[#FFFFFF]/55"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Atelier Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-[#B39A68]" aria-hidden="true" />
              <p className="editorial-kicker">{t.packages.kicker}</p>
            </div>
            <h2
              className={`font-editorial text-[#292521] font-normal mb-4 ${
                lang === 'ar'
                  ? 'text-3xl sm:text-5xl leading-[1.3]'
                  : 'text-4xl sm:text-5xl lg:text-[54px] leading-[1.12]'
              }`}
            >
              {t.packages.headline}
            </h2>
            <p className="text-base text-[#292521]/80 leading-[1.85] mb-2">
              {t.packages.subtitle}
            </p>
            <p className="text-xs text-[#A69380]">{t.packages.transparencyNote}</p>
          </div>

          <a
            href={STUDIO_INFO.whatsappCatalogueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#292521] text-[#F8F5EF] text-sm hover:bg-[#3d3731] transition-colors self-start lg:self-end whitespace-nowrap shrink-0"
          >
            <span>{t.packages.viewCatalogueBtn}</span>
            <ExternalLink className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
          </a>
        </div>

        {/* Interactive Atelier Catalogue Ledger + Sticky Preview Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Hairline Ledger */}
          <div className="lg:col-span-7 divide-y divide-[#DFD1BE] border-t border-b border-[#DFD1BE]">
            {STUDIO_PACKAGES.map((pkg, index) => {
              const isSelected = pkg.category === activeCategory;
              const name = lang === 'ar' ? pkg.nameAr : pkg.nameEn;
              const secondaryName = lang === 'ar' ? pkg.nameEn : pkg.nameAr;
              const availability =
                lang === 'ar' ? pkg.availabilityNoteAr : pkg.availabilityNoteEn;
              const waUrl = buildCategoryWhatsAppUrl(pkg.category, lang);
              const numLabel = `0${index + 1}`;

              return (
                <article
                  key={pkg.id}
                  onMouseEnter={() => setActiveCategory(pkg.category)}
                  onFocus={() => setActiveCategory(pkg.category)}
                  className={`py-7 sm:py-8 px-4 sm:px-6 transition-colors duration-300 ${
                    isSelected ? 'bg-[#F8F5EF]' : 'bg-transparent hover:bg-[#F8F5EF]/45'
                  }`}
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    {/* Mobile Compact Preview */}
                    <div className="lg:hidden w-20 h-24 shrink-0 overflow-hidden bg-[#DFD1BE]/30">
                      <EditorialImage
                        asset={pkg.media}
                        className="w-full h-full"
                        sizes="80px"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                        <div className="flex items-baseline gap-3 sm:gap-4">
                          <span
                            dir="ltr"
                            className={`font-[Cormorant_Garamond,serif] text-xl sm:text-2xl tabular-nums transition-colors ${
                              isSelected ? 'text-[#B39A68]' : 'text-[#A69380]'
                            }`}
                          >
                            {numLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveCategory(pkg.category)}
                            className="text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B39A68]"
                          >
                            <h3 className="font-editorial text-2xl sm:text-3xl text-[#292521]">
                              {name}
                            </h3>
                          </button>
                        </div>

                        {pkg.isPricingPublished && pkg.priceSar ? (
                          <span className="text-sm font-medium text-[#292521] tabular-nums whitespace-nowrap">
                            {pkg.priceSar} {t.packages.sarSuffix}
                          </span>
                        ) : (
                          <span className="text-xs sm:text-sm text-[#B39A68] whitespace-nowrap">
                            {t.packages.inquirePrice}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A69380] mb-4">
                        <span dir={lang === 'ar' ? 'ltr' : 'rtl'}>{secondaryName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{availability}</span>
                      </div>

                      {pkg.isPricingPublished && (
                        <dl className="flex flex-wrap gap-x-8 gap-y-2 text-xs sm:text-sm text-[#292521]/80 mb-4">
                          {pkg.sessionDurationEn && (
                            <div className="flex gap-2">
                              <dt className="text-[#A69380]">{t.packages.durationLabel}:</dt>
                              <dd>
                                {lang === 'ar'
                                  ? pkg.sessionDurationAr
                                  : pkg.sessionDurationEn}
                              </dd>
                            </div>
                          )}
                          {pkg.editedCount && (
                            <div className="flex gap-2">
                              <dt className="text-[#A69380]">{t.packages.editedLabel}:</dt>
                              <dd className="tabular-nums">{pkg.editedCount}</dd>
                            </div>
                          )}
                        </dl>
                      )}

                      <div className="flex flex-wrap items-center gap-5 pt-1">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#292521] border-b border-[#B39A68] pb-0.5 hover:text-[#B39A68] transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#B39A68]" strokeWidth={1.5} />
                          <span>{t.packages.inquireCategoryBtn}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => onBookCategory(pkg.category)}
                          className="text-xs sm:text-sm text-[#A69380] hover:text-[#292521] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {t.packages.bookInquiryBtn}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Atelier Preview Plate (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePkg.id}
                initial={{ opacity: 0.4, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <div className="aspect-[4/4.5] w-full overflow-hidden">
                  <EditorialImage
                    asset={activePkg.media}
                    className="w-full h-full"
                    sizes="40vw"
                  />
                </div>
                <div className="pt-3 border-t border-[#DFD1BE] flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-editorial text-2xl text-[#292521]">
                      {lang === 'ar' ? activePkg.nameAr : activePkg.nameEn}
                    </p>
                    {activeMeta && (
                      <p className="text-xs text-[#A69380] mt-1 leading-relaxed max-w-sm">
                        {lang === 'ar'
                          ? activeMeta.editorialNoteAr
                          : activeMeta.editorialNoteEn}
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-[#B39A68] whitespace-nowrap">
                    {activePkg.isPricingPublished && activePkg.priceSar
                      ? `${activePkg.priceSar} ${t.packages.sarSuffix}`
                      : t.packages.inquirePrice}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
