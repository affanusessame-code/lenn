import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCategoryWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  getSaudiTodayISO,
  isPastSaudiDate,
  isValidMobileNumber,
  validateBookingStep,
  type BookingFormData,
} from './booking';

test('getSaudiTodayISO formats Riyadh UTC+3 calendar date accurately', () => {
  // 2026-12-07 22:30 UTC is 2026-12-08 01:30 in Riyadh (Asia/Riyadh)
  const utcLateNight = new Date('2026-12-07T22:30:00.000Z');
  assert.equal(getSaudiTodayISO(utcLateNight), '2026-12-08');
});

test('isPastSaudiDate blocks past dates and permits today or future dates', () => {
  const ref = new Date('2026-12-07T10:00:00.000Z');
  assert.equal(isPastSaudiDate('2026-12-06', ref), true);
  assert.equal(isPastSaudiDate('2026-12-07', ref), false);
  assert.equal(isPastSaudiDate('2026-12-15', ref), false);
  assert.equal(isPastSaudiDate('invalid-date', ref), true);
});

test('isValidMobileNumber validates Saudi and international numbers', () => {
  assert.equal(isValidMobileNumber('0561667885'), true);
  assert.equal(isValidMobileNumber('+966 56 166 7885'), true);
  assert.equal(isValidMobileNumber('12345'), false);
  assert.equal(isValidMobileNumber('abc1234567'), false);
});

test('validateBookingStep enforces step-by-step required fields and localized errors', () => {
  const ref = new Date('2026-12-07T10:00:00.000Z');
  const emptyData: BookingFormData = {
    service: '',
    preferredDate: '',
    preferredTime: '',
    fullName: '',
    mobile: '',
    notes: '',
    consent: false,
  };

  const step1Errors = validateBookingStep(1, emptyData, 'ar', ref);
  assert.ok(step1Errors.service);

  const step2PastErrors = validateBookingStep(
    2,
    { ...emptyData, service: 'newborn', preferredDate: '2026-12-05', preferredTime: 'morning' },
    'en',
    ref
  );
  assert.match(step2PastErrors.preferredDate ?? '', /Past dates/);

  const step3Errors = validateBookingStep(
    3,
    { ...emptyData, service: 'newborn', preferredDate: '2026-12-10', preferredTime: 'morning' },
    'ar',
    ref
  );
  assert.ok(step3Errors.fullName);
  assert.ok(step3Errors.mobile);
  assert.ok(step3Errors.consent);
});

test('buildWhatsAppBookingMessage & URL generate exact Arabic and English templates', () => {
  const sample: BookingFormData = {
    service: 'newborn',
    preferredDate: '2026-12-20',
    preferredTime: 'morning',
    fullName: 'سارة الشهري',
    mobile: '0561667885',
    notes: 'عمر المولود ١٠ أيام',
    consent: true,
  };

  const arMsg = buildWhatsAppBookingMessage(sample, 'ar');
  assert.match(arMsg, /^السلام عليكم عدسة سوما، أرغب في الاستفسار عن حجز جلسة تصوير\./);
  assert.match(arMsg, /الاسم: سارة الشهري/);
  assert.match(arMsg, /نوع التصوير: تصوير المواليد/);

  const enMsg = buildWhatsAppBookingMessage(
    { ...sample, fullName: 'Sara Al-Shehri', notes: '' },
    'en'
  );
  assert.match(enMsg, /^Hello Lens Soma Studio! I would like to inquire about booking a photography session\./);
  assert.match(enMsg, /Photography type: Newborn Photography/);
  assert.match(enMsg, /Additional notes: None/);

  const url = buildWhatsAppBookingUrl(sample, 'ar');
  assert.ok(url.startsWith('https://wa.me/966561667885?text='));

  const catUrl = buildCategoryWhatsAppUrl('beauty', 'en');
  assert.ok(catUrl.includes(encodeURIComponent('Beauty Photography')));

  const genUrl = buildGeneralWhatsAppUrl('ar');
  assert.ok(genUrl.startsWith('https://wa.me/966561667885?text='));
});
