import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Wordmark } from './Wordmark';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  onOpenBooking: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const { t, isRtl } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHeroPage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const useSolidIvory = scrolled || !isHeroPage || mobileOpen;
  const tone = useSolidIvory ? 'dark' : 'light';

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/photography', label: t.nav.photography },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/packages', label: t.nav.packages },
    { to: '/contact', label: t.nav.contact },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          useSolidIvory
            ? 'bg-[#F8F5EF]/95 backdrop-blur-sm border-b border-[#DFD1BE]/80 text-[#292521]'
            : 'bg-transparent text-[#F8F5EF]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-18 sm:h-20 flex items-center justify-between gap-6">
          <Link
            to="/"
            className="focus-visible:outline-2 focus-visible:outline-[#B39A68] py-1"
            aria-label="Lens Soma Studio"
          >
            <Wordmark tone={tone} />
          </Link>

          <nav
            aria-label={isRtl ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {navItems.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative text-sm transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-[#B39A68] ${
                    useSolidIvory
                      ? active
                        ? 'text-[#292521] font-medium'
                        : 'text-[#292521]/75 hover:text-[#292521]'
                      : active
                        ? 'text-[#FFFFFF] font-medium'
                        : 'text-[#F8F5EF]/85 hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#B39A68]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-6 shrink-0">
            <LanguageSwitcher tone={tone} />
            <button
              type="button"
              onClick={onOpenBooking}
              className={`px-5 py-2.5 text-xs sm:text-sm tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B39A68] ${
                useSolidIvory
                  ? 'bg-[#292521] text-[#F8F5EF] hover:bg-[#3d3731]'
                  : 'border border-[#F8F5EF]/70 text-[#F8F5EF] hover:bg-[#F8F5EF] hover:text-[#292521]'
              }`}
            >
              {t.nav.bookSession}
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-4 shrink-0">
            <LanguageSwitcher tone={tone} />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className={`p-2 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B39A68] ${
                useSolidIvory ? 'text-[#292521]' : 'text-[#F8F5EF]'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[35] bg-[#F8F5EF] pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <nav
              aria-label={isRtl ? 'قائمة الجوال' : 'Mobile navigation'}
              className="flex flex-col divide-y divide-[#DFD1BE]/60 border-t border-[#DFD1BE]/60"
            >
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: isRtl ? 14 : -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-4 font-editorial text-2xl transition-colors ${
                      isActive(item.to) ? 'text-[#B39A68]' : 'text-[#292521]'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 space-y-5 border-t border-[#DFD1BE]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-4 px-6 bg-[#292521] text-[#F8F5EF] text-sm tracking-wide cursor-pointer hover:bg-[#3d3731] transition-colors"
              >
                {t.nav.bookSession}
              </button>
              <p className="text-xs text-[#A69380] text-center">
                {isRtl ? 'عدسة سوما · أبها، المملكة العربية السعودية' : 'Lens Soma Studio · Abha, Saudi Arabia'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
