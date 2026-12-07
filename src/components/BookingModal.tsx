import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ExternalLink, MessageCircle, X } from 'lucide-react';
import { PHOTOGRAPHY_CATEGORIES, type CategorySlug } from '../config/categories';
import { useLanguage } from '../context/LanguageContext';
import {
  INITIAL_BOOKING_DATA,
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  getSaudiTodayISO,
  validateBookingStep,
  type BookingFormData,
  type PreferredTimeWindow,
} from '../utils/booking';

interface BookingModalProps {
  isOpen: boolean;
  initialCategory?: CategorySlug | '';
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialCategory = '',
  onClose,
}: BookingModalProps) {
  const { t, lang } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>(INITIAL_BOOKING_DATA);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});

  const minSaudiDate = getSaudiTodayISO();

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrors({});
      if (initialCategory) {
        setFormData((prev) => ({ ...prev, service: initialCategory }));
        setStep(2);
      } else {
        setStep(1);
      }
    }
  }, [isOpen, initialCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleNext = () => {
    const stepErrors = validateBookingStep(step, formData, lang);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const stepErrors = validateBookingStep(3, formData, lang);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const whatsappUrl = buildWhatsAppBookingUrl(formData, lang);
  const formattedPreview = submitted ? buildWhatsAppBookingMessage(formData, lang) : '';

  const timeKeys: PreferredTimeWindow[] = ['morning', 'afternoon', 'evening', 'flexible'];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#292521]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#F8F5EF] border border-[#DFD1BE] text-[#292521] p-6 sm:p-10 my-auto max-h-[92vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#DFD1BE]">
              <div>
                <p className="editorial-kicker mb-1">{t.booking.subtitle}</p>
                <h2 id="booking-modal-title" className="font-editorial text-2xl sm:text-3xl text-[#292521]">
                  {t.booking.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.booking.close}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#DFD1BE] text-[#292521] hover:border-[#B39A68] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="pt-6">
                {/* Step Indicator */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="text-xs text-[#A69380] tabular-nums">
                    {t.booking.stepOf} {step} / 3
                  </span>
                  <div className="flex items-center gap-2 flex-1 max-w-[180px]">
                    {[1, 2, 3].map((idx) => (
                      <span
                        key={idx}
                        className={`h-0.5 flex-1 transition-colors ${
                          idx <= step ? 'bg-[#B39A68]' : 'bg-[#DFD1BE]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Step 1: Select Photography Type */}
                {step === 1 && (
                  <div className="space-y-5">
                    <h3 className="font-editorial text-xl text-[#292521]">
                      {t.booking.step1Title}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PHOTOGRAPHY_CATEGORIES.map((category) => {
                        const selected = formData.service === category.id;
                        const label = lang === 'ar' ? category.titleAr : category.titleEn;
                        return (
                          <button
                            key={category.id}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({ ...prev, service: category.id }));
                              setErrors((prev) => ({ ...prev, service: undefined }));
                            }}
                            aria-pressed={selected}
                            className={`text-start p-4 border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                              selected
                                ? 'border-[#292521] bg-[#292521] text-[#F8F5EF]'
                                : 'border-[#DFD1BE] bg-[#FFFFFF] text-[#292521] hover:border-[#B39A68]'
                            }`}
                          >
                            <div>
                              <span
                                dir="ltr"
                                className={`block text-xs mb-1 tabular-nums ${
                                  selected ? 'text-[#B39A68]' : 'text-[#A69380]'
                                }`}
                              >
                                {category.number}
                              </span>
                              <span className="font-editorial text-lg leading-snug block">
                                {label}
                              </span>
                            </div>
                            {selected && <Check className="w-4 h-4 text-[#B39A68] shrink-0 mt-1" />}
                          </button>
                        );
                      })}
                    </div>

                    {errors.service && (
                      <p role="alert" className="text-xs text-[#8f2d2d]">
                        {errors.service}
                      </p>
                    )}
                  </div>
                )}

                {/* Step 2: Select Preferred Date & Time */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-editorial text-xl text-[#292521] mb-1">
                        {t.booking.step2Title}
                      </h3>
                      <p className="text-xs text-[#A69380]">{t.booking.availabilityNotice}</p>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-[#292521] mb-2"
                      >
                        {t.booking.fields.preferredDate}
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={minSaudiDate}
                        value={formData.preferredDate}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, preferredDate: e.target.value }));
                          setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                        }}
                        className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#DFD1BE] text-[#292521] text-sm focus:outline-none focus:border-[#B39A68]"
                      />
                      <p className="text-[11px] text-[#A69380] mt-1.5">
                        {t.booking.saudiTimeNote}
                      </p>
                      {errors.preferredDate && (
                        <p role="alert" className="text-xs text-[#8f2d2d] mt-1.5">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#292521] mb-2">
                        {t.booking.fields.preferredTime}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {timeKeys.map((key) => {
                          const selected = formData.preferredTime === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                setFormData((prev) => ({ ...prev, preferredTime: key }));
                                setErrors((prev) => ({ ...prev, preferredTime: undefined }));
                              }}
                              className={`px-4 py-3 text-sm border text-start cursor-pointer transition-colors ${
                                selected
                                  ? 'border-[#292521] bg-[#292521] text-[#F8F5EF]'
                                  : 'border-[#DFD1BE] bg-[#FFFFFF] text-[#292521] hover:border-[#B39A68]'
                              }`}
                            >
                              {t.booking.timeOptions[key]}
                            </button>
                          );
                        })}
                      </div>
                      {errors.preferredTime && (
                        <p role="alert" className="text-xs text-[#8f2d2d] mt-1.5">
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 3: Enter Contact Information */}
                {step === 3 && (
                  <div className="space-y-5">
                    <h3 className="font-editorial text-xl text-[#292521]">
                      {t.booking.step3Title}
                    </h3>

                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#292521] mb-1.5"
                      >
                        {t.booking.fields.fullName}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder={t.booking.fields.fullNamePlaceholder}
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, fullName: e.target.value }));
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#DFD1BE] text-[#292521] text-sm focus:outline-none focus:border-[#B39A68]"
                      />
                      {errors.fullName && (
                        <p role="alert" className="text-xs text-[#8f2d2d] mt-1">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-mobile"
                        className="block text-sm font-medium text-[#292521] mb-1.5"
                      >
                        {t.booking.fields.mobile}
                      </label>
                      <input
                        id="booking-mobile"
                        type="tel"
                        dir="ltr"
                        required
                        placeholder={t.booking.fields.mobilePlaceholder}
                        value={formData.mobile}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, mobile: e.target.value }));
                          setErrors((prev) => ({ ...prev, mobile: undefined }));
                        }}
                        className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#DFD1BE] text-[#292521] text-sm focus:outline-none focus:border-[#B39A68]"
                      />
                      {errors.mobile && (
                        <p role="alert" className="text-xs text-[#8f2d2d] mt-1">
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-sm font-medium text-[#292521] mb-1.5"
                      >
                        {t.booking.fields.notes}
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        placeholder={t.booking.fields.notesPlaceholder}
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#DFD1BE] text-[#292521] text-sm focus:outline-none focus:border-[#B39A68]"
                      />
                    </div>

                    <div className="pt-1">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.consent}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, consent: e.target.checked }));
                            setErrors((prev) => ({ ...prev, consent: undefined }));
                          }}
                          className="mt-1 w-4 h-4 accent-[#292521] shrink-0"
                        />
                        <span className="text-xs sm:text-sm text-[#292521]/85 leading-relaxed">
                          {t.booking.fields.consent}
                        </span>
                      </label>
                      {errors.consent && (
                        <p role="alert" className="text-xs text-[#8f2d2d] mt-1.5">
                          {errors.consent}
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-[#A69380] bg-[#DFD1BE]/30 border border-[#DFD1BE] p-3 leading-relaxed">
                      {t.booking.confirmationNotice}
                    </p>
                  </div>
                )}

                {/* Modal Navigation Controls */}
                <div className="mt-8 pt-6 border-t border-[#DFD1BE] flex items-center justify-between gap-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setErrors({});
                        setStep((prev) => (prev === 3 ? 2 : 1));
                      }}
                      className="px-5 py-3 border border-[#DFD1BE] bg-[#FFFFFF] text-[#292521] text-sm hover:border-[#B39A68] transition-colors cursor-pointer"
                    >
                      {t.booking.backBtn}
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-7 py-3 bg-[#292521] text-[#F8F5EF] text-sm hover:bg-[#3d3731] transition-colors cursor-pointer"
                    >
                      {t.booking.nextBtn}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-7 py-3 bg-[#292521] text-[#F8F5EF] text-sm hover:bg-[#3d3731] transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
                      <span>{t.booking.submitBtn}</span>
                    </button>
                  )}
                </div>
              </form>
            ) : (
              <div className="pt-8 space-y-6">
                <div>
                  <h3 className="font-editorial text-2xl text-[#292521] mb-2">
                    {t.booking.readyTitle}
                  </h3>
                  <p className="text-sm text-[#292521]/80 leading-relaxed">
                    {t.booking.readyDesc}
                  </p>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm bg-[#FFFFFF] border border-[#DFD1BE] p-4 text-[#292521] leading-relaxed">
                  {formattedPreview}
                </pre>

                <p className="text-xs text-[#A69380]">{t.booking.confirmationNotice}</p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#DFD1BE]">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-3 border border-[#DFD1BE] bg-[#FFFFFF] text-[#292521] text-sm hover:border-[#B39A68] transition-colors cursor-pointer"
                  >
                    {t.booking.editDetailsBtn}
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#292521] text-[#F8F5EF] text-sm hover:bg-[#3d3731] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#B39A68]" strokeWidth={1.5} />
                    <span>{t.booking.openWhatsAppBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-75" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
