import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { STUDIO_MEDIA } from '../config/media';
import { useLanguage } from '../context/LanguageContext';
import { EditorialImage } from './EditorialImage';

export function BrandIntro() {
  const { t, lang, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="studio-intro"
      className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Full-Bleed Fine Art Portrait Plate */}
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
          whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="aspect-[3/4] w-full overflow-hidden">
            <EditorialImage
              asset={STUDIO_MEDIA.familyWarmth}
              className="w-full h-full"
              imgClassName="transition-transform duration-1000 hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
          <div className="mt-4 pt-3 border-t border-[#DFD1BE] flex items-center justify-between text-xs text-[#A69380]">
            <span>{t.intro.estLabel}</span>
            <span dir="ltr" className="tracking-[0.22em] uppercase text-[#B39A68]">
              EST. 2018
            </span>
          </div>
        </motion.div>

        {/* Asymmetrical Editorial Prose Spread */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:col-start-7"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-10 bg-[#B39A68]" aria-hidden="true" />
            <p className="editorial-kicker">{t.intro.kicker}</p>
          </div>

          <h2
            className={`font-editorial text-[#292521] font-normal mb-8 ${
              lang === 'ar'
                ? 'text-3xl sm:text-5xl leading-[1.3]'
                : 'text-4xl sm:text-5xl lg:text-[54px] leading-[1.12]'
            }`}
          >
            {t.intro.headline}
          </h2>

          <div className="space-y-6 text-base sm:text-[17px] text-[#292521]/85 leading-[1.9] max-w-xl">
            <p>{t.intro.body1}</p>
            <p>{t.intro.body2}</p>
          </div>

          <div className="mt-12 pt-8 border-t border-[#DFD1BE] flex flex-wrap items-center justify-between gap-6">
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 text-sm font-medium text-[#292521] hover:text-[#B39A68] transition-colors"
            >
              <span className="border-b border-[#B39A68] pb-1">{t.intro.aboutLink}</span>
              <ArrowIcon
                className={`w-4 h-4 text-[#B39A68] transition-transform ${
                  isRtl ? 'group-hover:-translate-x-1.5' : 'group-hover:translate-x-1.5'
                }`}
                strokeWidth={1.5}
              />
            </Link>

            <span
              dir="ltr"
              className="font-[Cormorant_Garamond,serif] italic text-xl text-[#A69380]"
            >
              Est. 2018 · Abha
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
