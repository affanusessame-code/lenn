import { ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../config/studio';
import { useLanguage } from '../context/LanguageContext';
import { buildGeneralWhatsAppUrl } from '../utils/booking';

interface ContactSectionProps {
  onOpenBooking: () => void;
}

export function ContactSection({ onOpenBooking }: ContactSectionProps) {
  const { t, lang } = useLanguage();
  const waUrl = buildGeneralWhatsAppUrl(lang);

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#DFD1BE]/80 bg-[#FFFFFF]/45"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-4 mb-5">
            <span className="h-px w-10 bg-[#B39A68]" aria-hidden="true" />
            <p className="editorial-kicker">{t.contact.kicker}</p>
          </div>

          <h2
            className={`font-editorial text-[#292521] font-normal mb-6 ${
              lang === 'ar'
                ? 'text-3xl sm:text-5xl leading-[1.3]'
                : 'text-4xl sm:text-5xl lg:text-[54px] leading-[1.15]'
            }`}
          >
            {t.contact.headline}
          </h2>

          <p className="text-sm sm:text-base text-[#292521]/75 leading-[1.85] max-w-lg mb-10">
            {t.contact.locationNote}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-8 py-4 bg-[#292521] text-[#F8F5EF] text-sm hover:bg-[#3d3731] transition-colors cursor-pointer"
            >
              {t.contact.bookingBtn}
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#292521]/30 text-[#292521] text-sm hover:border-[#B39A68] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
              <span>{t.contact.whatsappBtn}</span>
            </a>
          </div>
        </div>

        {/* Architectural Contact Dossier */}
        <div className="lg:col-span-5 lg:col-start-8 divide-y divide-[#DFD1BE] border-t border-b border-[#DFD1BE]">
          <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-[#A69380] mb-1.5">
                {lang === 'ar' ? 'الاستوديو' : 'Studio'}
              </p>
              <p className="font-editorial text-2xl text-[#292521]">
                {lang === 'ar' ? STUDIO_INFO.brandAr : STUDIO_INFO.brandEn}
              </p>
              <p className="text-xs text-[#A69380] mt-1">
                {lang === 'ar' ? STUDIO_INFO.brandEn : STUDIO_INFO.brandAr}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#A69380] mb-1.5">
                {lang === 'ar' ? 'المدينة' : 'Location'}
              </p>
              <p className="inline-flex items-center gap-2 text-base text-[#292521]">
                <MapPin className="w-4 h-4 text-[#B39A68] shrink-0" strokeWidth={1.5} />
                <span>{t.contact.cityLabel}</span>
              </p>
            </div>
          </div>

          <div className="py-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#A69380] mb-1">{t.contact.whatsappLabel}</p>
              <p dir="ltr" className="font-editorial text-2xl sm:text-3xl text-[#292521] tabular-nums">
                {STUDIO_INFO.phoneDisplay}
              </p>
            </div>

            <a
              href={STUDIO_INFO.telUrl}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#292521] border-b border-[#B39A68] pb-0.5 hover:text-[#B39A68] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#B39A68]" strokeWidth={1.5} />
              <span>{t.contact.callBtn}</span>
            </a>
          </div>

          <div className="py-6 flex flex-wrap items-center gap-8">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#292521] hover:text-[#B39A68] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
              <span>{t.contact.instagramBtn}</span>
            </a>

            <a
              href={STUDIO_INFO.linktrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#292521] hover:text-[#B39A68] transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
              <span>{t.contact.allLinksBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
