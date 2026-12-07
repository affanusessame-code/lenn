import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { type GalleryItem } from '../config/gallery';
import { useLanguage } from '../context/LanguageContext';

interface ImageLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: ImageLightboxProps) {
  const { t, lang, isRtl } = useLanguage();
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  const goPrev = () => {
    if (!isOpen || activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (!isOpen || activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;

    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (isRtl) goPrev();
        else goNext();
      } else if (e.key === 'ArrowLeft') {
        if (isRtl) goNext();
        else goPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? currentItem.titleAr : currentItem.titleEn}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0]?.clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 45) {
              if (delta > 0) {
                if (isRtl) goNext();
                else goPrev();
              } else {
                if (isRtl) goPrev();
                else goNext();
              }
            }
          }}
          className="fixed inset-0 z-50 bg-[#292521]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-[#F8F5EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs sm:text-sm text-[#DFD1BE] tabular-nums">
              <span>{activeIndex + 1}</span>
              <span className="mx-2">{t.portfolio.lightbox.counterOf}</span>
              <span>{items.length}</span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t.portfolio.lightbox.close}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#DFD1BE]/30 text-[#F8F5EF] hover:border-[#B39A68] hover:text-[#B39A68] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B39A68]"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.portfolio.lightbox.previous}
                className="hidden sm:flex min-w-[48px] min-h-[48px] items-center justify-center border border-[#DFD1BE]/25 text-[#F8F5EF] hover:border-[#B39A68] hover:text-[#B39A68] transition-colors cursor-pointer shrink-0 mx-3 focus-visible:outline-2 focus-visible:outline-[#B39A68]"
              >
                {isRtl ? (
                  <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                ) : (
                  <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                )}
              </button>
            )}

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[72vh] max-w-4xl w-full flex items-center justify-center"
            >
              <img
                src={currentItem.media.src}
                alt={lang === 'ar' ? currentItem.media.altAr : currentItem.media.altEn}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto max-w-full object-contain border border-[#DFD1BE]/20"
              />
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label={t.portfolio.lightbox.next}
                className="hidden sm:flex min-w-[48px] min-h-[48px] items-center justify-center border border-[#DFD1BE]/25 text-[#F8F5EF] hover:border-[#B39A68] hover:text-[#B39A68] transition-colors cursor-pointer shrink-0 mx-3 focus-visible:outline-2 focus-visible:outline-[#B39A68]"
              >
                {isRtl ? (
                  <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                ) : (
                  <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                )}
              </button>
            )}
          </div>

          {/* Caption & Mobile Nav */}
          <div
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#DFD1BE]/20 pt-4 text-[#F8F5EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl text-[#F8F5EF]">
                {lang === 'ar' ? currentItem.titleAr : currentItem.titleEn}
              </h3>
              <p className="text-xs sm:text-sm text-[#DFD1BE]/80 mt-1">
                {lang === 'ar' ? currentItem.captionAr : currentItem.captionEn}
              </p>
            </div>

            {items.length > 1 && (
              <div className="flex sm:hidden items-center gap-3 self-end">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t.portfolio.lightbox.previous}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#DFD1BE]/30 text-[#F8F5EF] cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                  ) : (
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t.portfolio.lightbox.next}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#DFD1BE]/30 text-[#F8F5EF] cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                  ) : (
                    <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                  )}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
