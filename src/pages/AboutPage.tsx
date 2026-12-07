import { motion } from 'motion/react';
import { STUDIO_MEDIA } from '../config/media';
import { useLanguage } from '../context/LanguageContext';
import { EditorialImage } from '../components/EditorialImage';
import { ExperienceJourney } from '../components/ExperienceJourney';
import { ContactSection } from '../components/ContactSection';

interface AboutPageProps {
  onOpenBooking: () => void;
}

export function AboutPage({ onOpenBooking }: AboutPageProps) {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-28 sm:pt-36"
    >
      <section className="px-6 sm:px-10 lg:px-16 pb-20 sm:pb-28 max-w-[1440px] mx-auto">
        <div className="max-w-3xl mb-16 sm:mb-24">
          <div className="flex items-center gap-4 mb-5">
            <span className="h-px w-10 bg-[#B39A68]" aria-hidden="true" />
            <p className="editorial-kicker">{t.aboutPage.kicker}</p>
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[#292521] font-normal leading-[1.22] mb-6">
            {t.aboutPage.headline}
          </h1>
          <p className="text-lg text-[#292521]/80 leading-[1.85]">{t.aboutPage.lead}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] w-full overflow-hidden">
              <EditorialImage
                asset={STUDIO_MEDIA.familyWarmth}
                priority
                className="w-full h-full"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-6">
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#292521]">
              {t.aboutPage.storyTitle}
            </h2>
            <p className="text-base sm:text-[17px] text-[#292521]/85 leading-[1.85]">
              {t.aboutPage.storyP1}
            </p>
            <p className="text-base sm:text-[17px] text-[#292521]/85 leading-[1.85]">
              {t.aboutPage.storyP2}
            </p>

            <div className="pt-8 border-t border-[#DFD1BE]">
              <h3 className="text-xs tracking-[0.2em] uppercase text-[#A69380] mb-6">
                {t.aboutPage.pillarsTitle}
              </h3>
              <div className="space-y-6">
                {t.aboutPage.pillars.map((pillar) => (
                  <div key={pillar.title} className="border-b border-[#DFD1BE]/60 pb-5">
                    <h4 className="font-editorial text-xl text-[#292521] mb-1.5">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-[#292521]/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExperienceJourney />
      <ContactSection onOpenBooking={onOpenBooking} />
    </motion.div>
  );
}
