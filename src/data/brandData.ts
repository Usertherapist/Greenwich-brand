export type Lang = 'fa' | 'en';

export interface LocalizedText {
  fa: string;
  en: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  tag: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  usage: LocalizedText;
  specs: LocalizedText[];
}

export interface ColorToken {
  name: LocalizedText;
  hex: string;
  role: LocalizedText;
  textDark: boolean;
  cmyk: string;
}

export const NAV_ITEMS: { id: string; label: LocalizedText }[] = [
  { id: 'story', label: { fa: 'داستان برند', en: 'Brand Story' } },
  { id: 'evolution', label: { fa: 'تحول A به B', en: 'Evolution A→B' } },
  { id: 'anatomy', label: { fa: 'آناتومی لوگو', en: 'Logo Anatomy' } },
  { id: 'packaging', label: { fa: 'بسته‌بندی و مهر', en: 'Packaging & Stamps' } },
  { id: 'ambient', label: { fa: 'کمپین محیطی', en: 'Ambient Campaign' } },
  { id: 'system', label: { fa: 'رنگ و UI', en: 'Color & UI' } },
  { id: 'lifestyle', label: { fa: 'عکاسی و موشن', en: 'Lifestyle & Motion' } },
];

export const BRAND_META = {
  name: { fa: 'گرینویچ', en: 'GreenWich' },
  tagline: {
    fa: 'جایی که غذا لبخند به لبتان می‌آورد',
    en: 'Where Food Makes You Smile',
  },
  industry: {
    fa: 'فست‌فود تخصصی با تمرکز بر ساندویچ',
    en: 'Fast Food & Sandwiches',
  },
  version: {
    fa: 'نسخه نهایی تایید شده — Final B',
    en: 'Approved Identity — Final B',
  },
  heroLead: {
    fa: 'سند جامع هویت بصری، داستان طراحی، سیستم بسته‌بندی اقتصادی و کاربردهای محیطی برند گرینویچ.',
    en: 'The complete visual identity system, design evolution, cost-effective stamping packaging, and ambient marketing playbook for GreenWich.',
  },
};

export const STORY_PILLARS: {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
}[] = [
  {
    id: 'no-cliche',
    badge: { fa: '۰۱ / آزادی خلاقانه', en: '01 / Creative Freedom' },
    title: {
      fa: 'بدون کلیشه «سبز» و «نصف‌النهار»',
      en: 'No "Green" or "Prime Meridian" Clichés',
    },
    body: {
      fa: 'برخلاف تصور رایج از نام گرینویچ، هیچ محدودیتی برای استفاده از رنگ سبز یا اشاره به نصف‌النهار مبدأ وجود نداشت. این آزادی مسیر را برای انتخاب زرد اشتهاآور فست‌فود باز کرد.',
      en: 'Contrary to what the name might suggest, there were zero client restrictions requiring green tones or Prime Meridian tropes—unlocking a vibrant, appetite-triggering yellow identity.',
    },
  },
  {
    id: 'integrated-persona',
    badge: { fa: '۰۲ / شخصیت در دل حروف', en: '02 / Integrated Persona' },
    title: {
      fa: 'پرسونای زنده، نه مسکات مجزا',
      en: 'A Living Persona, Not a Separate Mascot',
    },
    body: {
      fa: 'هدف اصلی خلق یک کاراکتر دوست‌داشتنی در دل خود لوگو و لوگوتایپ بود؛ شخصیتی که با حروف ترکیب شده و حس لذت واقعی از غذا خوردن را منتقل کند.',
      en: 'Instead of attaching a standalone mascot, a lively, relatable eating character is embedded directly into the letterforms to radiate the pure joy of a great bite.',
    },
  },
  {
    id: 'freehand',
    badge: { fa: '۰۳ / هندرایتینگ صمیمی', en: '03 / Organic Freehand' },
    title: {
      fa: 'دست‌خط خلاقانه، دور از گریدهای خشک',
      en: 'Expressive Freehand Over Rigid Grids',
    },
    body: {
      fa: 'لوگوی گرینویچ بر اساس گریدهای سخت‌گیرانه هندسی ساخته نشده، بلکه یک دست‌خط آزاد و پویاست که گرما، صمیمیت و انرژی برند را در اولین نگاه منتقل می‌کند.',
      en: 'Rather than rigid geometric rules, the GreenWich logotype is crafted as a creative freehand script—delivering warmth, approachability, and instant street energy.',
    },
  },
];

export const DRAFT_A_STUDIES: {
  id: 'circle' | 'burger' | 'sticker' | 'orange';
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    id: 'circle',
    number: 'A-01',
    title: {
      fa: 'دایره زرد و تایپوی فشرده',
      en: 'Full Yellow Circle & Compact Typo',
    },
    description: {
      fa: 'قرارگیری حروف دست‌نویس درون یک دایره زرد کامل با حس مهر و نشان.',
      en: 'Hand-drawn lettering packed tightly inside a full yellow circle badge.',
    },
  },
  {
    id: 'burger',
    number: 'A-02',
    title: {
      fa: 'اسکیچ فرم همبرگر',
      en: 'Burger Silhouette Form',
    },
    description: {
      fa: 'فشرده‌سازی خطوط به گونه‌ای که ساختار کلی کلمه شبیه یک همبرگر یا ساندویچ دیده شود.',
      en: 'Compressed horizontal strokes shaping the entire wordmark into a stacked burger.',
    },
  },
  {
    id: 'sticker',
    number: 'A-03',
    title: {
      fa: 'استایل استیکر با استروک سفید',
      en: 'White-Outlined Sticker Style',
    },
    description: {
      fa: 'استفاده از حاشیه سفید ضخیم برای جدا کردن تایپو از پس‌زمینه زرد و ایجاد حس برچسب.',
      en: 'Thick white die-cut outline separating the script from the yellow backdrop.',
    },
  },
  {
    id: 'orange',
    number: 'A-04',
    title: {
      fa: 'اتودهای رنگی زرد و نارنجی',
      en: 'Warm Yellow & Orange Studies',
    },
    description: {
      fa: 'آزمایش کنتراست با رنگ‌های گرم اشتهاآور در قالب فرم همبرگر برای افزایش حس گرما.',
      en: 'Testing warm appetizing orange-and-yellow contrast inside the burger silhouette.',
    },
  },
];

export const FINAL_B_BREAKTHROUGHS: {
  title: LocalizedText;
  detail: LocalizedText;
}[] = [
  {
    title: { fa: 'خوانایی فوری از فاصله دور', en: 'Instant High Legibility' },
    detail: {
      fa: 'کلمه «گرینویچ» اکنون بدون مکث و در یک نگاه، روی تابلو، جعبه و کاغذ ساندویچ خوانده می‌شود.',
      en: 'The word "GreenWich" is now effortlessly readable at a glance—on storefronts, boxes, and wraps.',
    },
  },
  {
    title: {
      fa: 'تلفیق هوشمندانه ساین و تایپ در حرف «چ»',
      en: 'Letter "چ" as the Brand Icon',
    },
    detail: {
      fa: 'حرف «چ» در انتهای کلمه نقش لوگومارک را دارد؛ چرخش قوس و سه نقطه آن شبیه چهره نیم‌رخ/سه‌رخ آدم تپلی است که لپش از غذا پر شده.',
      en: 'The terminal letter "چ" (Ch) doubles as the brand mark—its curve and three dots form the profile of a chubby person with a cheek full of food.',
    },
  },
  {
    title: {
      fa: 'انتقال استراتژیک دایره زرد به سمت چپ',
      en: 'Strategic Left-Aligned Yellow Circle',
    },
    detail: {
      fa: 'دایره زرد به پشت حرف «چ» در سمت چپ منتقل شد تا کاراکتر غذاخور را قاب بگیرد و کانون توجه بصری شود.',
      en: 'The yellow circle shifts to the far left behind "چ", framing the eating character as the unmistakable visual anchor.',
    },
  },
  {
    title: {
      fa: 'روان‌شناسی رنگ زرد اختصاصی',
      en: 'Appetite-Driven Signature Yellow',
    },
    detail: {
      fa: 'رنگ زرد گرم و پرانرژی گرینویچ بیشترین همخوانی را با اشتها، سرعت، شادابی و ماندگاری در ذهن مشتری دارد.',
      en: 'A vibrant fast-food yellow engineered for maximum appetite appeal, warmth, and street-level recall.',
    },
  },
];

export const GALLERY_ASSETS: GalleryItem[] = [
  {
    id: 'burger-boxes',
    src: '/images/burger-boxes.jpg',
    tag: { fa: 'بسته‌بندی شاخص', en: 'Hero Packaging' },
    title: {
      fa: 'جعبه همبرگر با چیدمان کوهی',
      en: 'Pyramid Burger Box Stack',
    },
    subtitle: {
      fa: 'مهر لوگوی Final B + پترن نقطه‌های زرد روی کرافت',
      en: 'Final B Logo Stamp + Yellow Dots on Kraft',
    },
    description: {
      fa: 'چیدمان نامنظم و کوهی از جعبه‌های کرافت همبرگر با گوشه‌های گرد، مهر شده با لوگوی اصلی Final B و پترن نقطه‌های زرد در گوشه‌ها. عکاسی استودیویی با پس‌زمینه مشکی، نورپردازی رنگی آبی و قرمز از پشت و کناره‌ها و عمق میدان بسیار کم (f/1.2) با تمرکز روی جعبه نوک قله.',
      en: 'An organic pyramid stack of rounded-corner kraft burger boxes stamped with the Final B logotype and corner yellow dot patterns. Shot in-studio against a deep black backdrop with subtle blue/red rim lighting and razor-thin f/1.2 depth of field focused on the apex box.',
    },
    usage: {
      fa: 'تصویر شاخص بخش بسته‌بندی و نمایش مقیاس‌پذیری سیستم مهرسازی',
      en: 'Hero packaging visual demonstrating scalable low-cost stamping',
    },
    specs: [
      { fa: 'مقوای کرافت خام', en: 'Raw Kraft Board' },
      { fa: 'چاپ دو رنگ (مشکی + زرد)', en: '2-Color Stamp (Black + Yellow)' },
      { fa: 'نورپردازی استودیویی f/1.2', en: 'Studio Lighting f/1.2' },
    ],
  },
  {
    id: 'hotdog-wrap',
    src: '/images/hotdog-wrap.jpg',
    tag: { fa: 'تجربه مشتری', en: 'Customer Experience' },
    title: {
      fa: 'کاغذ پیچش ساندویچ و هات‌داگ',
      en: 'Sandwich & Hotdog Wrapping Paper',
    },
    subtitle: {
      fa: 'کاغذ کرافت خال‌خالی زرد با لوگوی پرکنتراست',
      en: 'Polka-Dot Kraft Paper with High-Contrast Script',
    },
    description: {
      fa: 'هات‌داگ پیچیده شده در کاغذ کرافت دارای پترن خال‌خالی زرد و لوگوی گرینویچ در کنار قوطی نوشابه، با نورپردازی دراماتیک و بوکه ملایم روی اجزای پس‌زمینه برای نمایش بافت واقعی بسته‌بندی در دست مشتری.',
      en: 'A freshly grilled hotdog wrapped in custom yellow-spotted kraft paper featuring the bold GreenWich logotype beside a chilled soda can—dramatically lit to showcase real-world texture and tactile warmth.',
    },
    usage: {
      fa: 'نمایش تجربه واقعی لمس بسته‌بندی و اشتهاآوری محصول',
      en: 'Showcasing real customer touchpoint and tactile wrapping paper',
    },
    specs: [
      { fa: 'کاغذ کرافت ضدچربی', en: 'Greaseproof Kraft Paper' },
      { fa: 'پترن نقطه‌های زرد ماژولار', en: 'Modular Yellow Dots' },
      { fa: 'خوانایی سریع روی چروک کاغذ', en: 'High Legibility on Crinkled Paper' },
    ],
  },
  {
    id: 'pizza-saver',
    src: '/images/pizza-saver.jpg',
    tag: { fa: 'مایکرو برندینگ', en: 'Micro-Branding' },
    title: {
      fa: 'پایه پیتزا اختصاصی پانچ‌شده',
      en: 'Branded Yellow Pizza Saver',
    },
    subtitle: {
      fa: 'دقت برند در کوچک‌ترین جزئیات روی پیتزا',
      en: 'Precision Brand Craft in the Smallest Detail',
    },
    description: {
      fa: 'پایه پلاستیکی سه‌پایه به رنگ زرد برند با ابعاد واقعی و جمع‌وجور که لوگوی گرینویچ به صورت پانچ‌شده (برجسته/فرورفته) روی آن حک شده است. عکاسی ماکرو روی پیتزای پپرونی با بافت واقعی.',
      en: 'A custom-molded tripod pizza saver in signature GreenWich yellow featuring the debossed/embossed logotype. Captured in crisp macro photography resting on an artisanal pepperoni pizza.',
    },
    usage: {
      fa: 'اثبات دقت برند در کوچک‌ترین نقاط تماس (Micro-branding)',
      en: 'Demonstrating brand obsessive attention to micro-touchpoints',
    },
    specs: [
      { fa: 'پلاستیک گرید غذایی زرد', en: 'Food-Grade Brand Yellow' },
      { fa: 'حکاکی پانچ‌شده لوگو', en: 'Debossed Custom Mold' },
      { fa: 'عکاسی ماکرو', en: 'Macro Photography' },
    ],
  },
  {
    id: 'caution-tape',
    src: '/images/caution-tape.jpg',
    tag: { fa: 'کمپین محیطی', en: 'Ambient Marketing' },
    title: {
      fa: 'کمپین شیشه مغازه — «خطر سقوط با شکم»',
      en: 'Storefront Caution Tape Campaign',
    },
    subtitle: {
      fa: 'تضاد خلاقانه لحن هشدار شهری با لوگوی بازیگوش',
      en: 'Creative Contrast: Sharp Urban Warning vs. Playful Script',
    },
    description: {
      fa: 'استیکرهای نوار زرد متقاطع (دو ضربدر بالا و دو ضربدر پایین) چسبانده شده روی شیشه دودی مغازه. الهام‌گرفته از نوارهای هشدار راهنمایی و رانندگی با فونت خشک، شارپ و کاملاً خوانای فارسی با متن «خطر سقوط با شکم» در کنار لوگوی بازیگوش گرینویچ.',
      en: 'Crisscrossing yellow adhesive tape strips applied across the tinted storefront glass. Inspired by urban hazard tape, pairing sharp, rigid Persian warning typography ("Danger of Falling Belly-First") with the playful freehand GreenWich logo.',
    },
    usage: {
      fa: 'بخش Brand Voice & Ambient Marketing — جلب توجه عابران در بافت شهری',
      en: 'Brand Voice & Ambient Marketing — stopping street foot-traffic with humor',
    },
    specs: [
      { fa: 'وینیل زرد مات روی شیشه دودی', en: 'Matte Yellow Vinyl on Tinted Glass' },
      { fa: 'تیتر: خطر سقوط با شکم', en: 'Headline: "Danger of Falling Belly-First"' },
      { fa: 'ترکیب دو ضربدر بالا و پایین', en: 'Double-Crossed Architectural Layout' },
    ],
  },
];

export const LOGO_ASSETS: { versionA: GalleryItem; versionB: GalleryItem } = {
  versionA: {
    id: 'logo-version-a',
    src: '/images/logo-a.jpg',
    tag: { fa: 'نسخه A (آرشیو اولیه)', en: 'Version A (Initial Archive)' },
    title: {
      fa: 'لوگوی نسخه A — فرم کاراکتر و همبرگر فشرده',
      en: 'Version A Logo — Compact Burger & Character Form',
    },
    subtitle: {
      fa: 'تمرکز ۱۰۰٪ بر فرم هنری و کاراکتر، پیش از توسعه فروشگاه',
      en: '100% Artistic Character Exploration Prior to Expansion',
    },
    description: {
      fa: 'نسخه اولیه تایید شده (Final A) که در آن تمام حروف دست‌نویس «گرینویچ» به صورت فشرده درون یک فرم همبرگر/چهره با حاشیه زرد قرار گرفته بودند. با وجود جذابیت هنری خاص، در مقیاس کوچک و بسته‌بندی خوانایی پایینی داشت.',
      en: 'The initial approved mark (Final A) packing the hand-drawn "GreenWich" letters into a compact burger/character silhouette with a yellow outline. Distinctive artistically, but low in legibility for scalable packaging.',
    },
    usage: {
      fa: 'آرشیو تاریخچه طراحی برند (فقط برای نمایش روند تحول)',
      en: 'Historical design archive (for evolution storytelling only)',
    },
    specs: [
      { fa: 'نسخه آرشیوی — غیرفعال', en: 'Archived — Retired' },
      { fa: 'فرم فشرده همبرگری', en: 'Compact Burger Silhouette' },
      { fa: 'خوانایی پایین در فاصله دور', en: 'Low Distance Legibility' },
    ],
  },
  versionB: {
    id: 'logo-version-b',
    src: '/images/logo-b.jpg',
    tag: { fa: 'نسخه B (تایید شده نهایی)', en: 'Version B (Approved Final)' },
    title: {
      fa: 'لوگوی رسمی نسخه B (Final B)',
      en: 'Official Version B Logo (Final B)',
    },
    subtitle: {
      fa: 'خوانایی فوری + تلفیق کاراکتر لپ‌پر در حرف «چ»',
      en: 'Instant Legibility + Chubby-Cheek Persona in "چ"',
    },
    description: {
      fa: 'نسخه نهایی و رسمی برند گرینویچ. کلمه «گرینویچ» با دست‌خط روان و خوانا نوشته شده و دایره زرد اختصاصی (#F9B548) به سمت چپ و پشت حرف «چ» منتقل شده تا چهره لپ‌پر غذاخور را به عنوان لوگومارک برجسته کند.',
      en: 'The official approved GreenWich identity. The freehand Persian wordmark flows with effortless legibility while the signature yellow circle (#F9B548) frames the left-side "چ" as the eating character icon.',
    },
    usage: {
      fa: 'لوگوی اصلی و رسمی در تمامی بسته‌بندی‌ها، تابلوها، مهرها و فضای دیجیتال',
      en: 'Master official identity across all packaging, signage, stamps & digital',
    },
    specs: [
      { fa: 'نسخه فعال و تایید شده', en: 'Active Approved Identity' },
      { fa: 'زرد اختصاصی #F9B548', en: 'Signature Yellow #F9B548' },
      { fa: 'مقیاس‌پذیر برای چاپ و مهر', en: 'Stamp & Print Scalable' },
    ],
  },
};

export const COLOR_PALETTE: ColorToken[] = [
  {
    name: { fa: 'زرد اختصاصی لوگو (Final B)', en: 'Official Logo Yellow (Final B)' },
    hex: '#F9B548',
    role: {
      fa: 'رنگ دقیق دایره پشت حرف «چ» در لوگوی رسمی نسخه B و پترن نقطه‌های بسته‌بندی',
      en: 'Exact warm golden-yellow of the "چ" circle in the official Final B logo & packaging dots',
    },
    textDark: true,
    cmyk: '0 / 27 / 71 / 2',
  },
  {
    name: { fa: 'زرد هشدار کمپین محیطی', en: 'Caution Tape Vivid Yellow' },
    hex: '#FFD400',
    role: {
      fa: 'زرد پرانرژی نوارهای «خطر سقوط با شکم» روی شیشه مغازه و پایه پیتزا',
      en: 'High-visibility yellow for storefront caution tapes & embossed pizza savers',
    },
    textDark: true,
    cmyk: '0 / 17 / 100 / 0',
  },
  {
    name: { fa: 'مشکی عمیق (Deep Black)', en: 'Deep Contrast Black' },
    hex: '#111111',
    role: {
      fa: 'لوگوتایپ اصلی، تیترها و متن‌ها برای بیشترین کنتراست با زرد',
      en: 'Primary logotype ink, headlines, and typography for maximum contrast',
    },
    textDark: false,
    cmyk: '75 / 68 / 67 / 90',
  },
  {
    name: { fa: 'کرِم گرم پس‌زمینه', en: 'Warm Bun Cream' },
    hex: '#FFFDF5',
    role: {
      fa: 'بوم روشن و اشتهاآور صفحات دیجیتال و برندبوک',
      en: 'Clean, appetizing light canvas for digital surfaces and brand docs',
    },
    textDark: true,
    cmyk: '0 / 1 / 4 / 0',
  },
  {
    name: { fa: 'کرافت بسته‌بندی', en: 'Packaging Kraft' },
    hex: '#D9B68C',
    role: {
      fa: 'بستر خام جعبه‌های همبرگر و کاغذ پیچش ساندویچ در سیستم مهرسازی',
      en: 'Raw natural cardboard & wrap substrate for the cost-effective stamp system',
    },
    textDark: true,
    cmyk: '14 / 27 / 47 / 2',
  },
];
