export interface MediaAsset {
  id: string;
  /** Primary JPEG/WebP path. Replace with verified studio photographs before public launch. */
  src: string;
  /** Optional AVIF & WebP source paths for progressive enhancement when studio exports are added. */
  avifSrc?: string;
  webpSrc?: string;
  altEn: string;
  altAr: string;
  aspectRatio: '16:9' | '3:4' | '4:3' | '1:1';
  objectPosition?: string;
  /** Clearly marks demo editorial imagery so studio originals are never confused with AI previews. */
  isDemoEditorial: boolean;
}

/**
 * Centralized Studio Media Registry
 * ---------------------------------
 * Replace the `src` (and optional `avifSrc` / `webpSrc`) fields below
 * with approved Lens Soma Studio photographs in `/public/studio/...` or `/src/assets/...`.
 */
export const STUDIO_MEDIA: Record<string, MediaAsset> = {
  heroNewborn: {
    id: 'hero-newborn',
    src: '/src/assets/images/hero_newborn_fineart_1796640550048.jpg',
    altEn: 'Editorial preview — serene fine-art newborn portrait wrapped in natural ivory linen',
    altAr: 'صورة عرض فنية — تصوير مولود ملفوف بكتان عاجي ناعم تحت إضاءة طبيعية هادئة',
    aspectRatio: '16:9',
    objectPosition: 'center center',
    isDemoEditorial: true,
  },
  familyWarmth: {
    id: 'family-warmth',
    src: '/src/assets/images/editorial_family_warmth_1796640550557.jpg',
    altEn: 'Editorial preview — intimate fine-art family embrace bathed in soft daylight',
    altAr: 'صورة عرض فنية — لقطة عائلية دافئة تحت ضوء النهار الطبيعي',
    aspectRatio: '3:4',
    objectPosition: 'center 25%',
    isDemoEditorial: true,
  },
  childrenWonder: {
    id: 'children-wonder',
    src: '/src/assets/images/collection_children_wonder_1796640550601.jpg',
    altEn: 'Editorial preview — quiet childhood portrait in natural cream linen beside dried botanicals',
    altAr: 'صورة عرض فنية — بورتريه طفولة هادئ بملابس كتان طبيعية وإضاءة نهارية ناعمة',
    aspectRatio: '4:3',
    objectPosition: 'center 30%',
    isDemoEditorial: true,
  },
  beautyEditorial: {
    id: 'beauty-editorial',
    src: '/src/assets/images/collection_beauty_editorial_1796640550300.jpg',
    altEn: 'Editorial preview — refined beauty close-up highlighting luminous natural skin texture',
    altAr: 'صورة عرض فنية — تصوير بيوتي راقٍ يبرز الإضاءة الدافئة والتفاصيل الجمالية',
    aspectRatio: '3:4',
    objectPosition: 'center 20%',
    isDemoEditorial: true,
  },
  foodCulinary: {
    id: 'food-culinary',
    src: '/src/assets/images/collection_food_culinary_1796640551997.jpg',
    altEn: 'Editorial preview — artisanal Arabic coffee, dates, and saffron pastry on honed travertine',
    altAr: 'صورة عرض فنية — ضيافة القهوة العربية والتمور على حجر الترافرتين بظلال طبيعية',
    aspectRatio: '4:3',
    objectPosition: 'center center',
    isDemoEditorial: true,
  },
  brandProduct: {
    id: 'brand-product',
    src: '/src/assets/images/collection_brand_product_1796640552044.jpg',
    altEn: 'Editorial preview — luxury amber glass perfume bottle and ceramic vessel on travertine stone',
    altAr: 'صورة عرض فنية — تصوير تجاري لمنتج عطور فاخر على كتل الترافرتين الطبيعية',
    aspectRatio: '4:3',
    objectPosition: 'center center',
    isDemoEditorial: true,
  },
};
