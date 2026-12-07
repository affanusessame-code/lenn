import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { PHOTOGRAPHY_CATEGORIES, type CategorySlug } from '../config/categories';
import { PORTFOLIO_ITEMS } from '../config/gallery';
import { useLanguage } from '../context/LanguageContext';
import { buildCategoryWhatsAppUrl } from '../utils/booking';
import { EditorialImage } from '../components/EditorialImage';
import { ImageLightbox } from '../components/ImageLightbox';
import { PhotographyCollections } from '../components/PhotographyCollections';

interface PhotographyPageProps {
  onOpenBooking: (category?: CategorySlug | '') => void;
}

export function PhotographyPage({ onOpenBooking }: PhotographyPageProps) {
  const { slug } = useParams<{ slug?: string }>();
  const { t, lang, isRtl } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const selectedCategory = slug
    ? PHOTOGRAPHY_CATEGORIES.find((c) => c.id === slug)
    : undefined;

  if (!selectedCategory) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="pt-20 sm:pt-24"
      >
        <PhotographyCollections onBookCategory={(cat) => onOpenBooking(cat)} />
      </motion.div>
    );
  }

  const categoryTitle = lang === 'ar' ? selectedCategory.titleAr : selectedCategory.titleEn;
  const categoryAltTitle = lang === 'ar' ? selectedCategory.titleEn : selectedCategory.titleAr;
  const categoryDesc =
    lang === 'ar' ? selectedCategory.descriptionAr : selectedCategory.descriptionEn;
  const categoryNote =
    lang === 'ar' ? selectedCategory.editorialNoteAr : selectedCategory.editorialNoteEn;
  const categoryItems = PORTFOLIO_ITEMS.filter(
    (item) => item.category === selectedCategory.id
  );
  const waUrl = buildCategoryWhatsAppUrl(selectedCategory.id, lang);
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-28 sm:pt-36 pb-20 sm:pb-28 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto"
    >
      <Link
        to="/photography"
        className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#A69380] hover:text-[#292521] transition-colors mb-10"
      >
        <BackArrow className="w-4 h-4" strokeWidth={1.5} />
        <span>{t.categoryPage.backToCollections}</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-16 border-b border-[#DFD1BE]">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-4">
            <span dir="ltr" className="font-[Cormorant_Garamond,serif] text-2xl text-[#B39A68]">
              {selectedCategory.number}
            </span>
            <span className="h-px w-10 bg-[#DFD1BE]" aria-hidden="true" />
            <span className="text-xs text-[#A69380] tracking-wider">{categoryAltTitle}</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#292521] font-normal leading-[1.18]">
            {categoryTitle}
          </h1>

          <p className="text-lg text-[#292521]/85 leading-relaxed">{categoryDesc}</p>
          <p className="text-sm sm:text-base text-[#A69380] leading-relaxed">{categoryNote}</p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#292521] text-[#F8F5EF] text-sm hover:bg-[#3d3731] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
              <span>{t.categoryPage.inquireWhatsapp}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking(selectedCategory.id)}
              className="px-6 py-3.5 border border-[#DFD1BE] bg-[#FFFFFF] text-[#292521] text-sm hover:border-[#B39A68] transition-colors cursor-pointer"
            >
              {t.categoryPage.bookModalCta}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <EditorialImage
              asset={selectedCategory.media}
              priority
              className="w-full h-full"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
        </div>
      </div>

      {/* Dedicated Category Portfolio */}
      <div className="pt-16">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-10">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#292521]">
            {t.categoryPage.galleryHeading}
          </h2>
          <p className="text-xs text-[#A69380]">{t.collections.previewBadge}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B39A68]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <EditorialImage
                  asset={item.media}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-1000 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 pt-2.5 border-t border-[#DFD1BE]/70 font-editorial text-lg text-[#292521]">
                {lang === 'ar' ? item.titleAr : item.titleEn}
              </p>
            </button>
          ))}
        </div>
      </div>

      <ImageLightbox
        items={categoryItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </motion.div>
  );
}
