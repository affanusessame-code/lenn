import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { STUDIO_MEDIA } from '../config/media';
import { useLanguage } from '../context/LanguageContext';
import { buildExperienceWhatsAppUrl } from '../utils/booking';
import { EditorialImage } from './EditorialImage';

interface PersonalCommercialSplitProps {
  onOpenBooking?: (defaultGroup: 'personal' | 'commercial') => void;
}

export function PersonalCommercialSplit({ onOpenBooking }: PersonalCommercialSplitProps) {
  const { t, lang } = useLanguage();

  return (
    <section className="w-full border-t border-[#DFD1BE]/80">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Personal & Family Warm Experience */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75 }}
          className="bg-[#DFD1BE]/30 px-6 sm:px-12 lg:px-16 py-20 sm:py-28 flex flex-col justify-between gap-12"
        >
          <div className="max-w-lg">
            <p className="editorial-kicker mb-4">{t.experiences.personal.eyebrow}</p>
            <h2
              className={`font-editorial text-[#292521] font-normal mb-5 ${
                lang === 'ar'
                  ? 'text-3xl sm:text-4xl lg:text-5xl leading-[1.3]'
                  : 'text-3xl sm:text-4xl lg:text-5xl leading-[1.15]'
              }`}
            >
              {t.experiences.personal.title}
            </h2>
            <p className="text-base text-[#292521]/80 leading-[1.85] mb-5">
              {t.experiences.personal.description}
            </p>
            <p className="text-xs text-[#A69380] pt-4 border-t border-[#292521]/15">
              {t.experiences.personal.categoriesList}
            </p>
          </div>

          <div className="space-y-8">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <EditorialImage
                asset={STUDIO_MEDIA.heroNewborn}
                className="w-full h-full"
                imgClassName="transition-transform duration-1000 hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={buildExperienceWhatsAppUrl('personal', lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#292521] text-[#F8F5EF] text-sm hover:bg-[#3d3731] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#DFD1BE]" strokeWidth={1.5} />
                <span>{t.experiences.personal.cta}</span>
              </a>

              {onOpenBooking && (
                <button
                  type="button"
                  onClick={() => onOpenBooking('personal')}
                  className="text-sm font-medium text-[#292521] border-b border-[#B39A68] pb-0.5 hover:text-[#B39A68] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.nav.bookSession}
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Commercial Luxury Editorial Experience */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="bg-[#292521] text-[#F8F5EF] px-6 sm:px-12 lg:px-16 py-20 sm:py-28 flex flex-col justify-between gap-12"
        >
          <div className="max-w-lg">
            <p className="text-xs tracking-[0.22em] text-[#B39A68] uppercase mb-4">
              {t.experiences.commercial.eyebrow}
            </p>
            <h2
              className={`font-editorial text-[#F8F5EF] font-normal mb-5 ${
                lang === 'ar'
                  ? 'text-3xl sm:text-4xl lg:text-5xl leading-[1.3]'
                  : 'text-3xl sm:text-4xl lg:text-5xl leading-[1.15]'
              }`}
            >
              {t.experiences.commercial.title}
            </h2>
            <p className="text-base text-[#DFD1BE]/85 leading-[1.85] mb-5">
              {t.experiences.commercial.description}
            </p>
            <p className="text-xs text-[#A69380] pt-4 border-t border-[#DFD1BE]/15">
              {t.experiences.commercial.categoriesList}
            </p>
          </div>

          <div className="space-y-8">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <EditorialImage
                asset={STUDIO_MEDIA.brandProduct}
                className="w-full h-full"
                imgClassName="transition-transform duration-1000 hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={buildExperienceWhatsAppUrl('commercial', lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F8F5EF] text-[#292521] text-sm font-medium hover:bg-[#DFD1BE] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
                <span>{t.experiences.commercial.cta}</span>
              </a>

              {onOpenBooking && (
                <button
                  type="button"
                  onClick={() => onOpenBooking('commercial')}
                  className="text-sm text-[#DFD1BE] border-b border-[#B39A68] pb-0.5 hover:text-[#F8F5EF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.nav.bookSession}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
