import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Film,
  Globe,
  Layers,
  Maximize2,
  Menu,
  Sparkles,
  Smile,
  X,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import {
  BRAND_META,
  COLOR_PALETTE,
  DRAFT_A_STUDIES,
  FINAL_B_BREAKTHROUGHS,
  GALLERY_ASSETS,
  GalleryItem,
  Lang,
  LOGO_ASSETS,
  NAV_ITEMS,
  STORY_PILLARS,
} from './data/brandData';
import { GreenwichLogo } from './components/GreenwichLogo';
import { StampSimulator } from './components/StampSimulator';
import { Lightbox } from './components/Lightbox';

type AnatomyHotspot = 'circle' | 'che' | 'script' | 'ink';

export function App() {
  const [lang, setLang] = useState<Lang>('fa');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<AnatomyHotspot>('che');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  const anatomyDetails: Record<
    AnatomyHotspot,
    { label: { fa: string; en: string }; title: { fa: string; en: string }; desc: { fa: string; en: string } }
  > = {
    che: {
      label: { fa: '۱. حرف «چ» (لوگومارک)', en: '1. Letter "چ" (Brand Icon)' },
      title: {
        fa: 'چهره تپل با لپ پر از غذا',
        en: 'Chubby Cheek Full of Food',
      },
      desc: {
        fa: 'حرف «چ» در انتهای کلمه نقش لوگومارک اختصاصی گرینویچ را دارد. قوس نرم و سه نقطه بازیگوش آن، نیم‌رخ یک کاراکتر خوشحال با لپ پر از ساندویچ را تداعی می‌کند.',
        en: 'The terminal letter "چ" serves as GreenWich’s integrated icon—its generous curve and three dots form the playful profile of a happy eater with a stuffed cheek.',
      },
    },
    circle: {
      label: { fa: '۲. دایره زرد سمت چپ', en: '2. Left Yellow Circle' },
      title: {
        fa: 'قاب‌گیری استراتژیک کاراکتر',
        en: 'Strategic Persona Framing',
      },
      desc: {
        fa: 'برخلاف نسخه A که کل کلمه در دایره فشرده می‌شد، در نسخه B دایره زرد به سمت چپ و پشت حرف «چ» منتقل شد تا هم خوانایی آزاد شود و هم کاراکتر به کانون توجه تبدیل گردد.',
        en: 'Unlike Draft A where the entire word was squeezed inside, Final B shifts the yellow circle left behind "چ"—freeing legibility while spotlighting the eating persona.',
      },
    },
    script: {
      label: { fa: '۳. هندرایتینگ آزاد', en: '3. Freehand Script' },
      title: {
        fa: 'دست‌خط ارگانیک بدون گرید خشک',
        en: 'Organic Hand-Lettering',
      },
      desc: {
        fa: 'ضخامت یکنواخت و انتهای گرد خطوط (Rounded Stroke Caps) حس تپل، نرم و صمیمی برند را بدون نیاز به هندسه خشک و سرد منتقل می‌کند.',
        en: 'Soft rounded stroke terminals and flowing diagonal bars create unmistakable street warmth, speed, and friendliness without rigid geometric constraints.',
      },
    },
    ink: {
      label: { fa: '۴. کنتراست مشکی عمیق', en: '4. Deep Black Ink' },
      title: {
        fa: 'حداکثر خوانایی روی هر سطح',
        en: 'Maximum Multi-Surface Contrast',
      },
      desc: {
        fa: 'استفاده از مشکی عمیق (#111111) در کنار زرد اختصاصی باعث می‌شود لوگو روی مقوای کرافت، کاغذ ساندویچ، شیشه مغازه و موبایل بدون افت کیفیت دیده شود.',
        en: 'Deep Black (#111111) paired with Signature Yellow delivers razor-sharp contrast across raw kraft cardboard, greaseproof wraps, tinted glass, and digital screens.',
      },
    },
  };

  const packagingPhotos = GALLERY_ASSETS.filter((g) => g.id !== 'caution-tape');
  const cautionAsset = GALLERY_ASSETS.find((g) => g.id === 'caution-tape')!;

  return (
    <div className="min-h-screen bg-gw-cream text-gw-black selection:bg-gw-yellow selection:text-gw-black">
      {/* ==================== STICKY PILL NAVBAR ==================== */}
      <header className="sticky top-0 z-40 bg-gw-cream/90 backdrop-blur-md border-b-2 border-gw-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-white border-2 border-gw-black p-1 flex items-center justify-center shadow-[0_3px_0_#111111] group-hover:rotate-6 transition-transform overflow-hidden">
              <img
                src="/images/logo-b-icon.png"
                alt="GreenWich Icon"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="font-black text-lg tracking-tight">
                {BRAND_META.name[lang]}
              </div>
              <div className="text-[11px] font-bold text-gw-black/60">
                {lang === 'fa' ? 'برندبوک رسمی • نسخه B' : 'Brand Book • Final B'}
              </div>
            </div>
          </a>

          {/* Desktop Navigation Pills */}
          <nav className="hidden xl:flex items-center gap-1.5 bg-white border-2 border-gw-black/10 rounded-full p-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-full px-4 py-2 text-xs font-extrabold text-gw-black/80 hover:bg-gw-yellow hover:text-gw-black transition-colors"
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>

          {/* Language Switch + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'fa' ? 'en' : 'fa'))}
              className="inline-flex items-center gap-2 rounded-full bg-gw-black text-gw-yellow font-extrabold px-5 py-3 text-xs border-2 border-gw-black hover:bg-gw-yellow hover:text-gw-black transition-colors"
            >
              <Globe className="w-4 h-4" />
              {lang === 'fa' ? 'English' : 'فارسی'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden rounded-full bg-gw-yellow text-gw-black p-3 border-2 border-gw-black"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t-2 border-gw-black/10 bg-gw-cream px-4 py-4">
            <div className="flex flex-wrap gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-white border-2 border-gw-black px-5 py-3 text-xs font-extrabold hover:bg-gw-yellow transition-colors"
                >
                  {item.label[lang]}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ==================== 1. HERO SECTION ==================== */}
      <section id="top" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Decorative yellow floating dots */}
        <div className="absolute -top-24 -end-24 w-72 h-72 rounded-full bg-gw-yellow/35 blur-3xl pointer-events-none" />
        <div className="absolute bottom-16 -start-24 w-64 h-64 rounded-full bg-gw-yellow/25 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy & Final B Logo */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="gw-pill-badge bg-gw-yellow text-gw-black border-gw-black">
                  <Sparkles className="w-3.5 h-3.5" />
                  {BRAND_META.version[lang]}
                </span>
                <span className="gw-pill-badge bg-white text-gw-black/80">
                  {BRAND_META.industry[lang]}
                </span>
              </div>

              {/* Main Official Final B Logotype Display */}
              <button
                type="button"
                onClick={() => setLightboxItem(LOGO_ASSETS.versionB)}
                className="group relative inline-block rounded-[2.5rem] bg-white border-2 border-gw-black px-8 py-6 shadow-[0_10px_0_#F9B548] hover:-translate-y-0.5 transition-transform"
                title={lang === 'fa' ? 'مشاهده فایل رسمی نسخه B' : 'Inspect official Final B logo'}
              >
                <GreenwichLogo className="w-64 sm:w-80 h-auto" />
              </button>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black leading-[1.2] tracking-tight text-gw-black">
                  {BRAND_META.tagline[lang]}
                </h1>
                <p className="text-base sm:text-lg font-bold text-gw-black/60 font-en">
                  {lang === 'fa'
                    ? 'Where Food Makes You Smile — Official Brand Book'
                    : 'جایی که غذا لبخند به لبتان می‌آورد — سند رسمی برند'}
                </p>
                <p className="text-base sm:text-lg text-gw-black/80 leading-relaxed max-w-2xl">
                  {BRAND_META.heroLead[lang]}
                </p>
              </div>

              {/* Pill-shaped Chubby Buttons (Strict UI Rule) */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a href="#packaging" className="gw-btn-primary">
                  {lang === 'fa' ? 'مشاهده بسته‌بندی و گالری' : 'Explore Packaging & Gallery'}
                  <ArrowDown className="w-4 h-4" />
                </a>
                <a href="#evolution" className="gw-btn-dark">
                  {lang === 'fa' ? 'داستان تحول A به B' : 'Story of A to B'}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Hero Right Column: Official Final B & Packaging Visual Showcase (NO fake motion/shapes) */}
            <div className="lg:col-span-5 space-y-5">
              <button
                type="button"
                onClick={() => setLightboxItem(GALLERY_ASSETS[0])}
                className="group w-full relative rounded-[2rem] overflow-hidden border-2 border-gw-black shadow-[0_10px_0_#111111] text-start block"
              >
                <img
                  src="/images/burger-boxes.jpg"
                  alt={GALLERY_ASSETS[0].title[lang]}
                  className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end justify-between p-5">
                  <div>
                    <span className="text-xs font-extrabold text-[#F9B548] block mb-0.5">
                      {lang === 'fa' ? 'تصویر شاخص بسته‌بندی' : 'Featured Studio Packaging'}
                    </span>
                    <span className="text-base font-black text-white">
                      {GALLERY_ASSETS[0].title[lang]}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#F9B548] text-gw-black p-2.5 border-2 border-gw-black">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </button>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setLightboxItem(GALLERY_ASSETS[1])}
                  className="group relative rounded-[1.75rem] overflow-hidden border-2 border-gw-black shadow-[0_6px_0_#111111] block"
                >
                  <img
                    src="/images/hotdog-wrap.jpg"
                    alt={GALLERY_ASSETS[1].title[lang]}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-start">
                    <span className="text-[11px] font-extrabold text-white block truncate">
                      {GALLERY_ASSETS[1].title[lang]}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxItem(GALLERY_ASSETS[2])}
                  className="group relative rounded-[1.75rem] overflow-hidden border-2 border-gw-black shadow-[0_6px_0_#111111] block"
                >
                  <img
                    src="/images/pizza-saver.jpg"
                    alt={GALLERY_ASSETS[2].title[lang]}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-start">
                    <span className="text-[11px] font-extrabold text-white block truncate">
                      {GALLERY_ASSETS[2].title[lang]}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CAUTION TAPE MARQUEE STRIP ==================== */}
      <div className="relative bg-gw-yellow border-y-[3px] border-gw-black py-3.5 overflow-hidden select-none">
        <div
          className={`flex whitespace-nowrap gap-8 font-black text-lg sm:text-xl tracking-wide text-gw-black ${
            lang === 'fa' ? 'animate-marqueeRtl' : 'animate-marquee'
          }`}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-6">
              <span>گرینویچ</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-gw-black text-gw-yellow px-4 py-1 text-sm">
                <AlertTriangle className="w-4 h-4" />
                خطر سقوط با شکم
              </span>
              <span className="font-display">GREENWICH • FINAL B</span>
              <span>•</span>
              <span className="font-en font-extrabold">WHERE FOOD MAKES YOU SMILE</span>
            </span>
          ))}
        </div>
      </div>

      {/* ==================== 2. BRAND STORY & PHILOSOPHY ==================== */}
      <section id="story" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="gw-pill-badge bg-gw-yellow text-gw-black border-gw-black mb-4">
              {lang === 'fa' ? 'فصل ۰۱ — داستان و فلسفه' : 'Chapter 01 — Philosophy'}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-4">
              {lang === 'fa'
                ? 'داستان برند و فلسفه طراحی گرینویچ'
                : 'Brand Story & Design Philosophy'}
            </h2>
            <p className="text-base sm:text-lg text-gw-black/75 leading-relaxed">
              {lang === 'fa'
                ? 'برند گرینویچ یک فست‌فود تخصصی با تمرکز بر ساندویچ است. به جای پیروی از کلیشه‌های معمول، هویت بصری آن بر پایه خلق یک حس انسانی، بازیگوش و اشتهاآور در دل خود تایپوگرافی شکل گرفت.'
                : 'GreenWich is a fast-food brand specializing in sandwiches. Instead of leaning on literal clichés, its identity embeds human warmth, humor, and appetite directly into a freehand logotype.'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {STORY_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-[2.25rem] bg-white border-2 border-gw-black p-7 sm:p-8 shadow-[0_8px_0_#111111] flex flex-col justify-between gap-5 hover:-translate-y-1 transition-transform"
              >
                <div>
                  <span className="inline-block rounded-full bg-gw-yellow/25 text-gw-black border border-gw-black/20 px-4 py-1.5 text-xs font-extrabold mb-5">
                    {pillar.badge[lang]}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black mb-3 leading-snug">
                    {pillar.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-gw-black/75 leading-relaxed">
                    {pillar.body[lang]}
                  </p>
                </div>
                <div className="h-2 w-16 rounded-full bg-gw-yellow border border-gw-black" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 3. EVOLUTION: DRAFT A TO FINAL B ==================== */}
      <section id="evolution" className="py-20 sm:py-28 bg-gw-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 gw-dots-bg pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-gw-yellow text-gw-black font-extrabold px-4 py-1.5 text-xs mb-4">
                <Layers className="w-3.5 h-3.5" />
                {lang === 'fa' ? 'فصل ۰۲ — سیر تحول طراحی' : 'Chapter 02 — The Evolution'}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-4">
                {lang === 'fa'
                  ? 'از اتودهای هنری نسخه A تا ری‌برند تجاری نسخه B'
                  : 'From Artistic Draft A to Scalable Final B'}
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed">
                {lang === 'fa'
                  ? 'این بخش نشان‌دهنده قدرت فرآیند طراحی است: چگونه ایده‌ای که در ابتدا یک اثر هنری فشرده بود، با رشد فروشگاه به یک هویت خوانا، مقیاس‌پذیر و آماده بسته‌بندی تبدیل شد.'
                  : 'A transparent look at the design process: how an experimental character study evolved into a legible, scalable commercial identity built for real-world expansion.'}
              </p>
            </div>
          </div>

          {/* Phase 1: Official Version A Showcase + Exploration Notes (NO fake SVGs) */}
          <div className="rounded-[2.5rem] bg-white/5 border border-white/15 p-6 sm:p-10 mb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <span className="inline-block rounded-full bg-white/10 text-[#F9B548] px-4 py-1.5 text-xs font-extrabold mb-2">
                  {lang === 'fa' ? 'فاز اول — آرشیو تاریخچه (Version A / Final A)' : 'Phase 01 — Archive (Version A / Final A)'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black">
                  {lang === 'fa'
                    ? 'نسخه A: تمرکز ۱۰۰٪ بر فرم کاراکتر و همبرگر'
                    : 'Version A: 100% Focus on Character & Burger Silhouette'}
                </h3>
              </div>
              <div className="rounded-full bg-red-500/15 border border-red-400/35 text-red-300 px-5 py-2.5 text-xs font-bold">
                {lang === 'fa'
                  ? 'چالش کلیدی: خوانایی پایین در بسته‌بندی و فاصله دور'
                  : 'Key Challenge: Low readability at distance & print scale'}
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-center">
              {/* Real Official Version A Logo Artwork */}
              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setLightboxItem(LOGO_ASSETS.versionA)}
                  className="group relative block w-full rounded-[2rem] overflow-hidden border-2 border-white/20 bg-[#141414] hover:border-[#F9B548] transition-colors"
                >
                  <img
                    src="/images/logo-a.jpg"
                    alt={LOGO_ASSETS.versionA.title[lang]}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 inset-x-4 rounded-full bg-black/80 backdrop-blur-md border border-white/20 px-4 py-2.5 flex items-center justify-between text-start">
                    <span className="text-xs font-extrabold text-[#F9B548]">
                      {lang === 'fa' ? 'فایل رسمی نسخه A (Final A)' : 'Official Version A Artwork'}
                    </span>
                    <Maximize2 className="w-4 h-4 text-white shrink-0" />
                  </div>
                </button>
              </div>

              {/* 4 Documented Version A Exploratory Notes */}
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {DRAFT_A_STUDIES.map((study) => (
                  <div
                    key={study.id}
                    className="rounded-[1.75rem] bg-[#1D1C1A] border border-white/15 p-5 flex flex-col justify-between gap-3 hover:border-[#F9B548]/60 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#F9B548]/15 text-[#F9B548] border border-[#F9B548]/30 px-3 py-1 font-mono text-xs font-bold">
                        {study.number}
                      </span>
                      <span className="text-[11px] font-bold text-white/45">
                        {lang === 'fa' ? 'مسیر اتود نسخه A' : 'Draft A Direction'}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-extrabold text-base text-white mb-1.5">
                        {study.title[lang]}
                      </h4>
                      <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                        {study.description[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Phase 2: Why Rebrand → Official Final B */}
          <div className="rounded-[2.5rem] bg-[#F9B548] text-gw-black border-2 border-[#F9B548] p-6 sm:p-10 shadow-[0_14px_0_rgba(249,181,72,0.22)]">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-gw-black text-[#F9B548] px-4 py-1.5 text-xs font-extrabold">
                  <CheckCircle2 className="w-4 h-4" />
                  {lang === 'fa' ? 'فاز دوم — ری‌برند نهایی (Final B)' : 'Phase 02 — Approved Rebrand (Final B)'}
                </span>
                <h3 className="text-2xl sm:text-4xl font-black leading-tight">
                  {lang === 'fa'
                    ? 'چرا ری‌برند اتفاق افتاد؟ تولد نسخه B'
                    : 'Why the Rebrand Happened: Birth of Final B'}
                </h3>
                <p className="text-sm sm:text-base font-medium text-gw-black/85 leading-relaxed">
                  {lang === 'fa'
                    ? 'با رشد بیزینس گرینویچ و تصمیم برای توسعه (Expand) فروشگاه، نیاز به بسته‌بندی استاندارد، خوانایی فوری از فاصله دور و سهولت چاپ به اولویت اول تبدیل شد.'
                    : 'As GreenWich grew and prepared to expand, the brief shifted decisively toward scalable packaging, instant distance readability, and effortless stamping.'}
                </p>

                <button
                  type="button"
                  onClick={() => setLightboxItem(LOGO_ASSETS.versionB)}
                  className="group relative w-full rounded-[2rem] bg-white border-2 border-gw-black p-6 flex items-center justify-center shadow-[0_6px_0_#111111] hover:-translate-y-0.5 transition-transform"
                >
                  <img
                    src="/images/logo-b.jpg"
                    alt={LOGO_ASSETS.versionB.title[lang]}
                    className="w-full max-w-[280px] h-auto object-contain"
                  />
                  <span className="absolute bottom-3 end-3 rounded-full bg-gw-black text-[#F9B548] p-2">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {FINAL_B_BREAKTHROUGHS.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-[1.75rem] bg-gw-cream border-2 border-gw-black p-5 shadow-[0_5px_0_#111111]"
                  >
                    <div className="w-9 h-9 rounded-full bg-gw-black text-gw-yellow font-mono font-bold text-sm flex items-center justify-center mb-3">
                      0{idx + 1}
                    </div>
                    <h4 className="font-black text-base mb-2">{item.title[lang]}</h4>
                    <p className="text-xs sm:text-sm text-gw-black/75 leading-relaxed">
                      {item.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. LOGO ANATOMY & MOTION ==================== */}
      <section id="anatomy" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="gw-pill-badge bg-gw-yellow text-gw-black border-gw-black mb-4">
              <Smile className="w-3.5 h-3.5" />
              {lang === 'fa' ? 'فصل ۰۳ — آناتومی لوگو و موشن' : 'Chapter 03 — Logo Anatomy & Motion'}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-4">
              {lang === 'fa'
                ? 'زوم روی حرف «چ» و فلسفه دایره زرد'
                : 'Inside the "چ" Persona & Strategic Yellow Circle'}
            </h2>
            <p className="text-base sm:text-lg text-gw-black/75 leading-relaxed">
              {lang === 'fa'
                ? 'روی هر بخش از لوگوی رسمی Final B کلیک کنید تا جزئیات مهندسی بصری و کاربرد مستقل لوگومارک «چ» را ببینید.'
                : 'Select any hotspot on the official Final B logo to inspect its visual anatomy and standalone "چ" logomark usage.'}
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Anatomy Board */}
            <div className="lg:col-span-7 rounded-[2.25rem] bg-white border-2 border-gw-black p-6 sm:p-8 shadow-[0_10px_0_#111111]">
              {/* Interactive Stage on REAL Final B Logo */}
              <div className="relative rounded-[1.75rem] bg-white border-2 border-dashed border-gw-black/25 p-8 sm:p-12 flex items-center justify-center mb-6 overflow-hidden">
                <div className="relative w-full max-w-md">
                  <GreenwichLogo className="w-full h-auto" />

                  {/* Interactive Hotspot Pins aligned to REAL logo-b.png */}
                  <button
                    type="button"
                    onClick={() => setActiveHotspot('che')}
                    className={`absolute left-[22%] top-[58%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-gw-black font-black text-sm transition-transform ${
                      activeHotspot === 'che'
                        ? 'bg-gw-black text-[#F9B548] scale-115 ring-4 ring-[#F9B548]'
                        : 'bg-[#F9B548] text-gw-black hover:scale-110'
                    }`}
                    title={anatomyDetails.che.label[lang]}
                  >
                    ۱
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveHotspot('circle')}
                    className={`absolute left-[13%] top-[22%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-gw-black font-black text-sm transition-transform ${
                      activeHotspot === 'circle'
                        ? 'bg-gw-black text-[#F9B548] scale-115 ring-4 ring-[#F9B548]'
                        : 'bg-[#F9B548] text-gw-black hover:scale-110'
                    }`}
                    title={anatomyDetails.circle.label[lang]}
                  >
                    ۲
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveHotspot('script')}
                    className={`absolute left-[84%] top-[24%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-gw-black font-black text-sm transition-transform ${
                      activeHotspot === 'script'
                        ? 'bg-gw-black text-[#F9B548] scale-115 ring-4 ring-[#F9B548]'
                        : 'bg-[#F9B548] text-gw-black hover:scale-110'
                    }`}
                    title={anatomyDetails.script.label[lang]}
                  >
                    ۳
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveHotspot('ink')}
                    className={`absolute left-[58%] top-[54%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-gw-black font-black text-sm transition-transform ${
                      activeHotspot === 'ink'
                        ? 'bg-gw-black text-[#F9B548] scale-115 ring-4 ring-[#F9B548]'
                        : 'bg-[#F9B548] text-gw-black hover:scale-110'
                    }`}
                    title={anatomyDetails.ink.label[lang]}
                  >
                    ۴
                  </button>
                </div>
              </div>

              {/* Pill Tabs for Hotspots */}
              <div className="flex flex-wrap gap-2 mb-5">
                {(['che', 'circle', 'script', 'ink'] as AnatomyHotspot[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveHotspot(key)}
                    className={`rounded-full px-5 py-3 text-xs font-extrabold border-2 transition-all ${
                      activeHotspot === key
                        ? 'bg-gw-yellow text-gw-black border-gw-black shadow-[0_4px_0_#111111]'
                        : 'bg-gw-cream text-gw-black/75 border-gw-black/15 hover:border-gw-black'
                    }`}
                  >
                    {anatomyDetails[key].label[lang]}
                  </button>
                ))}
              </div>

              {/* Active Hotspot Explanation */}
              <div className="rounded-[1.5rem] bg-gw-yellow/20 border-2 border-gw-black p-5">
                <h3 className="text-xl font-black mb-2">
                  {anatomyDetails[activeHotspot].title[lang]}
                </h3>
                <p className="text-sm sm:text-base text-gw-black/80 leading-relaxed">
                  {anatomyDetails[activeHotspot].desc[lang]}
                </p>
              </div>
            </div>

            {/* Official "چ" Logomark Crop Card (Real Final B artwork only) */}
            <div className="lg:col-span-5 rounded-[2.25rem] border-2 border-gw-black bg-gw-black text-white p-6 sm:p-8 shadow-[0_10px_0_#F9B548] space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F9B548]/15 text-[#F9B548] px-4 py-1.5 text-xs font-extrabold border border-[#F9B548]/35 mb-3">
                  {lang === 'fa' ? 'لوگومارک استخراج‌شده از نسخه B' : 'Extracted Logomark — Final B'}
                </span>
                <h3 className="text-xl sm:text-2xl font-black">
                  {lang === 'fa' ? 'نشانه مستقل حرف «چ» و دایره زرد' : 'Standalone "چ" Persona Mark'}
                </h3>
              </div>

              <div className="rounded-[1.75rem] bg-white p-8 flex items-center justify-center">
                <img
                  src="/images/logo-b-icon.png"
                  alt="GreenWich Official Ch Mark"
                  className="w-48 h-48 object-contain select-none"
                  draggable={false}
                />
              </div>

              <p className="text-sm text-white/80 leading-relaxed">
                {lang === 'fa'
                  ? 'بخش سمت چپ لوگوی رسمی Final B (حرف «چ» درون دایره زرد #F9B548) به عنوان آیکون اپلیکیشن، پروفایل شبکه‌های اجتماعی، مهر کوچک و پایه پیتزا عمل می‌کند.'
                  : 'The left anchor of the official Final B logo ("چ" inside the #F9B548 circle) acts as the standalone app icon, social avatar, mini-stamp, and micro-branding mark.'}
              </p>

              <button
                type="button"
                onClick={() => setLightboxItem(LOGO_ASSETS.versionB)}
                className="w-full gw-btn-primary"
              >
                <Maximize2 className="w-4 h-4" />
                {lang === 'fa' ? 'مشاهده کامل لوگوی رسمی Final B' : 'View Full Official Final B Logo'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. PACKAGING & STAMPING SYSTEM ==================== */}
      <section id="packaging" className="py-20 sm:py-28 bg-[#F6EFE0] border-y-2 border-gw-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <span className="gw-pill-badge bg-gw-black text-gw-yellow mb-4">
              {lang === 'fa' ? 'فصل ۰۴ — بسته‌بندی اقتصادی و کاربردها' : 'Chapter 04 — Packaging & Stamp Strategy'}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-4">
              {lang === 'fa'
                ? 'استراتژی بسته‌بندی هوشمند و کاهش هزینه'
                : 'Smart, Cost-Effective Packaging Strategy'}
            </h2>
            <p className="text-base sm:text-lg text-gw-black/75 leading-relaxed">
              {lang === 'fa'
                ? 'به جای چاپ‌های افست گران‌قیمت تمام‌رنگی، گرینویچ از سیستم مهرسازی ماژولار روی مقوا و کاغذ کرافت خام استفاده می‌کند تا ضمن حفظ هویت قدرتمند، هزینه توسعه را به حداقل برساند.'
                : 'Instead of costly full-color offset printing, GreenWich scales across boxes and wraps using a modular 3-stamp system on raw kraft—pairing tactile charm with lean unit economics.'}
            </p>
          </div>

          {/* Interactive 3-Stamp Simulator */}
          <StampSimulator lang={lang} />

          {/* Real Studio Packaging Gallery (3 Photos) */}
          <div className="grid lg:grid-cols-3 gap-6">
            {packagingPhotos.map((asset) => (
              <article
                key={asset.id}
                className="group rounded-[2.25rem] bg-white border-2 border-gw-black overflow-hidden shadow-[0_8px_0_#111111] flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(asset)}
                    className="relative block w-full overflow-hidden bg-gw-black"
                  >
                    <img
                      src={asset.src}
                      alt={asset.title[lang]}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 start-4 rounded-full bg-gw-yellow text-gw-black border-2 border-gw-black px-3.5 py-1 text-xs font-extrabold">
                      {asset.tag[lang]}
                    </span>
                    <span className="absolute bottom-4 end-4 rounded-full bg-gw-black/80 text-gw-yellow p-2.5 border border-gw-yellow/40 opacity-90 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-6">
                    <h3 className="text-xl font-black mb-1.5">{asset.title[lang]}</h3>
                    <p className="text-xs font-bold text-gw-mustard mb-3">
                      {asset.subtitle[lang]}
                    </p>
                    <p className="text-sm text-gw-black/75 leading-relaxed mb-4">
                      {asset.description[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0 flex flex-wrap gap-1.5">
                  {asset.specs.map((spec, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-gw-cream border border-gw-black/15 px-3 py-1 text-[11px] font-bold text-gw-black/80"
                    >
                      {spec[lang]}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. AMBIENT MARKETING ("خطر سقوط با شکم") ==================== */}
      <section id="ambient" className="py-20 sm:py-28 bg-gw-black text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-gw-yellow text-gw-black font-extrabold px-4 py-1.5 text-xs">
                <AlertTriangle className="w-4 h-4" />
                {lang === 'fa' ? 'فصل ۰۵ — بازاریابی محیطی و لحن برند' : 'Chapter 05 — Ambient Marketing & Voice'}
              </span>

              <h2 className="text-3xl sm:text-5xl font-black leading-tight">
                {lang === 'fa'
                  ? 'کمپین شیشه مغازه: «خطر سقوط با شکم»'
                  : 'Storefront Campaign: "Danger of Falling Belly-First"'}
              </h2>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                {cautionAsset.description[lang]}
              </p>

              {/* Visual contrast breakdown */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-[1.75rem] bg-white/5 border border-white/15 p-5">
                  <div className="text-xs font-extrabold text-gw-yellow mb-2">
                    {lang === 'fa' ? 'تایپوگرافی هشدار شهری' : 'Rigid Hazard Typography'}
                  </div>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {lang === 'fa'
                      ? 'فونت خشک، شارپ و خوانای تابلوهای راهنمایی و رانندگی برای خلق شوک بصری فوری.'
                      : 'Sharp, utilitarian street-sign Persian lettering that commands instant attention.'}
                  </p>
                </div>
                <div className="rounded-[1.75rem] bg-white/5 border border-white/15 p-5">
                  <div className="text-xs font-extrabold text-gw-yellow mb-2">
                    {lang === 'fa' ? 'تضاد با لوگوی بازیگوش' : 'Playful Script Contrast'}
                  </div>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {lang === 'fa'
                      ? 'تکرار لوگوی دست‌خط گرینویچ در میان پیام جدی، طنز برند را به یادماندنی می‌کند.'
                      : 'Repeating the freehand GreenWich logo breaks the tension with unmistakable humor.'}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setLightboxItem(cautionAsset)}
                  className="gw-btn-primary"
                >
                  <Maximize2 className="w-4 h-4" />
                  {lang === 'fa' ? 'بزرگ‌نمایی تصویر کمپین' : 'Inspect Full-Res Campaign Shot'}
                </button>
              </div>
            </div>

            {/* Storefront Photo Frame */}
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setLightboxItem(cautionAsset)}
                className="group relative block w-full rounded-[2.5rem] overflow-hidden border-[3px] border-gw-yellow shadow-[0_14px_0_rgba(255,212,0,0.3)]"
              >
                <img
                  src={cautionAsset.src}
                  alt={cautionAsset.title[lang]}
                  className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-5 inset-x-5 rounded-full bg-gw-black/85 backdrop-blur-md border border-gw-yellow/50 px-5 py-3 flex items-center justify-between text-start">
                  <span className="text-xs sm:text-sm font-black text-gw-yellow">
                    {lang === 'fa'
                      ? 'استیکر وینیل زرد روی شیشه دودی فروشگاه'
                      : 'Crisscrossing Matte Yellow Vinyl on Storefront Glass'}
                  </span>
                  <Maximize2 className="w-4 h-4 text-white shrink-0" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 7. COLOR PALETTE & UI BUTTON GUIDELINES ==================== */}
      <section id="system" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Color Palette */}
          <div>
            <div className="max-w-3xl mb-10">
              <span className="gw-pill-badge bg-gw-yellow text-gw-black border-gw-black mb-4">
                {lang === 'fa' ? 'فصل ۰۶ — سیستم رنگ و رابط کاربری' : 'Chapter 06 — Color & UI System'}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-4">
                {lang === 'fa' ? 'پالت رنگی اختصاصی گرینویچ' : 'GreenWich Color Architecture'}
              </h2>
              <p className="text-base sm:text-lg text-gw-black/75">
                {lang === 'fa'
                  ? 'برای کپی کردن کد HEX روی هر رنگ کلیک کنید.'
                  : 'Click any swatch to copy its HEX code directly to your clipboard.'}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {COLOR_PALETTE.map((swatch) => {
                const isCopied = copiedHex === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    className="group text-start rounded-[2rem] border-2 border-gw-black bg-white overflow-hidden shadow-[0_6px_0_#111111] hover:-translate-y-1 transition-all flex flex-col justify-between"
                  >
                    <div
                      className="h-36 w-full p-4 flex flex-col justify-between"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      <div className="flex justify-end">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-bold inline-flex items-center gap-1.5 ${
                            swatch.textDark
                              ? 'bg-black/10 text-gw-black'
                              : 'bg-white/15 text-white'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3" />
                              {lang === 'fa' ? 'کپی شد' : 'Copied'}
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              {swatch.hex}
                            </>
                          )}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          swatch.textDark ? 'text-gw-black/75' : 'text-white/75'
                        }`}
                      >
                        CMYK {swatch.cmyk}
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="font-black text-sm mb-1">{swatch.name[lang]}</div>
                      <p className="text-xs text-gw-black/70 leading-relaxed">
                        {swatch.role[lang]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* UI Button Guidelines: DO vs DON'T */}
          <div className="rounded-[2.5rem] bg-white border-2 border-gw-black p-6 sm:p-10 shadow-[0_10px_0_#111111]">
            <div className="max-w-3xl mb-8">
              <h3 className="text-2xl sm:text-3xl font-black mb-2">
                {lang === 'fa'
                  ? 'قانون طلایی دکمه‌ها در رابط کاربری گرینویچ'
                  : 'Golden UI Rule: Pill-Shaped Chubby Buttons'}
              </h3>
              <p className="text-sm sm:text-base text-gw-black/75 leading-relaxed">
                {lang === 'fa'
                  ? 'دکمه‌ها به هیچ عنوان نباید مربعی یا زاویه‌دار باشند. تمام دکمه‌ها باید کاملاً گرد (Pill-shaped / Rounded-full) با ارتفاع و پدینگ عمودی بیشتر از حد استاندارد طراحی شوند تا حس تپل، نرم و بازیگوش برند حفظ شود.'
                  : 'Buttons must NEVER be square or angular. Every CTA is completely pill-shaped (rounded-full) with taller-than-standard vertical padding to mirror the chubby, soft, playful GreenWich persona.'}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* DO */}
              <div className="rounded-[2rem] bg-emerald-50 border-2 border-emerald-700/40 p-6 flex flex-col justify-between gap-6">
                <div className="flex items-center gap-2 text-emerald-800 font-black">
                  <CheckCircle2 className="w-5 h-5" />
                  {lang === 'fa' ? 'درست (DO) — کاملاً گرد و تپل' : 'DO — Fully Rounded-Full & Chubby'}
                </div>
                <div className="flex flex-wrap items-center gap-3 py-2">
                  <button type="button" className="gw-btn-primary">
                    {lang === 'fa' ? 'سفارش ساندویچ' : 'Order Now'}
                  </button>
                  <button type="button" className="gw-btn-dark">
                    {lang === 'fa' ? 'مشاهده منو' : 'View Menu'}
                  </button>
                  <button type="button" className="gw-btn-outline">
                    {lang === 'fa' ? 'لوکیشن شعب' : 'Locations'}
                  </button>
                </div>
                <code className="text-xs font-mono bg-white rounded-full px-4 py-2 border border-emerald-700/20 text-emerald-900 self-start">
                  rounded-full • py-4 px-8 • border-2
                </code>
              </div>

              {/* DON'T */}
              <div className="rounded-[2rem] bg-red-50 border-2 border-red-600/35 p-6 flex flex-col justify-between gap-6">
                <div className="flex items-center gap-2 text-red-700 font-black">
                  <XCircle className="w-5 h-5" />
                  {lang === 'fa' ? 'نادرست (DON’T) — مربعی و زاویه‌دار' : 'DON’T — Sharp, Square, or Thin'}
                </div>
                <div className="flex flex-wrap items-center gap-3 py-2 opacity-60 pointer-events-none select-none">
                  <div className="bg-gw-yellow text-gw-black font-bold px-4 py-1.5 text-sm border border-gw-black">
                    {lang === 'fa' ? 'دکمه زاویه‌دار' : 'Sharp Button'}
                  </div>
                  <div className="bg-gw-black text-gw-yellow font-bold px-4 py-1.5 text-sm rounded-sm">
                    {lang === 'fa' ? 'ارتفاع کم' : 'Thin Padding'}
                  </div>
                </div>
                <span className="text-xs font-bold text-red-700/85">
                  {lang === 'fa'
                    ? 'با شخصیت نرم و دست‌نویس برند گرینویچ در تضاد است.'
                    : 'Conflicts with GreenWich’s soft, freehand, chubby-cheek personality.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 8. PHOTOGRAPHY & LIFESTYLE PLACEHOLDERS ==================== */}
      <section id="lifestyle" className="py-20 sm:py-28 bg-[#F6EFE0] border-t-2 border-gw-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="gw-pill-badge bg-gw-yellow text-gw-black border-gw-black mb-4">
              <Camera className="w-3.5 h-3.5" />
              {lang === 'fa' ? 'فصل ۰۷ — عکاسی لایف‌استایل و موشن' : 'Chapter 07 — Lifestyle & Motion Slots'}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-4">
              {lang === 'fa'
                ? 'جایگاه عکاسی تجربه غذا خوردن و ریل موشن'
                : 'Customer Eating Photography & Motion Reel'}
            </h2>
            <p className="text-base sm:text-lg text-gw-black/75 leading-relaxed">
              {lang === 'fa'
                ? 'اولویت دوم محتوای تصویری برندبوک، ثبت لبخند واقعی مشتریان هنگام گاز زدن به ساندویچ و پخش ویدیوی اصلی موشن تبدیل حرف «چ» است.'
                : 'Priority 2 visual assets reserve dedicated editorial slots for authentic customer-eating photography and the master frame-by-frame "چ" transition video.'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Slot 1: Lifestyle Eating Close-up */}
            <div className="rounded-[2.25rem] border-2 border-dashed border-gw-black/40 bg-white/80 p-7 flex flex-col justify-between min-h-[280px]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-gw-yellow text-gw-black px-3.5 py-1 text-xs font-extrabold border border-gw-black">
                  {lang === 'fa' ? 'جایگاه عکس ۰۱' : 'Photo Slot 01'}
                </span>
                <Camera className="w-5 h-5 text-gw-black/50" />
              </div>
              <div className="my-6">
                <h3 className="text-xl font-black mb-2">
                  {lang === 'fa'
                    ? 'کلوزآپ لحظه گاز زدن و لبخند'
                    : 'Authentic Bite & Smile Close-Up'}
                </h3>
                <p className="text-sm text-gw-black/70 leading-relaxed">
                  {lang === 'fa'
                    ? 'ثبت حس واقعی شعار «جایی که غذا لبخند به لبتان می‌آورد» با نور طبیعی گرم و کاغذ پیچش کرافت در دست مشتری.'
                    : 'Capturing "Where Food Makes You Smile" in warm candid lighting with the kraft-wrapped sandwich in frame.'}
                </p>
              </div>
              <div className="text-xs font-mono text-gw-black/55">
                RATIO 4:5 • WARM NATURAL LIGHT
              </div>
            </div>

            {/* Slot 2: Street & Friends Lifestyle */}
            <div className="rounded-[2.25rem] border-2 border-dashed border-gw-black/40 bg-white/80 p-7 flex flex-col justify-between min-h-[280px]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-gw-yellow text-gw-black px-3.5 py-1 text-xs font-extrabold border border-gw-black">
                  {lang === 'fa' ? 'جایگاه عکس ۰۲' : 'Photo Slot 02'}
                </span>
                <Camera className="w-5 h-5 text-gw-black/50" />
              </div>
              <div className="my-6">
                <h3 className="text-xl font-black mb-2">
                  {lang === 'fa'
                    ? 'تجربه جمعی کنار ویترین «خطر سقوط با شکم»'
                    : 'Street Hangout by the Storefront'}
                </h3>
                <p className="text-sm text-gw-black/70 leading-relaxed">
                  {lang === 'fa'
                    ? 'عکاسی خیابانی از مشتریان با جعبه‌های همبرگر مهرشده در مقابل شیشه دودی و نوارهای هشدار زرد گرینویچ.'
                    : 'Candid street photography of friends holding stamped burger boxes right outside the caution-taped storefront.'}
                </p>
              </div>
              <div className="text-xs font-mono text-gw-black/55">
                RATIO 4:5 • STREET EDITORIAL
              </div>
            </div>

            {/* Slot 3: Master Motion Video Export */}
            <div className="rounded-[2.25rem] border-2 border-gw-black bg-gw-black text-white p-7 flex flex-col justify-between min-h-[280px] shadow-[0_8px_0_#FFD400]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-gw-yellow text-gw-black px-3.5 py-1 text-xs font-extrabold">
                  {lang === 'fa' ? 'جایگاه ویدیو موشن' : 'Master Motion Slot'}
                </span>
                <Film className="w-5 h-5 text-gw-yellow" />
              </div>
              <div className="my-6">
                <h3 className="text-xl font-black text-gw-yellow mb-2">
                  {lang === 'fa'
                    ? 'ویدیوی اصلی تغییر فریم «چ»'
                    : 'Master "چ" Frame-by-Frame Reel'}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {lang === 'fa'
                    ? 'آماده جایگذاری فایل MP4/WebM انیمیشن رسمی تبدیل حرف «چ» به صورت لپ‌پر برای پخش خودکار در صفحه اصلی و شبکه‌های اجتماعی.'
                    : 'Ready for the final MP4/WebM export of the frame-by-frame "چ" to chubby-cheek character animation.'}
                </p>
              </div>
              <a
                href="#anatomy"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F9B548] text-gw-black font-extrabold px-5 py-3 text-xs hover:bg-amber-300 transition-colors"
              >
                {lang === 'fa' ? 'مشاهده آناتومی لوگوی Final B' : 'Inspect Final B Logo Anatomy'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-gw-black text-white py-14 border-t-4 border-gw-yellow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="rounded-3xl bg-white px-4 py-2 border-2 border-gw-yellow">
              <GreenwichLogo className="w-28 h-auto" />
            </div>
            <div>
              <div className="font-black text-lg text-gw-yellow">
                {BRAND_META.name[lang]} — Final B
              </div>
              <div className="text-xs text-white/65">{BRAND_META.tagline[lang]}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#top"
              className="rounded-full bg-white/10 hover:bg-gw-yellow hover:text-gw-black text-white font-extrabold px-6 py-3 text-xs transition-colors"
            >
              {lang === 'fa' ? 'بازگشت به بالا ↑' : 'Back to Top ↑'}
            </a>
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'fa' ? 'en' : 'fa'))}
              className="rounded-full bg-gw-yellow text-gw-black font-extrabold px-6 py-3 text-xs"
            >
              {lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی'}
            </button>
          </div>
        </div>
      </footer>

      {/* ==================== HIGH-RES LIGHTBOX ==================== */}
      <Lightbox
        item={lightboxItem}
        lang={lang}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}

export default App;
