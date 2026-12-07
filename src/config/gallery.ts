import { type CategorySlug } from './categories';
import { STUDIO_MEDIA, type MediaAsset } from './media';

export interface GalleryItem {
  id: string;
  category: CategorySlug;
  orientation: 'portrait' | 'landscape' | 'square';
  titleEn: string;
  titleAr: string;
  captionEn: string;
  captionAr: string;
  media: MediaAsset;
}

export const PORTFOLIO_ITEMS: GalleryItem[] = [
  {
    id: 'gal-newborn-01',
    category: 'newborn',
    orientation: 'landscape',
    titleEn: 'First Light · Newborn Study',
    titleAr: 'الضوء الأول · دراسة مواليد',
    captionEn: 'Newborn Photography · Demo Editorial Preview',
    captionAr: 'تصوير المواليد · صورة عرض فنية',
    media: STUDIO_MEDIA.heroNewborn,
  },
  {
    id: 'gal-family-01',
    category: 'family',
    orientation: 'portrait',
    titleEn: 'Quiet Embrace · Family Portrait',
    titleAr: 'دفء العائلة · بورتريه عائلي',
    captionEn: 'Family Photography · Demo Editorial Preview',
    captionAr: 'التصوير العائلي · صورة عرض فنية',
    media: STUDIO_MEDIA.familyWarmth,
  },
  {
    id: 'gal-beauty-01',
    category: 'beauty',
    orientation: 'portrait',
    titleEn: 'Luminous Detail · Beauty Editorial',
    titleAr: 'تفاصيل مشرقة · تصوير بيوتي',
    captionEn: 'Beauty Photography · Demo Editorial Preview',
    captionAr: 'تصوير البيوتي · صورة عرض فنية',
    media: STUDIO_MEDIA.beautyEditorial,
  },
  {
    id: 'gal-children-01',
    category: 'children',
    orientation: 'landscape',
    titleEn: 'Morning Wonder · Childhood Study',
    titleAr: 'دهشة الصباح · دراسة طفولة',
    captionEn: 'Children Photography · Demo Editorial Preview',
    captionAr: 'تصوير الأطفال · صورة عرض فنية',
    media: STUDIO_MEDIA.childrenWonder,
  },
  {
    id: 'gal-food-01',
    category: 'food',
    orientation: 'landscape',
    titleEn: 'Cardamom & Stone · Culinary Still Life',
    titleAr: 'ضيافة ودفء · تصوير أطعمة',
    captionEn: 'Food Photography · Demo Editorial Preview',
    captionAr: 'تصوير الأطعمة · صورة عرض فنية',
    media: STUDIO_MEDIA.foodCulinary,
  },
  {
    id: 'gal-brands-01',
    category: 'brands',
    orientation: 'square',
    titleEn: 'Travertine & Amber · Brand Campaign',
    titleAr: 'ترافرتين وعنبر · تصوير منتجات',
    captionEn: 'Brand & Product Photography · Demo Editorial Preview',
    captionAr: 'تصوير المنتجات والعلامات التجارية · صورة عرض فنية',
    media: STUDIO_MEDIA.brandProduct,
  },
];
