import { PHOTOGRAPHY_CATEGORIES, type CategorySlug } from '../config/categories';
import { STUDIO_INFO } from '../config/studio';
import { TRANSLATIONS, type Language } from '../config/translations';

export type PreferredTimeWindow = 'morning' | 'afternoon' | 'evening' | 'flexible';

export interface BookingFormData {
  service: CategorySlug | '';
  preferredDate: string;
  preferredTime: PreferredTimeWindow | '';
  fullName: string;
  mobile: string;
  notes: string;
  consent: boolean;
}

export const INITIAL_BOOKING_DATA: BookingFormData = {
  service: '',
  preferredDate: '',
  preferredTime: '',
  fullName: '',
  mobile: '',
  notes: '',
  consent: false,
};

/**
 * Returns today's YYYY-MM-DD calendar date in Saudi Arabia local time (Asia/Riyadh, UTC+3).
 */
export function getSaudiTodayISO(referenceDate: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Riyadh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(referenceDate);
}

/**
 * Checks whether a YYYY-MM-DD date string is strictly before today in Saudi local time.
 */
export function isPastSaudiDate(dateStr: string, referenceDate: Date = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return true;
  }
  const saudiToday = getSaudiTodayISO(referenceDate);
  return dateStr < saudiToday;
}

/**
 * Validates Saudi and international mobile numbers (minimum 8 digits, max 15 digits).
 */
export function isValidMobileNumber(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  return /^\+?\d{8,15}$/.test(cleaned);
}

export function getServiceLabel(slug: CategorySlug | '', lang: Language): string {
  const found = PHOTOGRAPHY_CATEGORIES.find((c) => c.id === slug);
  if (!found) return '';
  return lang === 'ar' ? found.titleAr : found.titleEn;
}

export function getTimeWindowLabel(windowKey: PreferredTimeWindow | '', lang: Language): string {
  if (!windowKey) return '';
  return TRANSLATIONS[lang].booking.timeOptions[windowKey];
}

export function validateBookingStep(
  step: 1 | 2 | 3,
  data: BookingFormData,
  lang: Language,
  referenceDate: Date = new Date()
): Partial<Record<keyof BookingFormData, string>> {
  const err = TRANSLATIONS[lang].booking.errors;
  const errors: Partial<Record<keyof BookingFormData, string>> = {};

  if (step === 1) {
    if (!data.service) {
      errors.service = err.selectService;
    }
  }

  if (step === 2) {
    if (!data.preferredDate) {
      errors.preferredDate = err.selectDate;
    } else if (isPastSaudiDate(data.preferredDate, referenceDate)) {
      errors.preferredDate = err.pastDate;
    }

    if (!data.preferredTime) {
      errors.preferredTime = err.selectTime;
    }
  }

  if (step === 3) {
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      errors.fullName = err.enterName;
    }
    if (!isValidMobileNumber(data.mobile.trim())) {
      errors.mobile = err.invalidPhone;
    }
    if (!data.consent) {
      errors.consent = err.requireConsent;
    }
  }

  return errors;
}

export function buildWhatsAppBookingMessage(data: BookingFormData, lang: Language): string {
  const serviceName = getServiceLabel(data.service, lang);
  const timeName = getTimeWindowLabel(data.preferredTime, lang);
  const notesText = data.notes.trim() || (lang === 'ar' ? 'لا توجد' : 'None');

  if (lang === 'ar') {
    return [
      'السلام عليكم عدسة سوما، أرغب في الاستفسار عن حجز جلسة تصوير.',
      '',
      `الاسم: ${data.fullName.trim()}`,
      `رقم الجوال: ${data.mobile.trim()}`,
      `نوع التصوير: ${serviceName}`,
      `التاريخ المفضل: ${data.preferredDate}`,
      `الوقت المفضل: ${timeName}`,
      `ملاحظات إضافية: ${notesText}`,
    ].join('\n');
  }

  return [
    'Hello Lens Soma Studio! I would like to inquire about booking a photography session.',
    '',
    `Name: ${data.fullName.trim()}`,
    `Phone: ${data.mobile.trim()}`,
    `Photography type: ${serviceName}`,
    `Preferred date: ${data.preferredDate}`,
    `Preferred time: ${timeName}`,
    `Additional notes: ${notesText}`,
  ].join('\n');
}

export function buildWhatsAppBookingUrl(data: BookingFormData, lang: Language): string {
  const message = buildWhatsAppBookingMessage(data, lang);
  return `${STUDIO_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildCategoryWhatsAppUrl(category: CategorySlug, lang: Language): string {
  const label = getServiceLabel(category, lang);
  const message =
    lang === 'ar'
      ? `السلام عليكم عدسة سوما، أرغب في الاستفسار عن باقات وتفاصيل ${label}.`
      : `Hello Lens Soma Studio! I would like to inquire about packages and details for ${label}.`;
  return `${STUDIO_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildExperienceWhatsAppUrl(group: 'personal' | 'commercial', lang: Language): string {
  const message =
    lang === 'ar'
      ? group === 'personal'
        ? 'السلام عليكم عدسة سوما، أرغب في الاستفسار عن جلسات التصوير العائلي والمواليد والأطفال.'
        : 'السلام عليكم عدسة سوما، أرغب في الاستفسار عن خدمات التصوير التجاري للبيوتي والأطعمة والمنتجات.'
      : group === 'personal'
        ? 'Hello Lens Soma Studio! I would like to inquire about newborn, children, or family photography sessions.'
        : 'Hello Lens Soma Studio! I would like to inquire about beauty, food, or brand photography.';
  return `${STUDIO_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(lang: Language): string {
  const message =
    lang === 'ar'
      ? 'السلام عليكم عدسة سوما، أرغب في الاستفسار عن حجز جلسة تصوير.'
      : 'Hello Lens Soma Studio! I would like to inquire about booking a photography session.';
  return `${STUDIO_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
