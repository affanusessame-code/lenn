import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildGeneralWhatsAppUrl } from '../utils/booking';

interface FloatingWhatsAppCtaProps {
  onOpenBooking: () => void;
  hideSticky?: boolean;
}

export function FloatingWhatsAppCta({
  onOpenBooking,
  hideSticky = false,
}: FloatingWhatsAppCtaProps) {
  const { t, lang, isRtl } = useLanguage();

  if (hideSticky) return null;

  const waUrl = buildGeneralWhatsAppUrl(lang);

  return (
    <>
      {/* Desktop Floating WhatsApp Action */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.sticky.whatsappAria}
        className={`hidden md:flex fixed bottom-7 z-30 w-12 h-12 items-center justify-center bg-[#292521] text-[#F8F5EF] border border-[#B39A68]/60 hover:bg-[#3d3731] transition-colors shadow-sm ${
          isRtl ? 'left-7' : 'right-7'
        }`}
      >
        <MessageCircle className="w-5 h-5 text-[#B39A68]" strokeWidth={1.5} />
      </a>

      {/* Compact Mobile Sticky Booking Bar (<= 56px height, under 15% mobile viewport cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#F8F5EF]/95 backdrop-blur-sm border-t border-[#DFD1BE] px-4 py-2 flex items-center gap-3">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.sticky.whatsappAria}
          className="min-w-[44px] h-10 px-3 border border-[#DFD1BE] bg-[#FFFFFF] text-[#292521] flex items-center justify-center shrink-0"
        >
          <MessageCircle className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
        </a>

        <button
          type="button"
          onClick={onOpenBooking}
          className="flex-1 h-10 bg-[#292521] text-[#F8F5EF] text-xs font-medium cursor-pointer"
        >
          {t.sticky.bookSession}
        </button>
      </div>
    </>
  );
}
