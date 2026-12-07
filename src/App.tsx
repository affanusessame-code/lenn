import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { type CategorySlug } from './config/categories';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsAppCta } from './components/FloatingWhatsAppCta';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PhotographyPage } from './pages/PhotographyPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PackagesPage } from './pages/PackagesPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function StudioShell() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingCategory, setBookingCategory] = useState<CategorySlug | ''>('');

  const openBooking = (category: CategorySlug | '' = '') => {
    setBookingCategory(category);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#292521] paper-grain">
      <ScrollToTop />
      <Navbar onOpenBooking={() => openBooking('')} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenBooking={openBooking} />} />
          <Route path="/about" element={<AboutPage onOpenBooking={() => openBooking('')} />} />
          <Route
            path="/photography"
            element={<PhotographyPage onOpenBooking={openBooking} />}
          />
          <Route
            path="/photography/:slug"
            element={<PhotographyPage onOpenBooking={openBooking} />}
          />
          <Route
            path="/portfolio"
            element={<PortfolioPage onOpenBooking={() => openBooking('')} />}
          />
          <Route
            path="/packages"
            element={<PackagesPage onOpenBooking={openBooking} />}
          />
          <Route
            path="/contact"
            element={<ContactPage onOpenBooking={() => openBooking('')} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        initialCategory={bookingCategory}
        onClose={() => setBookingOpen(false)}
      />

      <FloatingWhatsAppCta
        onOpenBooking={() => openBooking('')}
        hideSticky={bookingOpen}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter>
          <StudioShell />
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}
