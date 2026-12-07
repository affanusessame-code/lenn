import { PHOTOGRAPHY_CATEGORIES, type CategorySlug } from './categories';
import { type MediaAsset } from './media';

export interface StudioPackage {
  id: string;
  category: CategorySlug;
  nameEn: string;
  nameAr: string;
  /** Undefined until verified studio pricing is supplied */
  priceSar?: number;
  sessionDurationEn?: string;
  sessionDurationAr?: string;
  editedCount?: number;
  inclusionsEn?: string[];
  inclusionsAr?: string[];
  addOnsEn?: string[];
  addOnsAr?: string[];
  availabilityNoteEn?: string;
  availabilityNoteAr?: string;
  media: MediaAsset;
  isPricingPublished: boolean;
}

/**
 * Verified Package Catalogue Configuration
 * ----------------------------------------
 * Until finalized SAR pricing, durations, and deliverables are supplied by Lens Soma Studio,
 * each verified category renders "Inquire for Pricing / استفسري عن الأسعار" and links directly
 * to the official WhatsApp Catalogue and inquiry flow.
 */
export const STUDIO_PACKAGES: StudioPackage[] = PHOTOGRAPHY_CATEGORIES.map((category) => ({
  id: `pkg-${category.id}`,
  category: category.id,
  nameEn: category.titleEn,
  nameAr: category.titleAr,
  media: category.media,
  isPricingPublished: false,
  availabilityNoteEn: 'Available by advance studio inquiry in Abha',
  availabilityNoteAr: 'متاح بالحجز المسبق والتنسيق مع الاستوديو في أبها',
}));
