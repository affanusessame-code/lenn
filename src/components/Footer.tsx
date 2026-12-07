import { Link } from 'react-router-dom';
import { PHOTOGRAPHY_CATEGORIES } from '../config/categories';
import { STUDIO_INFO } from '../config/studio';
import { useLanguage } from '../context/LanguageContext';
import { buildGeneralWhatsAppUrl } from '../utils/booking';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Wordmark } from './Wordmark';

export function Footer() {
  const { t, lang } = useLanguage();
  const currentYear = new Date().getFullYear();
  const waUrl = buildGeneralWhatsAppUrl(lang);

  return (
    <footer className="bg-[#292521] text-[#F8F5EF] pt-16 sm:pt-24 pb-24 sm:pb-12 px-6 sm:px-10 lg:px-16 border-t border-[#B39A68]/30">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#DFD1BE]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Wordmark tone="light" showArabicSub />
            <p className="text-sm text-[#DFD1BE]/80 leading-relaxed max-w-sm">
              {t.footer.statement}
            </p>
            <p className="editorial-kicker text-[#B39A68]">
              {lang === 'ar'
                ? `${STUDIO_INFO.locationAr} · منذ ٢٠١٨`
                : `${STUDIO_INFO.locationEn} · Est. ${STUDIO_INFO.established}`}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="editorial-kicker text-[#B39A68] mb-5">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-3 text-sm text-[#DFD1BE]/85">
              <li>
                <Link to="/" className="hover:text-[#F8F5EF] transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F8F5EF] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/photography" className="hover:text-[#F8F5EF] transition-colors">
                  {t.nav.photography}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#F8F5EF] transition-colors">
                  {t.nav.portfolio}
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-[#F8F5EF] transition-colors">
                  {t.nav.packages}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F8F5EF] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Photography Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="editorial-kicker text-[#B39A68] mb-5">
              {t.footer.collectionsTitle}
            </h3>
            <ul className="space-y-3 text-sm text-[#DFD1BE]/85">
              {PHOTOGRAPHY_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/photography/${category.id}`}
                    className="hover:text-[#F8F5EF] transition-colors"
                  >
                    {lang === 'ar' ? category.titleAr : category.titleEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact, Socials & Language */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="editorial-kicker text-[#B39A68] mb-4">
                {t.footer.connectTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#DFD1BE]/85">
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block hover:text-[#F8F5EF] transition-colors tabular-nums"
                  >
                    WhatsApp: {STUDIO_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block hover:text-[#F8F5EF] transition-colors"
                  >
                    Instagram · @lens_soma_studio
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.weddingInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block hover:text-[#F8F5EF] transition-colors"
                  >
                    Wedding · @lens_soma_wedding
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block hover:text-[#F8F5EF] transition-colors"
                  >
                    TikTok · @lens.somah.production
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.snapchatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block hover:text-[#F8F5EF] transition-colors"
                  >
                    Snapchat · {STUDIO_INFO.snapchatUsername}
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <LanguageSwitcher tone="light" />
            </div>
          </div>
        </div>

        {/* Privacy Notice & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A69380] sm:pe-16">
          <p className="max-w-xl leading-relaxed">
            <span className="text-[#DFD1BE] me-1">{t.footer.privacyTitle}:</span>
            {t.footer.privacyText}
          </p>
          <p className="whitespace-nowrap tabular-nums">
            © {currentYear} {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
