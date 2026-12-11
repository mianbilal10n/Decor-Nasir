export type Language = 'en' | 'ur';

export interface BilingualText {
  en: string;
  ur: string;
}

export interface ServiceItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  image: string | null;
  imageAlt: BilingualText;
  whatsappMessage: string;
  /** Core services are featured with full visual cards; additional services remain editable and can be toggled/published by the owner */
  isFeatured: boolean;
  published: boolean;
}

export interface CollectionItem {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  image: string;
  imageAlt: BilingualText;
  whatsappMessage: string;
}

export type PortfolioCategoryKey =
  | 'all'
  | 'wedding-stages'
  | 'mehndi-mayun'
  | 'nikkah'
  | 'barat-walima'
  | 'engagement'
  | 'entrance'
  | 'floral'
  | 'birthdays'
  | 'other';

export interface PortfolioItem {
  id: string;
  image: string;
  title: BilingualText;
  description: BilingualText;
  categories: Exclude<PortfolioCategoryKey, 'all'>[];
  aspect: 'landscape' | 'portrait';
}

export interface BeforeAfterPair {
  id: string;
  title: BilingualText;
  description: BilingualText;
  beforeImage: string;
  afterImage: string;
  beforeLabel: BilingualText;
  afterLabel: BilingualText;
}

export interface TestimonialItem {
  id: string;
  displayName: string;
  eventType: BilingualText;
  review: string;
  rating?: number;
  photo?: string;
}

export interface FAQItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: BilingualText;
}

export const BusinessConfig = {
  businessName: 'Decor By Nasir',
  category: {
    en: 'Event Decorator & Event Planner',
    ur: 'ایونٹ ڈیکوریٹر اور ایونٹ پلانر',
  },
  ownerName: 'Zaid',
  phoneDisplay: '0300 1616125',
  whatsappDisplay: '+92 300 1616125',
  whatsappNumber: '923001616125',
  whatsappUrl: 'https://wa.me/923001616125',
  telUrl: 'tel:+923001616125',
  city: {
    en: 'Multan, Pakistan',
    ur: 'ملتان، پاکستان',
  },
  serviceArea: {
    en: 'All over Multan',
    ur: 'پورے ملتان میں',
  },
  workingHours: {
    en: '24/7',
    ur: '24/7 دستیاب',
  },
  social: {
    instagram: 'https://www.instagram.com/decorby_nasir?knvt=Y2R6dHJ1M3ZkZTht',
    tiktok: 'https://vm.tiktok.com/ZS953Rb6YAUg1-r0OZs/',
    facebook: null as string | null,
  },
  // Editable unprovided fields — keep null until confirmed by business owner
  email: null as string | null,
  streetAddress: null as string | null,
  googleMapsUrl: null as string | null,

  whatsappPresets: {
    general:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about event decoration in Multan.',
    weddingStage:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Wedding Stage Decoration in Multan.',
    mehndi:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Mehndi Decoration in Multan.',
    mayun:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Mayun Decoration in Multan.',
    nikkah:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Nikkah Decoration in Multan.',
    walima:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Walima Decoration in Multan.',
    barat:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Barat Decoration in Multan.',
    engagement:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Engagement Decoration in Multan.',
    entrance:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Wedding Entrance Decoration in Multan.',
    floral:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Floral Decoration in Multan.',
    birthday:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Birthday Decoration in Multan.',
    homeEvent:
      'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Home Event Decoration in Multan.',
  },

  heroSlides: [
    {
      id: 'hero-1',
      image: '/assets/portfolio/royal-mughal-arch-wedding-stage.webp',
      alt: {
        en: 'Hand-painted Mughal arch wedding stage with crystal chandeliers and floral arrangements by Decor By Nasir in Multan',
        ur: 'ملتان میں ڈیکور بائی ناصر کی جانب سے کرسٹل فانوس اور پھولوں سے سجایا گیا شاہی محرابی شادی اسٹیج',
      },
    },
    {
      id: 'hero-2',
      image: '/assets/portfolio/ivory-carved-arch-crystal-stage-night.webp',
      alt: {
        en: 'Evening ivory carved arch wedding stage beneath shimmering crystal canopy drapes by Decor By Nasir',
        ur: 'ڈیکور بائی ناصر کا رات کے وقت جگمگاتے کرسٹل فانوسوں کے ساتھ سفید نقش و نگار والا شادی اسٹیج',
      },
    },
    {
      id: 'hero-3',
      image: '/assets/portfolio/crimson-draped-crystal-aisle-pavilion.webp',
      alt: {
        en: 'Grand wedding pavilion aisle with deep crimson drapes, tiered crystal chandeliers and floral consoles in Multan',
        ur: 'ڈیکور بائی ناصر کی جانب سے شاندار مخملی پردوں اور فانوسوں سے سجایا گیا شادی کا پویلین راستہ',
      },
    },
    {
      id: 'hero-4',
      image: '/assets/portfolio/classical-column-floral-garden-stage.webp',
      alt: {
        en: 'Classical column wedding stage framed by lush blush and ivory garden florals by Decor By Nasir',
        ur: 'کلاسیکی ستونوں اور تازہ پھولوں کی خوبصورت آرائش سے مزین شادی اسٹیج',
      },
    },
  ] as HeroSlide[],

  aboutImage: '/assets/portfolio/ivory-draped-grand-chandelier-stage.webp',

  services: [
    {
      id: 'wedding-stage',
      title: { en: 'Wedding Stage Decoration', ur: 'ویڈنگ اسٹیج ڈیکوریشن' },
      description: {
        en: 'Create a beautiful focal point for your wedding celebration with thoughtfully styled stage decoration, elegant backdrops and carefully selected decorative details.',
        ur: 'خوبصورت بیک ڈراپس، کرسٹل فانوس اور نفیس آرائشی تفصیلات کے ساتھ اپنی شادی کی تقریب کا ایک دلکش مرکزی اسٹیج تیار کروائیں۔',
      },
      image: '/assets/portfolio/royal-mughal-arch-wedding-stage.webp',
      imageAlt: {
        en: 'Wedding Stage Decoration by Decor By Nasir in Multan',
        ur: 'ڈیکور بائی ناصر ملتان کا ویڈنگ اسٹیج ڈیکور',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Wedding Stage Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'mehndi',
      title: { en: 'Mehndi Decoration', ur: 'مہندی ڈیکوریشن' },
      description: {
        en: 'Bring traditional celebrations to life with vibrant decorative concepts, lush backdrops, floral details and festive styling.',
        ur: 'روایتی مہندی کی تقریب کو دلکش رنگوں، خوبصورت بیک ڈراپس، تازہ پھولوں اور تہواری انداز سے یادگار بنائیں۔',
      },
      image: '/assets/portfolio/emerald-teal-mehndi-stage-floral-floor.webp',
      imageAlt: {
        en: 'Mehndi Decoration setup with emerald drapes and floral floor by Decor By Nasir',
        ur: 'ڈیکور بائی ناصر کا مہندی اسٹیج اور رنگین فلوور سیٹ اپ',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Mehndi Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'mayun',
      title: { en: 'Mayun Decoration', ur: 'مایوں ڈیکوریشن' },
      description: {
        en: 'Create a beautiful traditional Mayun atmosphere with festive styling, botanical elements and personalized details.',
        ur: 'خوبصورت روایتی مایوں کی تقریب کے لیے تہواری سجاوٹ، سبز و پھولوں کے عناصر اور منفرد انداز۔',
      },
      image: '/assets/portfolio/emerald-botanical-arch-wedding-stage.webp',
      imageAlt: {
        en: 'Traditional Mayun Decoration with greenery and floral arches in Multan',
        ur: 'ملتان میں مایوں کی تقریب کے لیے سرسبز اور پھولوں کی سجاوٹ',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Mayun Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'nikkah',
      title: { en: 'Nikkah Decoration', ur: 'نکاح ڈیکوریشن' },
      description: {
        en: 'Celebrate your sacred moment in a graceful setting with elegant white and ivory decoration, refined details and a serene atmosphere.',
        ur: 'اپنے نکاح کی بابرکت تقریب کو سفید و آئیوری پھولوں، نفیس پردوں اور پرسکون ماحول کے ساتھ یادگار بنائیں۔',
      },
      image: '/assets/portfolio/outdoor-garden-white-floral-nikkah-stage.webp',
      imageAlt: {
        en: 'Outdoor daytime Nikkah stage with sheer white drapes and floral backdrop',
        ur: 'کھلی فضا میں سفید پردوں اور پھولوں سے سجایا گیا نکاح اسٹیج',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Nikkah Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'barat',
      title: { en: 'Barat Decoration', ur: 'بارات ڈیکوریشن' },
      description: {
        en: 'Design a majestic Barat ambiance featuring grand aisle styling, rich velvet drapes, crystal chandeliers and regal stage seating.',
        ur: 'شاندار بارات کے لیے شاہانہ راستے، مخملی پردے، کرسٹل فانوس اور باوقار اسٹیج کی سجاوٹ۔',
      },
      image: '/assets/portfolio/crimson-draped-crystal-aisle-pavilion.webp',
      imageAlt: {
        en: 'Grand Barat pavilion with crimson drapes and chandeliers in Multan',
        ur: 'بارات کی تقریب کے لیے مخملی پردوں اور فانوسوں کی شاندار سجاوٹ',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Barat Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'walima',
      title: { en: 'Walima Decoration', ur: 'ولیمہ ڈیکوریشن' },
      description: {
        en: 'Create a sophisticated reception setting with refined ivory stage styling, delicate floral arrangements and coordinated lighting details.',
        ur: 'ولیمہ کی تقریب کے لیے نفیس آئیوری اسٹیج، متوازن پھولوں کی آرائش اور دلکش روشنیوں کا اہتمام۔',
      },
      image: '/assets/portfolio/ivory-carved-arch-crystal-stage-night.webp',
      imageAlt: {
        en: 'Walima reception stage with ivory arches and crystal canopy in Multan',
        ur: 'ولیمہ کے استقبالیہ کے لیے کرسٹل اور آئیوری محرابی اسٹیج',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Walima Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'engagement',
      title: { en: 'Engagement Decoration', ur: 'منگنی ڈیکوریشن' },
      description: {
        en: 'Celebrate the beginning of a new journey with a beautifully styled engagement setup tailored around your family occasion.',
        ur: 'نئے سفر کے آغاز کو اپنے خاندان کے ذوق کے مطابق خوبصورت منگنی کے سیٹ اپ کے ساتھ منائیں۔',
      },
      image: '/assets/portfolio/courtyard-arch-pink-floral-lounge-stage.webp',
      imageAlt: {
        en: 'Intimate courtyard engagement floral lounge decoration by Decor By Nasir',
        ur: 'منگنی کی تقریب کے لیے گلابی اور سفید پھولوں کی خوبصورت آرائش',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Engagement Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'wedding-entrance',
      title: { en: 'Wedding Entrance Decoration', ur: 'ویڈنگ اینٹرنس ڈیکوریشن' },
      description: {
        en: 'Welcome your guests with a memorable entrance walkway featuring floral pedestals, candlelight and draped chandelier canopies.',
        ur: 'مہمانوں کا استقبال پھولوں، شمعوں اور خوبصورت فانوسوں سے سجے دلکش داخلی راستے سے کریں۔',
      },
      image: '/assets/portfolio/champagne-draped-outdoor-entrance-walkway.webp',
      imageAlt: {
        en: 'Champagne draped wedding entrance walkway with floral pedestals',
        ur: 'شادی کی تقریب کا خوبصورت داخلی راستہ اور پھولوں کی آرائش',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Wedding Entrance Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'floral',
      title: { en: 'Floral Decoration', ur: 'فلورل ڈیکوریشن' },
      description: {
        en: 'Add natural beauty and timeless grace to your celebration with thoughtfully composed floral arches, borders and centerpiece arrangements.',
        ur: 'تقریب میں تازگی اور حسن بکھیرنے کے لیے خوبصورت پھولوں کے محراب، کنارے اور سینٹر پیسز کی ترتیب۔',
      },
      image: '/assets/portfolio/classical-column-floral-garden-stage.webp',
      imageAlt: {
        en: 'Lush pastel and ivory floral stage arrangement by Decor By Nasir',
        ur: 'تازہ اور رنگین پھولوں کی دلکش اسٹیج آرائش',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Floral Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'home-event',
      title: { en: 'Home Event Decoration', ur: 'ہوم ایونٹ ڈیکوریشن' },
      description: {
        en: 'Transform your courtyard, lawn or home into an inviting celebration space with thoughtful decoration for family occasions and intimate gatherings.',
        ur: 'اپنے گھر، صحن یا لان کو گھریلو تقریبات اور خاندانی محفلوں کے لیے خوبصورت سجاوٹ سے آراستہ کریں۔',
      },
      image: '/assets/portfolio/heritage-brick-courtyard-tree-chandeliers.webp',
      imageAlt: {
        en: 'Home courtyard event decorated with tree-hung chandeliers and floral accents',
        ur: 'گھر کے صحن میں درختوں پر لٹکتے فانوس اور تقریب کی سجاوٹ',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Home Event Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'birthday',
      title: { en: 'Birthday Decoration', ur: 'برتھ ڈے ڈیکوریشن' },
      description: {
        en: 'Make birthdays memorable with customized decoration concepts, tasteful backdrops and celebration styling for family gatherings.',
        ur: 'سالگرہ کی تقریب کو منفرد تھیم، خوبصورت بیک ڈراپس اور دلکش سجاوٹ کے ساتھ یادگار بنائیں۔',
      },
      image: '/assets/portfolio/evening-fountain-candle-garden-entrance.webp',
      imageAlt: {
        en: 'Evening garden celebration lighting and floral styling by Decor By Nasir',
        ur: 'تقریب کے لیے شام کی روشنیوں اور پھولوں کی خوبصورت سجاوٹ',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Birthday Decoration in Multan.',
      isFeatured: true,
      published: true,
    },
    {
      id: 'complete-planning',
      title: { en: 'Complete Wedding Event Planning', ur: 'مکمل شادی ایونٹ پلاننگ' },
      description: {
        en: 'Coordinate stage design, entrance pathways, floral styling and venue atmosphere seamlessly from concept discussion to celebration day.',
        ur: 'شادی کے اسٹیج، داخلی راستے، پھولوں کی آرائش اور پورے وینیو کے ماحول کی مربوط منصوبہ بندی اور سجاوٹ۔',
      },
      image: '/assets/portfolio/coral-rose-wall-crane-wedding-aisle.webp',
      imageAlt: {
        en: 'Complete wedding aisle and floral wall venue styling by Decor By Nasir',
        ur: 'مکمل شادی وینیو کی ہم آہنگ سجاوٹ اور اسٹیج ڈیزائن',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Complete Wedding Event Planning in Multan.',
      isFeatured: true,
      published: true,
    },
    // Additional customizable celebration services (editable via config)
    {
      id: 'bridal-shower',
      title: { en: 'Bridal Shower Decoration', ur: 'برائیڈل شاور ڈیکوریشن' },
      description: {
        en: 'Soft floral backdrops, intimate lounge seating and delicate table styling for warm pre-wedding gatherings.',
        ur: 'برائیڈل شاور کے لیے نازک پھولوں، خوبصورت بیٹھک اور نفیس میزوں کی آرائش۔',
      },
      image: null,
      imageAlt: { en: 'Bridal Shower Decoration in Multan', ur: 'برائیڈل شاور ڈیکوریشن ملتان' },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Bridal Shower Decoration in Multan.',
      isFeatured: false,
      published: true,
    },
    {
      id: 'baby-shower',
      title: { en: 'Baby Shower Decoration', ur: 'بے بی شاور ڈیکوریشن' },
      description: {
        en: 'Thoughtful pastel backdrops and welcoming floral accents crafted for joyful family milestones at home or a venue.',
        ur: 'خاندانی خوشیوں کے موقع پر نرم رنگوں اور پھولوں کے ساتھ دلکش بے بی شاور سجاوٹ۔',
      },
      image: null,
      imageAlt: { en: 'Baby Shower Decoration in Multan', ur: 'بے بی شاور ڈیکوریشن ملتان' },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Baby Shower Decoration in Multan.',
      isFeatured: false,
      published: true,
    },
    {
      id: 'anniversary',
      title: { en: 'Anniversary Decoration', ur: 'سالگرہ شادی ڈیکوریشن' },
      description: {
        en: 'Candlelit floral styling and refined seating arrangements designed to honor cherished wedding anniversaries.',
        ur: 'شادی کی سالگرہ کے موقع پر شمعوں اور پھولوں سے مزین پروقار اور رومانوی سجاوٹ۔',
      },
      image: null,
      imageAlt: { en: 'Anniversary Decoration in Multan', ur: 'شادی کی سالگرہ کی سجاوٹ' },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Anniversary Decoration in Multan.',
      isFeatured: false,
      published: true,
    },
    {
      id: 'customized-event',
      title: { en: 'Customized Event Decoration', ur: 'کسٹمائزڈ ایونٹ ڈیکوریشن' },
      description: {
        en: 'Bespoke venue styling tailored to your inspiration photographs, color palette and celebration vision.',
        ur: 'آپ کی پسندیدہ تصاویر، رنگوں اور تقریب کے تصور کے عین مطابق منفرد اور ذاتی سجاوٹ۔',
      },
      image: null,
      imageAlt: { en: 'Customized Event Decoration in Multan', ur: 'کسٹمائزڈ ایونٹ ڈیکوریشن' },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Customized Event Decoration in Multan.',
      isFeatured: false,
      published: true,
    },
    {
      id: 'wedding-styling',
      title: { en: 'Wedding Event Styling', ur: 'ویڈنگ ایونٹ اسٹائلنگ' },
      description: {
        en: 'Cohesive aesthetic direction across drapes, chandeliers, aisle runners, table linens and floral accents.',
        ur: 'پردوں، فانوسوں، گزرگاہ، میزوں اور پھولوں کے درمیان مکمل جمالیاتی ہم آہنگی۔',
      },
      image: null,
      imageAlt: { en: 'Wedding Event Styling in Multan', ur: 'ویڈنگ ایونٹ اسٹائلنگ' },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Wedding Event Styling in Multan.',
      isFeatured: false,
      published: true,
    },
    {
      id: 'family-celebration',
      title: { en: 'Family Celebration Decoration', ur: 'فیملی سیلیبریشن ڈیکوریشن' },
      description: {
        en: 'Graceful setups for dholkis, family dinners, milestone welcomes and special gatherings across Multan.',
        ur: 'ڈھولکی، خاندانی عشائیہ اور دیگر خاص گھریلو تقریبات کے لیے دلکش سجاوٹ۔',
      },
      image: null,
      imageAlt: { en: 'Family Celebration Decoration in Multan', ur: 'فیملی سیلیبریشن ڈیکوریشن' },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I would like to inquire about Family Celebration Decoration in Multan.',
      isFeatured: false,
      published: true,
    },
  ] as ServiceItem[],

  collections: [
    {
      id: 'royal-wedding-elegance',
      title: { en: 'Royal Wedding Elegance', ur: 'شاہی ویڈنگ ایلیگنس' },
      subtitle: { en: 'Architectural Arches & Grand Chandeliers', ur: 'شاندار محرابیں اور کرسٹل فانوس' },
      description: {
        en: 'Hand-carved ivory and heritage backdrops illuminated by tiered crystal chandeliers, warm candlelight and stately floral compositions.',
        ur: 'نفیس نقش و نگار والے بیک ڈراپس، کثیر القطار کرسٹل فانوس، شمعوں کی روشنی اور شاہانہ پھولوں کا حسین امتزاج۔',
      },
      image: '/assets/portfolio/royal-mughal-arch-wedding-stage.webp',
      imageAlt: {
        en: 'Royal Wedding Elegance collection stage style by Decor By Nasir',
        ur: 'ڈیکور بائی ناصر کا شاہی ویڈنگ ایلیگنس اسٹائل',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I am interested in the Royal Wedding Elegance style direction for my event in Multan.',
    },
    {
      id: 'traditional-pakistani',
      title: { en: 'Traditional Pakistani Celebration', ur: 'روایتی پاکستانی تقریب' },
      subtitle: { en: 'Festive Foliage, Mogra & Rich Draping', ur: 'روایتی رنگ، موتیے کی لڑیاں اور مخملی پردے' },
      description: {
        en: 'Celebratory Mehndi and Mayun aesthetics layered with hanging white jasmine strands, emerald tones, painted floors and vibrant floral warmth.',
        ur: 'مہندی اور مایوں کی روایتی رونقیں، موتیے کی لٹکتی لڑیاں، سبز مخملی پردے اور خوبصورت ڈیزائن والا فلور۔',
      },
      image: '/assets/portfolio/emerald-teal-mehndi-stage-floral-floor.webp',
      imageAlt: {
        en: 'Traditional Pakistani Celebration Mehndi style by Decor By Nasir',
        ur: 'روایتی پاکستانی مہندی اور مایوں اسٹائل',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I am interested in the Traditional Pakistani Celebration style direction for my event in Multan.',
    },
    {
      id: 'floral-romance',
      title: { en: 'Floral Romance', ur: 'فلورل رومانس' },
      subtitle: { en: 'Lush Garden Walls & Soft Botanicals', ur: 'تازہ پھولوں کی دیواریں اور باغیچہ انداز' },
      description: {
        en: 'Abundant roses, greenery and sculptural floral borders surrounding serene seating for daytime Nikkahs, courtyards and garden receptions.',
        ur: 'گلاب اور تازہ پتیوں کی بھرپور سجاوٹ جو دن کے نکاح، صحن کی تقریب اور گارڈن استقبالیہ کو نکھارتی ہے۔',
      },
      image: '/assets/portfolio/classical-column-floral-garden-stage.webp',
      imageAlt: {
        en: 'Floral Romance garden stage direction by Decor By Nasir',
        ur: 'فلورل رومانس باغیچہ اسٹیج اسٹائل',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I am interested in the Floral Romance style direction for my event in Multan.',
    },
    {
      id: 'modern-luxury',
      title: { en: 'Modern Luxury', ur: 'ماڈرن لگژری' },
      subtitle: { en: 'Minimalist Pleats, Monochrome & Crystal', ur: 'نفیس چنٹ دار پردے اور جدید کرسٹل آرائش' },
      description: {
        en: 'Clean architectural symmetry, sweeping champagne and ivory drapery, dramatic ceiling canopies and understated contemporary floral runners.',
        ur: 'جدید ہم آہنگی، خوبصورت شیمپین و آئیوری پردے، شاندار چھت کی آرائش اور نفیس پھولوں کی قطاریں۔',
      },
      image: '/assets/portfolio/black-ivory-canopy-blush-rose-aisle.webp',
      imageAlt: {
        en: 'Modern Luxury canopy aisle styling by Decor By Nasir',
        ur: 'ماڈرن لگژری پویلین اور گزرگاہ کی سجاوٹ',
      },
      whatsappMessage:
        'Assalam-o-Alaikum Decor By Nasir! I am interested in the Modern Luxury style direction for my event in Multan.',
    },
  ] as CollectionItem[],

  // 100% genuine client photographs provided for Decor By Nasir
  portfolioItems: [
    {
      id: 'proj-01',
      image: '/assets/portfolio/royal-mughal-arch-wedding-stage.webp',
      title: { en: 'Heritage Arch & Chandelier Stage', ur: 'شاہی محرابی اور کرسٹل فانوس اسٹیج' },
      description: {
        en: 'Intricate hand-painted arched panels, triple crystal chandeliers, suspended floral garlands and a full floral sofa border.',
        ur: 'باریک نقش و نگار والے محرابی پینلز، تین بڑے کرسٹل فانوس اور پھولوں سے سجا ہوا اسٹیج۔',
      },
      categories: ['wedding-stages', 'barat-walima'],
      aspect: 'landscape',
    },
    {
      id: 'proj-02',
      image: '/assets/portfolio/ivory-carved-arch-crystal-stage-night.webp',
      title: { en: 'Evening Carved Ivory Stage & Crystal Canopy', ur: 'رات کا آئیوری محرابی اسٹیج اور کرسٹل چھت' },
      description: {
        en: 'Expansive carved white stage backdrop illuminated under a cascading crystal-strand ceiling and classic cane seating.',
        ur: 'ستاروں جیسی روشنیوں، لٹکتی کرسٹل لڑیوں اور سفید نقش و نگار والے بیک ڈراپ کا حسین منظر۔',
      },
      categories: ['wedding-stages', 'barat-walima'],
      aspect: 'landscape',
    },
    {
      id: 'proj-03',
      image: '/assets/portfolio/ivory-draped-grand-chandelier-stage.webp',
      title: { en: 'Champagne Drape & Tiered Chandelier Hall', ur: 'شیمپین پردے اور شاندار فانوس ہال' },
      description: {
        en: 'Sweeping ivory pleated drapes paired with multi-tier crystal chandeliers, classical busts and rose-lined stage steps.',
        ur: 'لہراتے ہوئے آئیوری پردے، بلند کرسٹل فانوس اور گلابوں سے سجی ہوئی اسٹیج کی سیڑھیاں۔',
      },
      categories: ['barat-walima', 'wedding-stages'],
      aspect: 'portrait',
    },
    {
      id: 'proj-04',
      image: '/assets/portfolio/emerald-teal-mehndi-stage-floral-floor.webp',
      title: { en: 'Emerald & Jasmine Mehndi Stage', ur: 'زمردی سبز اور موتیے کا مہندی اسٹیج' },
      description: {
        en: 'Deep teal drapery, turquoise crystal chandeliers, painted floral dance floor and ceiling Canopy of greenery and white jasmine.',
        ur: 'گہرے سبز و فیروزی پردے، رنگین فانوس، پھولوں والا فلور اور موتیے کی لٹکتی لڑیاں۔',
      },
      categories: ['mehndi-mayun', 'wedding-stages'],
      aspect: 'portrait',
    },
    {
      id: 'proj-05',
      image: '/assets/portfolio/crimson-draped-crystal-aisle-pavilion.webp',
      title: { en: 'Crimson Velvet & Crystal Aisle Pavilion', ur: 'سرخ مخملی پردوں اور فانوسوں کا پویلین' },
      description: {
        en: 'Grand wedding walkway framed by deep crimson curtains, crystal canopies, antique consoles and candle-lit floral arrangements.',
        ur: 'سرخ مخملی پردوں، کرسٹل چھت، شمعوں اور قدیم طرز کے کونسلز سے سجایا گیا شاندار راستہ۔',
      },
      categories: ['barat-walima', 'entrance'],
      aspect: 'landscape',
    },
    {
      id: 'proj-06',
      image: '/assets/portfolio/classical-column-floral-garden-stage.webp',
      title: { en: 'Classical Column & Blush Garden Stage', ur: 'کلاسیکی ستونوں اور پھولوں کا گارڈن اسٹیج' },
      description: {
        en: 'Fluted classical pillars set before a monochrome landscape backdrop, framed by lush blush roses, greenery and black candelabras.',
        ur: 'کلاسیکی ستون، قدرتی منظر والا بیک ڈراپ، تازہ گلابوں کی آرائش اور شمع دان۔',
      },
      categories: ['wedding-stages', 'floral'],
      aspect: 'landscape',
    },
    {
      id: 'proj-07',
      image: '/assets/portfolio/outdoor-garden-white-floral-nikkah-stage.webp',
      title: { en: 'Daylight Garden Nikkah Setup', ur: 'دن کی روشنی میں گارڈن نکاح سیٹ اپ' },
      description: {
        en: 'Open-air lawn stage with flowing sheer ivory overhead drapes, crystal chandelier and a dense white floral backdrop wall.',
        ur: 'کھلے لان میں سفید ملائم پردوں، کرسٹل فانوس اور سفید پھولوں کی دیوار کے ساتھ نکاح کا انتظام۔',
      },
      categories: ['nikkah', 'floral'],
      aspect: 'portrait',
    },
    {
      id: 'proj-08',
      image: '/assets/portfolio/emerald-botanical-arch-wedding-stage.webp',
      title: { en: 'Botanical Emerald & White Rose Stage', ur: 'سرسبز محراب اور سفید گلابوں کا اسٹیج' },
      description: {
        en: 'Verdant green panels with illustrated arched niches, floral columns and draped ceiling swags dotted with fresh greenery.',
        ur: 'سبز پینلز، پھولوں سے لپٹے ستون اور چھت پر سفید و سبز آرائشی چادریں۔',
      },
      categories: ['wedding-stages', 'mehndi-mayun'],
      aspect: 'landscape',
    },
    {
      id: 'proj-09',
      image: '/assets/portfolio/champagne-draped-outdoor-entrance-walkway.webp',
      title: { en: 'Champagne Gold Marquee Walkway', ur: 'شیمپین گولڈ داخلی گزرگاہ' },
      description: {
        en: 'Sunlit outdoor aisle under champagne-gold draped canopies, crystal chandeliers and elevated white rose pedestals.',
        ur: 'سنہری پردوں، کرسٹل فانوسوں اور سفید گلابوں کے گلدستوں سے سجا ہوا خوبصورت داخلی راستہ۔',
      },
      categories: ['entrance', 'barat-walima'],
      aspect: 'portrait',
    },
    {
      id: 'proj-10',
      image: '/assets/portfolio/coral-rose-wall-crane-wedding-aisle.webp',
      title: { en: 'Coral Floral Wall & Sculptural Aisle', ur: 'مرجانی پھولوں کی دیوار اور شاندار گزرگاہ' },
      description: {
        en: 'Textured coral floral wall stage with white crane accents, overhead chandeliers and a candle-lit rose walkway.',
        ur: 'مرجانی رنگ کے پھولوں کی دیوار، سفید مجسمے، کرسٹل فانوس اور شمعوں سے روشن راستہ۔',
      },
      categories: ['wedding-stages', 'floral'],
      aspect: 'portrait',
    },
    {
      id: 'proj-11',
      image: '/assets/portfolio/black-ivory-canopy-blush-rose-aisle.webp',
      title: { en: 'Grand Striped Canopy & Blush Rose Aisle', ur: 'شاندار چھت اور گلابی پھولوں کا راستہ' },
      description: {
        en: 'Circular crystal canopy centerpiece above an ivory walkway lined with blush velvet side tables, pillar candles and fresh roses.',
        ur: 'منفرد دائرہ نما کرسٹل فانوس، گلابی مخملی میزیں، موم بتیاں اور تازہ گلابوں کی قطار۔',
      },
      categories: ['barat-walima', 'entrance'],
      aspect: 'portrait',
    },
    {
      id: 'proj-12',
      image: '/assets/portfolio/evening-fountain-candle-garden-entrance.webp',
      title: { en: 'Garden Fountain & Candle Lattice Entrance', ur: 'فوارے اور شمعوں والا گارڈن داخلی راستہ' },
      description: {
        en: 'Evening welcome walkway centered around a tiered floral fountain, candle-lit greenery arches and hanging crystal chandeliers.',
        ur: 'پھولوں سے سجا سفید فوارہ، شمعوں سے روشن محرابیں اور کرسٹل فانوسوں والا استقبال۔',
      },
      categories: ['entrance', 'floral'],
      aspect: 'portrait',
    },
    {
      id: 'proj-13',
      image: '/assets/portfolio/ivory-carved-stage-detail-chandeliers.webp',
      title: { en: 'Carved Plaster Arch & Warm Candlelight', ur: 'نقش و نگار والا محراب اور مدھم روشنیاں' },
      description: {
        en: 'Detailed view of carved ivory relief panels, mirrored central arch, warm shaded chandeliers and dark wood seating.',
        ur: 'نفیس کندہ کاری والے پینلز، آئینے والا مرکزی محراب اور کلاسیکی فرنیچر۔',
      },
      categories: ['wedding-stages', 'engagement'],
      aspect: 'landscape',
    },
    {
      id: 'proj-14',
      image: '/assets/portfolio/heritage-brick-courtyard-tree-chandeliers.webp',
      title: { en: 'Brick Courtyard & Tree-Hung Chandeliers', ur: 'سرخ اینٹوں کا صحن اور درختوں میں فانوس' },
      description: {
        en: 'Open-air brick courtyard transformed beneath mature trees with suspended crystal chandeliers and hand-painted vintage consoles.',
        ur: 'قدرتی درختوں کی چھاؤں اور سرخ اینٹوں کے صحن میں لٹکتے کرسٹل فانوس اور دیدہ زیب سجاوٹ۔',
      },
      categories: ['floral', 'other'],
      aspect: 'landscape',
    },
    {
      id: 'proj-15',
      image: '/assets/portfolio/courtyard-arch-pink-floral-lounge-stage.webp',
      title: { en: 'Heritage Alcove Floral Lounge', ur: 'روایتی محرابی پھولوں والا لاؤنج' },
      description: {
        en: 'Intimate courtyard arched setting dressed in blush pink and ivory blossoms, tiered chandeliers and warm table lamps.',
        ur: 'گلابی و سفید پھولوں، فانوسوں اور گرم روشنی والے لیمپس سے سجی ہوئی خوبصورت بیٹھک۔',
      },
      categories: ['nikkah', 'engagement'],
      aspect: 'landscape',
    },
  ] as PortfolioItem[],

  // Leave empty until genuine matching before-and-after pairs are supplied by the client.
  // When populated, the BeforeAfterSlider section automatically renders.
  beforeAfterPairs: [] as BeforeAfterPair[],

  // Leave empty until verified customer reviews are supplied by Zaid.
  // Example format:
  // {
  //   id: 'review-1',
  //   displayName: 'Ayesha K.',
  //   eventType: { en: 'Walima Reception · Multan', ur: 'ولیمہ کی تقریب · ملتان' },
  //   review: '...',
  //   rating: 5,
  // }
  testimonials: [] as TestimonialItem[],

  faqs: [
    {
      id: 'faq-1',
      question: {
        en: 'What services does Decor By Nasir provide?',
        ur: 'ڈیکور بائی ناصر کون کون سی سروسز فراہم کرتا ہے؟',
      },
      answer: {
        en: 'Decor By Nasir provides wedding stage decoration, Mehndi and Mayun setups, Nikkah, Barat and Walima arrangements, engagement decoration, entrance styling, floral decoration, birthday decoration, home event setups, and customized event styling.',
        ur: 'ڈیکور بائی ناصر شادی کے اسٹیج، مہندی، مایوں، نکاح، بارات، ولیمہ، منگنی، داخلی راستے، تازہ پھولوں، سالگرہ، گھریلو تقریبات اور کسٹمائزڈ ایونٹ ڈیکوریشن کی خدمات فراہم کرتا ہے۔',
      },
    },
    {
      id: 'faq-2',
      question: {
        en: 'Do you provide wedding stage decoration in Multan?',
        ur: 'کیا آپ ملتان میں ویڈنگ اسٹیج ڈیکوریشن فراہم کرتے ہیں؟',
      },
      answer: {
        en: 'Yes. We provide customized wedding stage decoration across all areas of Multan, suited for wedding halls, marquees, farmhouses, lawns, and home courtyards.',
        ur: 'جی ہاں، ہم پورے ملتان میں شادی ہالز، مارکیز، فارم ہاؤسز، لانز اور گھریلو صحنوں کے لیے ویڈنگ اسٹیج ڈیکوریشن فراہم کرتے ہیں۔',
      },
    },
    {
      id: 'faq-3',
      question: {
        en: 'Can I request customized Mehndi and Mayun decoration?',
        ur: 'کیا میں اپنی پسند کے مطابق مہندی اور مایوں کی سجاوٹ کروا سکتا ہوں؟',
      },
      answer: {
        en: 'Yes. You can discuss your preferred colors, floral details, traditional elements and seating concepts directly with Zaid to create a Mehndi or Mayun setup tailored to your celebration.',
        ur: 'جی ہاں، آپ اپنے پسندیدہ رنگوں، پھولوں اور روایتی انداز کے مطابق مہندی اور مایوں کی سجاوٹ کے لیے براہ راست زید سے مشاورت کر سکتے ہیں۔',
      },
    },
    {
      id: 'faq-4',
      question: {
        en: 'Do you decorate Nikkah and Walima events?',
        ur: 'کیا آپ نکاح اور ولیمہ کی تقریبات کی سجاوٹ کرتے ہیں؟',
      },
      answer: {
        en: 'Yes. We style both intimate and grand Nikkah arrangements as well as sophisticated Walima reception stages, walkways and floral accents.',
        ur: 'جی ہاں، ہم نکاح کی سادہ و پروقار تقریبات اور ولیمہ کے شاندار استقبالیہ اسٹیج اور گزرگاہوں کی سجاوٹ کا مکمل اہتمام کرتے ہیں۔',
      },
    },
    {
      id: 'faq-5',
      question: {
        en: 'Can I share my own decoration inspiration?',
        ur: 'کیا میں اپنی پسند کی ڈیکوریشن کی تصاویر یا آئیڈیاز شیئر کر سکتا ہوں؟',
      },
      answer: {
        en: 'Yes. You can share your inspiration photographs, reference styles or theme ideas directly via WhatsApp so we can discuss how to adapt them for your venue.',
        ur: 'جی ہاں، آپ اپنی پسند کی تصاویر اور آئیڈیاز واٹس ایپ پر شیئر کر سکتے ہیں تاکہ ہم آپ کے وینیو کے مطابق بہترین ترتیب طے کر سکیں۔',
      },
    },
    {
      id: 'faq-6',
      question: {
        en: 'Do you provide home event decoration?',
        ur: 'کیا آپ گھریلو تقریبات کے لیے سجاوٹ فراہم کرتے ہیں؟',
      },
      answer: {
        en: 'Yes. We decorate home courtyards, lawns and indoor family spaces for Nikkah, Mayun, Mehndi, engagement, birthday and intimate family celebrations in Multan.',
        ur: 'جی ہاں، ہم ملتان میں گھروں کے صحن، لان اور اندرونی حصوں میں نکاح، مایوں، مہندی، منگنی، سالگرہ اور دیگر خاندانی تقریبات کی سجاوٹ کرتے ہیں۔',
      },
    },
    {
      id: 'faq-7',
      question: {
        en: 'Which areas do you serve?',
        ur: 'آپ کن علاقوں میں خدمات فراہم کرتے ہیں؟',
      },
      answer: {
        en: 'Decor By Nasir proudly serves customers all over Multan, Pakistan.',
        ur: 'ڈیکور بائی ناصر ملتان، پاکستان کے تمام علاقوں میں اپنی خدمات فراہم کرتا ہے۔',
      },
    },
    {
      id: 'faq-8',
      question: {
        en: 'How can I book Decor By Nasir?',
        ur: 'ڈیکور بائی ناصر کی بکنگ کیسے کروائی جا سکتی ہے؟',
      },
      answer: {
        en: 'Use our WhatsApp inquiry planner on this page or message us directly on +92 300 1616125 (or call 0300 1616125) to discuss your event details and confirm arrangements directly with Zaid.',
        ur: 'بکنگ کے لیے اس ویب سائٹ پر موجود واٹس ایپ انکوائری فارم استعمال کریں یا براہ راست +92 300 1616125 پر واٹس ایپ یا 0300 1616125 پر کال کے ذریعے زید سے رابطہ کریں۔',
      },
    },
    {
      id: 'faq-9',
      question: {
        en: 'How can I discuss my decoration requirements?',
        ur: 'میں اپنی سجاوٹ کی ضروریات پر کیسے بات کر سکتا ہوں؟',
      },
      answer: {
        en: 'We are available 24/7 for inquiries via WhatsApp and phone. Share your event type, venue in Multan, approximate guest gathering and style preferences to begin the conversation.',
        ur: 'ہم واٹس ایپ اور فون کال پر 24/7 دستیاب ہیں۔ گفتگو شروع کرنے کے لیے اپنی تقریب کی نوعیت، ملتان میں مقام اور اپنی پسند کا انداز شیئر کریں۔',
      },
    },
    {
      id: 'faq-10',
      question: {
        en: 'How can I check availability for my event date?',
        ur: 'میں اپنی تقریب کی تاریخ کی دستیابی کیسے معلوم کر سکتا ہوں؟',
      },
      answer: {
        en: 'Send your preferred event date and Multan venue details via WhatsApp at +92 300 1616125 or call 0300 1616125 so Zaid can check date availability for you directly.',
        ur: 'اپنی تقریب کی تاریخ اور ملتان میں وینیو کی تفصیلات +92 300 1616125 پر واٹس ایپ کریں یا 0300 1616125 پر کال کر کے براہ راست تاریخ کی دستیابی معلوم کریں۔',
      },
    },
  ] as FAQItem[],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = message || BusinessConfig.whatsappPresets.general;
  return `${BusinessConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
