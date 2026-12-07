export type Language = 'ar' | 'en';

export interface TranslationDictionary {
  nav: {
    home: string;
    about: string;
    photography: string;
    portfolio: string;
    packages: string;
    contact: string;
    bookSession: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    label: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    slideLabel: string;
  };
  intro: {
    kicker: string;
    headline: string;
    body1: string;
    body2: string;
    estLabel: string;
    aboutLink: string;
  };
  collections: {
    kicker: string;
    headline: string;
    subtitle: string;
    exploreBtn: string;
    bookCategoryBtn: string;
    previewBadge: string;
  };
  portfolio: {
    kicker: string;
    headline: string;
    subtitle: string;
    demoNote: string;
    filters: {
      all: string;
      newborn: string;
      children: string;
      family: string;
      beauty: string;
      food: string;
      brands: string;
    };
    viewAllLink: string;
    lightbox: {
      close: string;
      previous: string;
      next: string;
      counterOf: string;
    };
  };
  experiences: {
    kicker: string;
    personal: {
      eyebrow: string;
      title: string;
      description: string;
      categoriesList: string;
      cta: string;
    };
    commercial: {
      eyebrow: string;
      title: string;
      description: string;
      categoriesList: string;
      cta: string;
    };
  };
  journey: {
    kicker: string;
    headline: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  packages: {
    kicker: string;
    headline: string;
    subtitle: string;
    inquirePrice: string;
    viewCatalogueBtn: string;
    inquireCategoryBtn: string;
    bookInquiryBtn: string;
    durationLabel: string;
    editedLabel: string;
    inclusionsLabel: string;
    addOnsLabel: string;
    sarSuffix: string;
    transparencyNote: string;
  };
  wedding: {
    kicker: string;
    headline: string;
    description: string;
    cta: string;
  };
  social: {
    kicker: string;
    headline: string;
    instagramBtn: string;
    tiktokBtn: string;
    snapchatBtn: string;
    snapchatHandleLabel: string;
  };
  contact: {
    kicker: string;
    headline: string;
    cityLabel: string;
    whatsappLabel: string;
    whatsappBtn: string;
    callBtn: string;
    instagramBtn: string;
    allLinksBtn: string;
    bookingBtn: string;
    locationNote: string;
  };
  booking: {
    title: string;
    subtitle: string;
    close: string;
    stepOf: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    nextBtn: string;
    backBtn: string;
    submitBtn: string;
    confirmationNotice: string;
    availabilityNotice: string;
    saudiTimeNote: string;
    fields: {
      service: string;
      preferredDate: string;
      preferredTime: string;
      fullName: string;
      fullNamePlaceholder: string;
      mobile: string;
      mobilePlaceholder: string;
      notes: string;
      notesPlaceholder: string;
      consent: string;
    };
    timeOptions: {
      morning: string;
      afternoon: string;
      evening: string;
      flexible: string;
    };
    errors: {
      selectService: string;
      selectDate: string;
      pastDate: string;
      selectTime: string;
      enterName: string;
      invalidPhone: string;
      requireConsent: string;
    };
    readyTitle: string;
    readyDesc: string;
    openWhatsAppBtn: string;
    editDetailsBtn: string;
  };
  aboutPage: {
    kicker: string;
    headline: string;
    lead: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    pillarsTitle: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  categoryPage: {
    backToCollections: string;
    galleryHeading: string;
    inquireWhatsapp: string;
    bookModalCta: string;
  };
  footer: {
    statement: string;
    navigationTitle: string;
    collectionsTitle: string;
    connectTitle: string;
    privacyTitle: string;
    privacyText: string;
    copyright: string;
  };
  sticky: {
    whatsappAria: string;
    bookSession: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      photography: 'خدمات التصوير',
      portfolio: 'أعمالنا',
      packages: 'الباقات',
      contact: 'تواصل معنا',
      bookSession: 'احجزي جلستك',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    hero: {
      label: 'تصوير فني · أبها · منذ ٢٠١٨',
      headline: 'لحظات تستحق أن تبقى للأبد',
      subtitle:
        'نوثّق أجمل لحظاتكم بكل حب وإبداع، لنحوّلها إلى ذكريات خالدة ترافقكم مدى الحياة.',
      primaryCta: 'احجزي جلستك',
      secondaryCta: 'استكشفي أعمالنا',
      scrollHint: 'مرّري للاستكشاف',
      slideLabel: 'عرض صوري',
    },
    intro: {
      kicker: 'فن حفظ الذكريات',
      headline: 'أكثر من مجرد صور، ذكريات تدوم مدى الحياة',
      body1:
        'منذ عام ٢٠١٨، يكرّس استوديو عدسة سوما شغفه في مدينة أبها لتخليد أثمن لحظات الحياة. نختص بتصوير المواليد والأطفال والعائلات، ونمزج في كل إطار بين الحس الفني، الدفء، والاهتمام بأدق التفاصيل.',
      body2:
        'كما يمتد إبداعنا الفوتوغرافي ليشمل تصوير البيوتي والأطعمة والعلامات التجارية، لنساعد المشاريع والأعمال على سرد قصصها بصورة بصرية متفرّدة.',
      estLabel: 'تأسس عام ٢٠١٨ · أبها',
      aboutLink: 'تعرّفي على قصتنا',
    },
    collections: {
      kicker: 'مجموعات التصوير',
      headline: 'عدسة متخصصة لكل فصلٍ من قصتكم',
      subtitle:
        'نقدم ست تجارب تصويرية بعناية فائقة تجمع بين التصوير العائلي الدافئ والتصوير التجاري الفاخر.',
      exploreBtn: 'استكشفي المجموعة',
      bookCategoryBtn: 'احجزي عبر واتساب',
      previewBadge: 'صور عرض فنية · قابلة للاستبدال بأعمال الاستوديو الرسمية',
    },
    portfolio: {
      kicker: 'معرض الأعمال',
      headline: 'من خلال عدستنا',
      subtitle:
        'مختارات بصرية تعبّر عن التوجّه الفني للاستوديو في الإضاءة الطبيعية، التناغم اللوني، وهدوء التفاصيل.',
      demoNote:
        'ملاحظة: الصور المعروضة حالياً هي نماذج عرض فنية (Demo Editorial) تمهيداً لإدراج الأعمال الرسمية للاستوديو.',
      filters: {
        all: 'الكل',
        newborn: 'المواليد',
        children: 'الأطفال',
        family: 'العائلة',
        beauty: 'البيوتي',
        food: 'الأطعمة',
        brands: 'العلامات التجارية',
      },
      viewAllLink: 'تصفحي المعرض الكامل',
      lightbox: {
        close: 'إغلاق العارض',
        previous: 'الصورة السابقة',
        next: 'الصورة التالية',
        counterOf: 'من',
      },
    },
    experiences: {
      kicker: 'مساران بإبداع واحد',
      personal: {
        eyebrow: 'للإنسان والأسرة',
        title: 'لحظاتكم الأجمل تستحق التوثيق',
        description:
          'تجربة تصوير هادئة ودافئة للمواليد والأطفال والعائلات، صُممت لتمنحكم صوراً صادقة تعيش معكم.',
        categoriesList: 'تصوير المواليد · تصوير الأطفال · التصوير العائلي',
        cta: 'استفسري عن جلسة عائلية',
      },
      commercial: {
        eyebrow: 'للأعمال والمشاريع',
        title: 'للعلامات التجارية التي تستحق التميز',
        description:
          'توجيه بصري وتصوير تجاري راقٍ يرفع قيمة المنتج ويبرز هوية علامتكم في البيوتي والمطاعم والمتاجر.',
        categoriesList: 'تصوير البيوتي · تصوير الأطعمة · المنتجات والعلامات التجارية',
        cta: 'استفسري عن تصوير تجاري',
      },
    },
    journey: {
      kicker: 'رحلتكم معنا',
      headline: 'تجربة تصوير مريحة من الخطوة الأولى',
      steps: [
        {
          number: '٠١',
          title: 'تواصلي معنا',
          description:
            'شاركينا فكرة الجلسة ونوع التصوير المناسب لك عبر نموذج الحجز أو محادثة واتساب المباشرة.',
        },
        {
          number: '٠٢',
          title: 'خططي لجلستك',
          description:
            'ننسّق معك الموعد المناسب ونرشدك حول الألوان والأسلوب المتناغم مع رؤيتك.',
        },
        {
          number: '٠٣',
          title: 'نوثّق أجمل اللحظات',
          description:
            'في أجواء هادئة ومريحة في الاستوديو، نلتقط تفاصيلكم بعفوية وإضاءة مدروسة.',
        },
        {
          number: '٠٤',
          title: 'احتفظي بذكرياتك',
          description:
            'تُعالج صوركم بعناية فنية عالية لتبقى قطعاً فنية دافئة تزين حاضركم ومستقبلكم.',
        },
      ],
    },
    packages: {
      kicker: 'كتالوج الجلسات',
      headline: 'الباقات والخدمات',
      subtitle:
        'تتوفر تفاصيل الباقات والأسعار المحدّثة مباشرة عبر فريق الاستوديو وكتالوج واتساب الرسمي لضمان تقديم العرض الأنسب لاحتياجكم.',
      inquirePrice: 'استفسري عن الأسعار',
      viewCatalogueBtn: 'تصفحي الكتالوج',
      inquireCategoryBtn: 'استفسري عبر واتساب',
      bookInquiryBtn: 'طلب حجز لهذه الفئة',
      durationLabel: 'مدة الجلسة',
      editedLabel: 'عدد الصور المعدلة',
      inclusionsLabel: 'مشمولات الباقة',
      addOnsLabel: 'إضافات اختيارية',
      sarSuffix: 'ر.س',
      transparencyNote:
        'تُحدَّد الباقات والأسعار مباشرة عند التواصل حسب تفاصيل الجلسة المطلوبة.',
    },
    wedding: {
      kicker: 'قسم الأعراس والمناسبات',
      headline: 'حكاية حب تستحق التوثيق',
      description:
        'للاطلاع على تغطياتنا الخاصة بالأعراس والمناسبات، يسعدنا استقبالكم عبر حساب عدسة سوما للأعراس على إنستغرام.',
      cta: 'زيارة حساب عدسة سوما للأعراس',
    },
    social: {
      kicker: 'حضورنا الرقمي',
      headline: 'المزيد من عالم عدسة سوما',
      instagramBtn: 'تابعينا على إنستغرام',
      tiktokBtn: 'استكشفي تيك توك',
      snapchatBtn: 'تابعينا على سناب شات',
      snapchatHandleLabel: 'حساب سناب شات: lens_soma',
    },
    contact: {
      kicker: 'تواصل معنا',
      headline: 'لنصنع معًا ذكريات جميلة',
      cityLabel: 'أبها، المملكة العربية السعودية',
      whatsappLabel: 'واتساب الاستوديو',
      whatsappBtn: 'تواصلي عبر واتساب',
      callBtn: 'اتصال مباشر',
      instagramBtn: 'إنستغرام الاستوديو',
      allLinksBtn: 'جميع الروابط الرسمية',
      bookingBtn: 'إرسال طلب حجز',
      locationNote:
        'يقع الاستوديو في مدينة أبها، ويتم مشاركة الموقع الدقيق عند تأكيد الموعد.',
    },
    booking: {
      title: 'حجز جلسة تصوير',
      subtitle: 'استوديو عدسة سوما · أبها',
      close: 'إغلاق نافذة الحجز',
      stepOf: 'الخطوة',
      step1Title: 'اختاري نوع التصوير',
      step2Title: 'التاريخ والوقت المفضل',
      step3Title: 'بيانات التواصل والتأكيد',
      nextBtn: 'التالي',
      backBtn: 'السابق',
      submitBtn: 'تجهيز رسالة واتساب',
      confirmationNotice:
        'ملاحظة مهمة: إرسال هذا الطلب يُعد استفساراً أولياً، ويخضع الموعد النهائي لتأكيد الاستوديو وتوفر الجدول.',
      availabilityNotice:
        'اختيار التاريخ والوقت يعبّر عن تفضيلك الشخصي وليس تأكيداً آلياً للحجز.',
      saudiTimeNote: 'يتم التحقق من التواريخ وفق التوقيت المحلي للمملكة العربية السعودية.',
      fields: {
        service: 'نوع التصوير',
        preferredDate: 'التاريخ المفضل',
        preferredTime: 'الوقت المفضل',
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'مثال: نورة القحطاني',
        mobile: 'رقم الجوال',
        mobilePlaceholder: '05XXXXXXXX أو +9665XXXXXXXX',
        notes: 'ملاحظات إضافية',
        notesPlaceholder: 'اذكري عمر الطفل، فكرة الجلسة، أو أي تفاصيل تهمك...',
        consent:
          'أوافق على مشاركة البيانات المدخلة أعلاه مع استوديو عدسة سوما عبر تطبيق واتساب لمتابعة طلب الحجز.',
      },
      timeOptions: {
        morning: 'فترة الصباح',
        afternoon: 'فترة الظهيرة / العصر',
        evening: 'فترة المساء',
        flexible: 'مرن حسب جدول الاستوديو',
      },
      errors: {
        selectService: 'يرجى اختيار نوع التصوير للمتابعة.',
        selectDate: 'يرجى تحديد التاريخ المفضل.',
        pastDate: 'لا يمكن اختيار تاريخ سابق؛ يرجى اختيار تاريخ حالي أو مستقبلي.',
        selectTime: 'يرجى اختيار الفترة المفضلة.',
        enterName: 'يرجى إدخال الاسم الكامل.',
        invalidPhone: 'يرجى إدخال رقم جوال صحيح.',
        requireConsent: 'يرجى الموافقة على مشاركة بيانات الاستفسار عبر واتساب.',
      },
      readyTitle: 'طلبك جاهز للإرسال عبر واتساب',
      readyDesc:
        'اضغطي على الزر أدناه لفتح محادثة واتساب مع الاستوديو وتمرير تفاصيل استفسارك مباشرة.',
      openWhatsAppBtn: 'إرسال الطلب عبر واتساب',
      editDetailsBtn: 'تعديل البيانات',
    },
    aboutPage: {
      kicker: 'عن الاستوديو',
      headline: 'من قلب أبها منذ عام ٢٠١٨',
      lead: 'استوديو عدسة سوما مساحة إبداعية رائدة في جنوب المملكة، تُعنى بصياغة صور تفيض بالإحساس والدقة الفنية.',
      storyTitle: 'رحلة بدأت بالشغف والتخصص',
      storyP1:
        'تأسس استوديو عدسة سوما في أبها عام ٢٠١٨ برؤية واضحة: الارتقاء بتجربة التصوير العائلي وتصوير المواليد في المنطقة عبر أسلوب هادئ يبتعد عن التكلّف ويحتفي بجمال التفاصيل الطبيعية.',
      storyP2:
        'ومع اتساع الثقة، توسّعت عدستنا لتقدّم حلولاً إبداعية للعلامات التجارية في مجالات البيوتي، الأطعمة، والمنتجات، مع الالتزام ذاته بالذائقة الراقية والتكوين المتقن.',
      pillarsTitle: 'مرتكزات عملنا',
      pillars: [
        {
          title: 'خصوصية وراحة تامة',
          description: 'بيئة استوديو مُهيّأة لاستقبال الأمهات والمواليد والعائلات بكل هدوء وخصوصية.',
        },
        {
          title: 'توجيه فني متكامل',
          description: 'عناية بالإضاءة، الخامات الطبيعية، والألوان المتناغمة قبل وأثناء الجلسة.',
        },
        {
          title: 'صورة تعبّر عن الهوية',
          description: 'سواء كانت لذكرى عائلية أو لحملة تجارية، نصمم كل لقطة لتعكس قصتك الخاصة.',
        },
      ],
    },
    categoryPage: {
      backToCollections: 'العودة إلى جميع الخدمات',
      galleryHeading: 'نماذج العرض لهذه المجموعة',
      inquireWhatsapp: 'استفسري عن هذه الفئة عبر واتساب',
      bookModalCta: 'ابدئي طلب حجز',
    },
    footer: {
      statement:
        'استوديو تصوير فني متخصص في أبها منذ ٢٠١٨، يجمع بين دفء التصوير العائلي وأناقة التصوير التجاري.',
      navigationTitle: 'التنقل',
      collectionsTitle: 'خدمات التصوير',
      connectTitle: 'التواصل والروابط',
      privacyTitle: 'الخصوصية والاستخدام',
      privacyText:
        'يُستخدم هذا الموقع لعرض أعمال الاستوديو وتنسيق استفسارات الحجز عبر واتساب بموافقة العميل الصريحة.',
      copyright: 'جميع الحقوق محفوظة لـ استوديو عدسة سوما (Lens Soma Studio).',
    },
    sticky: {
      whatsappAria: 'التواصل السريع عبر واتساب',
      bookSession: 'احجزي جلستك',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      photography: 'Photography',
      portfolio: 'Portfolio',
      packages: 'Packages',
      contact: 'Contact',
      bookSession: 'Book a Session',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      label: 'FINE ART PHOTOGRAPHY · ABHA · EST. 2018',
      headline: 'Some Moments Deserve Forever.',
      subtitle:
        "Capturing the beauty of life's most precious moments, with love, artistry and timeless elegance.",
      primaryCta: 'Book Your Session',
      secondaryCta: 'Explore Our Work',
      scrollHint: 'Scroll to explore',
      slideLabel: 'Editorial hero frame',
    },
    intro: {
      kicker: 'THE ART OF PRESERVING MEMORIES',
      headline: 'More Than Photographs. Memories for a Lifetime.',
      body1:
        "Since 2018, Lens Soma Studio has been dedicated to preserving life's most meaningful moments. Based in Abha, we specialize in newborn, children and family photography, bringing artistry, warmth and attention to detail into every frame.",
      body2:
        'Our creative photography also extends to beauty, food and brands, helping businesses tell their stories through distinctive visual imagery.',
      estLabel: 'EST. 2018 · ABHA',
      aboutLink: 'Discover Our Story',
    },
    collections: {
      kicker: 'PHOTOGRAPHY COLLECTIONS',
      headline: 'A Dedicated Lens for Every Chapter',
      subtitle:
        'Six curated photography disciplines uniting intimate family portraiture with refined commercial storytelling.',
      exploreBtn: 'Explore Collection',
      bookCategoryBtn: 'Inquire on WhatsApp',
      previewBadge: 'Demo Editorial Imagery · Prepared for Studio Originals',
    },
    portfolio: {
      kicker: 'CURATED ARCHIVE',
      headline: 'Through Our Lens',
      subtitle:
        'A visual study in natural window light, quiet organic textures, and timeless Saudi editorial restraint.',
      demoNote:
        'Note: Preview frames currently displayed are designated demo editorial studies ready to be replaced with approved studio shoots.',
      filters: {
        all: 'All',
        newborn: 'Newborn',
        children: 'Children',
        family: 'Family',
        beauty: 'Beauty',
        food: 'Food',
        brands: 'Brands',
      },
      viewAllLink: 'View Full Portfolio',
      lightbox: {
        close: 'Close lightbox',
        previous: 'Previous photograph',
        next: 'Next photograph',
        counterOf: 'of',
      },
    },
    experiences: {
      kicker: 'TWO WORLDS OF STORYTELLING',
      personal: {
        eyebrow: 'Personal & Family',
        title: 'For Your Most Precious Moments',
        description:
          'Gentle, unhurried studio sessions crafted around newborn calm, childhood wonder, and family connection.',
        categoriesList: 'Newborn · Children · Family',
        cta: 'Inquire About a Family Session',
      },
      commercial: {
        eyebrow: 'Commercial & Editorial',
        title: 'For Brands With a Story to Tell',
        description:
          'Elevated visual direction for cosmetic houses, culinary venues, and businesses seeking quiet luxury imagery.',
        categoriesList: 'Beauty · Food · Brand & Product',
        cta: 'Inquire About Commercial Shoots',
      },
    },
    journey: {
      kicker: 'THE PHOTOGRAPHY EXPERIENCE',
      headline: 'Thoughtfully Guided from First Inquiry',
      steps: [
        {
          number: '01',
          title: 'Get in Touch',
          description:
            'Share the type of session you have in mind through our inquiry form or direct WhatsApp conversation.',
        },
        {
          number: '02',
          title: 'Plan Your Session',
          description:
            'We coordinate your preferred date and guide wardrobe tones and visual direction to match your story.',
        },
        {
          number: '03',
          title: 'Capture the Moment',
          description:
            'Inside our calm Abha studio, every frame is composed with soft natural light and attentive care.',
        },
        {
          number: '04',
          title: 'Cherish Your Memories',
          description:
            'Each selected photograph is carefully finished into timeless artwork meant to live with you.',
        },
      ],
    },
    packages: {
      kicker: 'SESSION CATALOGUE',
      headline: 'Photography Packages',
      subtitle:
        'Package details and current pricing are shared directly through our studio concierge and official WhatsApp catalogue.',
      inquirePrice: 'Inquire for Pricing',
      viewCatalogueBtn: 'View WhatsApp Catalogue',
      inquireCategoryBtn: 'Inquire via WhatsApp',
      bookInquiryBtn: 'Request Booking',
      durationLabel: 'Session Duration',
      editedLabel: 'Edited Photographs',
      inclusionsLabel: 'Inclusions',
      addOnsLabel: 'Optional Add-ons',
      sarSuffix: 'SAR',
      transparencyNote:
        'Specific package inclusions and rates are provided directly upon inquiry with the studio.',
    },
    wedding: {
      kicker: 'WEDDING ARCHIVE',
      headline: 'A Celebration of Love',
      description:
        'Explore our dedicated wedding photography showcase on the separate Lens Soma Wedding Instagram account.',
      cta: 'Visit Lens Soma Wedding on Instagram',
    },
    social: {
      kicker: 'OUR WORLD',
      headline: 'A Little More of Our World',
      instagramBtn: 'Follow Us on Instagram',
      tiktokBtn: 'Explore TikTok',
      snapchatBtn: 'Follow on Snapchat',
      snapchatHandleLabel: 'Snapchat: lens_soma',
    },
    contact: {
      kicker: 'CONTACT THE STUDIO',
      headline: "Let's Create Something Beautiful Together.",
      cityLabel: 'Abha, Saudi Arabia',
      whatsappLabel: 'Studio WhatsApp',
      whatsappBtn: 'Message on WhatsApp',
      callBtn: 'Call Studio',
      instagramBtn: 'Studio Instagram',
      allLinksBtn: 'Official Social Links',
      bookingBtn: 'Open Booking Inquiry',
      locationNote:
        'Located in Abha, Saudi Arabia. Exact studio directions are shared directly upon session confirmation.',
    },
    booking: {
      title: 'Session Booking Inquiry',
      subtitle: 'Lens Soma Studio · Abha',
      close: 'Close booking dialog',
      stepOf: 'Step',
      step1Title: 'Select Photography Type',
      step2Title: 'Preferred Date & Time',
      step3Title: 'Contact Information',
      nextBtn: 'Continue',
      backBtn: 'Back',
      submitBtn: 'Prepare WhatsApp Inquiry',
      confirmationNotice:
        'Please note: Submitting this form sends an inquiry to the studio. All sessions remain subject to studio confirmation.',
      availabilityNotice:
        'Selected dates and time windows indicate your preference rather than live confirmed availability.',
      saudiTimeNote: 'Dates are validated against Saudi Arabia local time (Asia/Riyadh).',
      fields: {
        service: 'Photography Service',
        preferredDate: 'Preferred Date',
        preferredTime: 'Preferred Time',
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g. Noura Al-Qahtani',
        mobile: 'Mobile Number',
        mobilePlaceholder: '05XXXXXXXX or +9665XXXXXXXX',
        notes: 'Additional Notes',
        notesPlaceholder: 'Share child age, vision, brand goals, or any notes...',
        consent:
          'I consent to sharing the details entered above with Lens Soma Studio via WhatsApp to coordinate my inquiry.',
      },
      timeOptions: {
        morning: 'Morning',
        afternoon: 'Afternoon',
        evening: 'Evening',
        flexible: 'Flexible with Studio Schedule',
      },
      errors: {
        selectService: 'Please select a photography service to continue.',
        selectDate: 'Please choose your preferred date.',
        pastDate: 'Past dates cannot be selected. Please choose today or a future date.',
        selectTime: 'Please select a preferred time window.',
        enterName: 'Please enter your full name.',
        invalidPhone: 'Please enter a valid mobile number.',
        requireConsent: 'Please confirm your consent to share these details via WhatsApp.',
      },
      readyTitle: 'Your WhatsApp Inquiry Is Ready',
      readyDesc:
        'Select the button below to open WhatsApp with your formatted session inquiry ready to send to the studio.',
      openWhatsAppBtn: 'Send via WhatsApp',
      editDetailsBtn: 'Edit Details',
    },
    aboutPage: {
      kicker: 'ABOUT THE STUDIO',
      headline: 'Rooted in Abha Since 2018',
      lead: 'Lens Soma Studio is a pioneering specialist photography house in southern Saudi Arabia dedicated to quiet luxury and emotional storytelling.',
      storyTitle: 'Crafted with Warmth & Precision',
      storyP1:
        'Founded in Abha in 2018, Lens Soma Studio began with a devotion to preserving the fleeting beauty of newborns, childhood, and family togetherness through honest light and understated styling.',
      storyP2:
        'Alongside our family portraiture, we partner with discerning beauty brands, restaurants, cafés, and businesses across the region to craft refined commercial imagery.',
      pillarsTitle: 'Our Studio Principles',
      pillars: [
        {
          title: 'Intimate Comfort & Privacy',
          description:
            'A serene studio environment thoughtfully prepared for expecting mothers, newborns, and families.',
        },
        {
          title: 'Artisanal Visual Direction',
          description:
            'Every session is guided by balanced daylight, natural textures, and timeless tonal harmony.',
        },
        {
          title: 'Story-First Portraiture',
          description:
            'Whether preserving a family milestone or elevating a product line, authenticity leads every frame.',
        },
      ],
    },
    categoryPage: {
      backToCollections: 'Back to All Collections',
      galleryHeading: 'Collection Preview Frames',
      inquireWhatsapp: 'Inquire About This Collection',
      bookModalCta: 'Start Booking Inquiry',
    },
    footer: {
      statement:
        'A specialist fine-art photography studio in Abha since 2018, uniting intimate family portraiture with refined commercial imagery.',
      navigationTitle: 'Navigation',
      collectionsTitle: 'Photography',
      connectTitle: 'Connect',
      privacyTitle: 'Privacy Notice',
      privacyText:
        'This website showcases studio services and formats booking inquiries for direct WhatsApp communication with your consent.',
      copyright: 'Lens Soma Studio. All rights reserved.',
    },
    sticky: {
      whatsappAria: 'Chat with Lens Soma Studio on WhatsApp',
      bookSession: 'Book a Session',
    },
  },
};
