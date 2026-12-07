import { STUDIO_MEDIA, type MediaAsset } from './media';

export type CategorySlug =
  | 'newborn'
  | 'children'
  | 'family'
  | 'beauty'
  | 'food'
  | 'brands';

export type ExperienceGroup = 'personal' | 'commercial';

export interface PhotographyCategory {
  id: CategorySlug;
  number: string;
  group: ExperienceGroup;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  editorialNoteEn: string;
  editorialNoteAr: string;
  media: MediaAsset;
}

export const PHOTOGRAPHY_CATEGORIES: PhotographyCategory[] = [
  {
    id: 'newborn',
    number: '01',
    group: 'personal',
    titleEn: 'Newborn Photography',
    titleAr: 'تصوير المواليد',
    descriptionEn:
      "Delicate portraits celebrating the earliest and most precious moments of your little one's life.",
    descriptionAr:
      'بورتريهات رقيقة توثّق الأيام الأولى وأثمن اللحظات في حياة مولودكم الجديد بكل عناية وهدوء.',
    editorialNoteEn:
      'Calm, unhurried daylight sessions crafted around comfort, soft natural fabrics, and timeless heirloom tones.',
    editorialNoteAr:
      'جلسات هادئة بإضاءة ناعمة وخامات طبيعية دافئة تحفظ براءة الأيام الأولى بأسلوب كلاسيكي خالد.',
    media: STUDIO_MEDIA.heroNewborn,
  },
  {
    id: 'children',
    number: '02',
    group: 'personal',
    titleEn: 'Children Photography',
    titleAr: 'تصوير الأطفال',
    descriptionEn:
      "Playful, authentic photographs capturing childhood's beautiful personality and wonder.",
    descriptionAr:
      'لقطات عفوية صادقة تعكس جمال الطفولة وشغفها وتفاصيل شخصيتها الفريدة.',
    editorialNoteEn:
      'Gentle guidance that lets children feel at ease, preserving genuine expressions and milestone chapters.',
    editorialNoteAr:
      'توجيه لطيف يمنح الطفل راحته التامة، لتبقى تعبيراته الصادقة ومراحل نموه ذكرى لا تُنسى.',
    media: STUDIO_MEDIA.childrenWonder,
  },
  {
    id: 'family',
    number: '03',
    group: 'personal',
    titleEn: 'Family Photography',
    titleAr: 'التصوير العائلي',
    descriptionEn:
      'Timeless portraits celebrating the love, connection and warmth shared by families.',
    descriptionAr:
      'صور عائلية خالدة تحتفي بالمحبة والترابط والدفء الذي يجمع أفراد العائلة.',
    editorialNoteEn:
      'Composed with quiet elegance and emotional intimacy so every generation sees the warmth of home.',
    editorialNoteAr:
      'تكوينات فنية دافئة تبرز عمق العلاقة العائلية لتبقى إرثاً بصرياً تتناقله الأجيال.',
    media: STUDIO_MEDIA.familyWarmth,
  },
  {
    id: 'beauty',
    number: '04',
    group: 'commercial',
    titleEn: 'Beauty Photography',
    titleAr: 'تصوير البيوتي',
    descriptionEn:
      'Refined visual imagery that highlights beauty, texture and artistic detail.',
    descriptionAr:
      'صور جمالية متقنة تبرز النقاء والملمس والتفاصيل الفنية بأسلوب تحريري راقٍ.',
    editorialNoteEn:
      'Sculpted studio lighting tailored for cosmetic houses, skincare labels, and editorial beauty campaigns.',
    editorialNoteAr:
      'إضاءة استوديو مدروسة تخدم علامات التجميل والعناية بالبشرة وتبرز أدق التفاصيل الجمالية.',
    media: STUDIO_MEDIA.beautyEditorial,
  },
  {
    id: 'food',
    number: '05',
    group: 'commercial',
    titleEn: 'Food Photography',
    titleAr: 'تصوير الأطعمة',
    descriptionEn:
      'Thoughtfully composed food imagery for restaurants, cafés and culinary brands.',
    descriptionAr:
      'تصوير أطعمة ومشروبات بتكوين فني مدروس للمطاعم والمقاهي وعلامات الضيافة.',
    editorialNoteEn:
      'Tactile surfaces, appetizing chiaroscuro light, and styled storytelling tailored for menus and campaigns.',
    editorialNoteAr:
      'إبراز القوام والنكهة عبر تنسيق احترافي وإضاءة تمنح أطباقكم حضوراً بصرياً يليق بهوية علامتكم.',
    media: STUDIO_MEDIA.foodCulinary,
  },
  {
    id: 'brands',
    number: '06',
    group: 'commercial',
    titleEn: 'Brand & Product Photography',
    titleAr: 'تصوير المنتجات والعلامات التجارية',
    descriptionEn:
      'Distinctive commercial photography that communicates brand identity and elevates product presentation.',
    descriptionAr:
      'تصوير تجاري مميز يعبّر عن هوية العلامة التجارية ويرتقي بطريقة عرض منتجاتها.',
    editorialNoteEn:
      'Architectural stillness, curated props, and cohesive visual direction designed for discerning Saudi brands.',
    editorialNoteAr:
      'توجيه إبداعي متكامل وخامات مختارة تمنح منتجاتكم طابعاً فاخراً يعكس قيمة العلامة.',
    media: STUDIO_MEDIA.brandProduct,
  },
];
