import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function ExperienceJourney() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto border-t border-[#DFD1BE]/80">
      <div className="max-w-2xl mb-12 sm:mb-16">
        <div className="flex items-center gap-4 mb-5">
          <span className="h-px w-10 bg-[#B39A68]" aria-hidden="true" />
          <p className="editorial-kicker">{t.journey.kicker}</p>
        </div>
        <h2
          className={`font-editorial text-[#292521] font-normal ${
            lang === 'ar'
              ? 'text-3xl sm:text-5xl leading-[1.3]'
              : 'text-4xl sm:text-5xl leading-[1.15]'
          }`}
        >
          {t.journey.headline}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-10 pt-2">
        {t.journey.steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`flex flex-col ${index % 2 === 1 ? 'lg:mt-8' : ''}`}
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="font-editorial text-3xl sm:text-4xl text-[#B39A68] tabular-nums">
                {step.number}
              </span>
              <span className="h-px flex-1 bg-[#DFD1BE]" aria-hidden="true" />
            </div>
            <h3 className="font-editorial text-2xl text-[#292521] mb-3">{step.title}</h3>
            <p className="text-sm sm:text-[15px] text-[#292521]/75 leading-[1.85]">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
