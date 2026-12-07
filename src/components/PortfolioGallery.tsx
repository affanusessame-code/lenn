import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { type CategorySlug } from '../config/categories';
import { PORTFOLIO_ITEMS } from '../config/gallery';
import { useLanguage } from '../context/LanguageContext';
import { EditorialImage } from './EditorialImage';
import { ImageLightbox } from './ImageLightbox';

type FilterKey = 'all' | CategorySlug;

interface PortfolioGalleryProps {
  compact?: boolean;
  initialFilter?: FilterKey;
}

const EDITORIAL_GRID_SLOTS = [
  { col: 'md:col-span-7', aspect: 'aspect-[16/10]' },
  { col: 'md:col-span-5 md:mt-16', aspect: 'aspect-[3/4]' },
  { col: 'md:col-span-4', aspect: 'aspect-[3/4]' },
  { col: 'md:col-span-8 md:-mt-6', aspect: 'aspect-[16/10]' },
  { col: 'md:col-span-6', aspect: 'aspect-[4/3]' },
  { col: 'md:col-span-6 md:mt-10', aspect: 'aspect-[4/3]' },
];

export function PortfolioGallery({
  compact = false,
  initialFilter = 'all',
}: PortfolioGalleryProps) {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>(initialFilter);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterKeys: FilterKey[] = [
    'all',
    'newborn',
    'children',
    'family',
    'beauty',
    'food',
    'brands',
  ];

  const filteredItems = useMemo(() => {
    if (filter === 'all') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section
      id="portfolio"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#DFD1BE]/80 bg-[#FFFFFF]/40"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-18">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-[#B39A68]" aria-hidden="true" />
              <p className="editorial-kicker">{t.portfolio.kicker}</p>
            </div>
            <h2
              className={`font-editorial text-[#292521] font-normal mb-4 ${
                lang === 'ar'
                  ? 'text-3xl sm:text-5xl leading-[1.3]'
                  : 'text-4xl sm:text-5xl lg:text-[54px] leading-[1.12]'
              }`}
            >
              {t.portfolio.headline}
            </h2>
            <p className="text-base text-[#292521]/75 leading-[1.85] mb-3">
              {t.portfolio.subtitle}
            </p>
            <p className="text-xs text-[#A69380] leading-relaxed">{t.portfolio.demoNote}</p>
          </div>

          {compact && (
            <Link
              to="/portfolio"
              className="text-sm font-medium text-[#292521] border-b border-[#B39A68] pb-1 hover:text-[#B39A68] transition-colors self-start lg:self-end whitespace-nowrap"
            >
              {t.portfolio.viewAllLink}
            </Link>
          )}
        </div>

        {/* Minimalist Hairline Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.portfolio.headline}
          className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-2 mb-12 sm:mb-16 border-b border-[#DFD1BE]/80"
        >
          {filterKeys.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(key);
                  setLightboxIndex(null);
                }}
                className={`relative pb-3.5 text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#B39A68] ${
                  active
                    ? 'text-[#292521] font-medium'
                    : 'text-[#A69380] hover:text-[#292521]'
                }`}
              >
                {t.portfolio.filters[key]}
                {active && (
                  <motion.span
                    layoutId="portfolio-tab-underline"
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B39A68]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Exhibition Grid */}
        <div
          className={`grid grid-cols-1 gap-8 sm:gap-10 lg:gap-12 ${
            filter === 'all' ? 'md:grid-cols-12 items-start' : 'md:grid-cols-2 max-w-5xl'
          }`}
        >
          {filteredItems.map((item, idx) => {
            const slot =
              filter === 'all'
                ? EDITORIAL_GRID_SLOTS[idx % EDITORIAL_GRID_SLOTS.length]
                : {
                    col: '',
                    aspect:
                      item.orientation === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]',
                  };

            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`group ${slot.col}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${lang === 'ar' ? item.titleAr : item.titleEn} — ${
                    t.portfolio.filters[item.category]
                  }`}
                  className="block w-full text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B39A68]"
                >
                  <div className="relative overflow-hidden">
                    <div className={`w-full overflow-hidden ${slot.aspect}`}>
                      <EditorialImage
                        asset={item.media}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
                        sizes="(max-width: 768px) 100vw, 55vw"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-4 end-4 w-9 h-9 bg-[#F8F5EF]/90 text-[#292521] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                  </div>
                  <figcaption className="mt-3.5 pt-2.5 border-t border-[#DFD1BE]/70 flex items-baseline justify-between gap-4">
                    <span className="font-editorial text-lg sm:text-xl text-[#292521]">
                      {lang === 'ar' ? item.titleAr : item.titleEn}
                    </span>
                    <span className="text-xs text-[#A69380] whitespace-nowrap">
                      {t.portfolio.filters[item.category]}
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      <ImageLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
      />
    </section>
  );
}
