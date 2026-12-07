import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { STUDIO_MEDIA } from '../config/media';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenBooking: () => void;
}

const HERO_SLIDES = [
  STUDIO_MEDIA.heroNewborn,
  STUDIO_MEDIA.familyWarmth,
  STUDIO_MEDIA.childrenWonder,
];

export function Hero({ onOpenBooking }: HeroProps) {
  const { t, lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-label={t.hero.slideLabel}
      className="relative w-full min-h-[94svh] lg:min-h-screen flex items-end overflow-hidden bg-[#292521]"
    >
      {/* Slow photographic crossfade with subtle Ken Burns poise */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          {HERO_SLIDES.map((slide, index) =>
            index === activeIndex ? (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 will-change-transform"
              >
                <img
                  src={slide.src}
                  alt={lang === 'ar' ? slide.altAr : slide.altEn}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: slide.objectPosition ?? 'center center' }}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ) : null
          )}
        </AnimatePresence>

        {/* Layered luxury contrast scrims preserving subject warmth */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#292521]/90 via-[#292521]/40 to-[#292521]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#292521]/35 via-transparent to-transparent"
        />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-36 pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3.5 mb-5 sm:mb-6"
          >
            <span className="h-px w-8 bg-[#B39A68]" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] tracking-[0.2em] text-[#DFD1BE]">
              {t.hero.label}
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`font-editorial text-[#F8F5EF] font-normal tracking-tight mb-6 drop-shadow-[0_2px_14px_rgba(41,37,33,0.45)] ${
              lang === 'ar'
                ? 'text-4xl sm:text-6xl lg:text-[68px] leading-[1.24]'
                : 'text-5xl sm:text-6xl lg:text-[78px] leading-[1.06]'
            }`}
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#F8F5EF]/95 leading-[1.8] max-w-xl mb-9 sm:mb-11 drop-shadow-[0_1px_10px_rgba(41,37,33,0.45)]"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-8 py-4 bg-[#F8F5EF] text-[#292521] text-sm font-medium hover:bg-[#DFD1BE] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B39A68]"
            >
              {t.hero.primaryCta}
            </button>

            <Link
              to="/portfolio"
              className="px-8 py-4 border border-[#F8F5EF]/75 text-[#F8F5EF] text-sm hover:bg-[#F8F5EF]/15 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B39A68]"
            >
              {t.hero.secondaryCta}
            </Link>
          </motion.div>
        </div>

        {/* Minimal exhibition footer bar */}
        <div className="mt-14 sm:mt-16 flex items-center justify-between border-t border-[#F8F5EF]/20 pt-5 md:pe-16">
          <a
            href="#studio-intro"
            className="inline-flex items-center gap-3 text-xs tracking-[0.18em] text-[#DFD1BE] hover:text-[#F8F5EF] transition-colors"
          >
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              <ArrowDown className="w-4 h-4 text-[#B39A68]" strokeWidth={1.25} />
            </motion.span>
            <span>{t.hero.scrollHint}</span>
          </a>

          <div className="flex items-center gap-4" aria-hidden="true">
            <span dir="ltr" className="font-[Cormorant_Garamond,serif] text-xs tracking-[0.2em] text-[#DFD1BE]/80 tabular-nums">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-px transition-all duration-500 cursor-pointer ${
                    idx === activeIndex ? 'w-8 bg-[#B39A68]' : 'w-4 bg-[#F8F5EF]/35'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
