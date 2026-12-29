import { ArrowDown, Clock, MapPin, Sparkles, Volume2 } from 'lucide-react';
import { ASSETS, COMPANY, buildWhatsAppUrl } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { OmaniHeritageBackdrop, SafeImage, WaveDivider, WhatsAppIcon } from './BrandGraphics';

interface HeroSectionProps {
  onOpenMasi: () => void;
  onPlayWelcome: () => void;
  isPlayingWelcome: boolean;
}

export function HeroSection({
  onOpenMasi,
  onPlayWelcome,
  isPlayingWelcome,
}: HeroSectionProps) {
  const { t, isRtl } = useLanguage();

  const heroWaUrl = buildWhatsAppUrl(
    t({
      ar: 'السلام عليكم، عاوز أستفسر عن عزل الأسطح أو كشف التسربات أو تنظيف الخزانات وطلب استشارة مجانية. أنا في محافظة ظفار.',
      en: 'Hello Aldiya Almasiya, I would like to inquire about your services and request a free consultation in Dhofar.',
    })
  );

  return (
    <section
      id="home"
      className="relative pt-[70px] water-hero-bg overflow-x-clip"
    >
      {/* Sunlit water caustics shimmer overlay (Pinterest moodboard vibe) */}
      <div className="pointer-events-none absolute inset-0 caustic-overlay" aria-hidden="true" />

      {/* Subtle floating water light bubbles */}
      <div className="pointer-events-none select-none overflow-hidden absolute inset-0" aria-hidden="true">
        <div className="animate-bubble-1 absolute top-24 end-[8%] w-28 h-28 rounded-full bg-white/50 blur-[1px] ring-1 ring-white/80" />
        <div className="animate-bubble-2 absolute top-44 start-[10%] w-16 h-16 rounded-full bg-[#7ED3E8]/35 ring-1 ring-white/75" />
        <div className="animate-bubble-3 absolute bottom-32 end-[42%] w-12 h-12 rounded-full bg-[#E8CF82]/30 ring-1 ring-white/70" />
      </div>

      {/* Faint Omani fort & palm silhouette */}
      <OmaniHeritageBackdrop className="absolute bottom-8 sm:bottom-12 inset-x-0 w-full h-44 sm:h-56 text-[#1476C6]/12" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Content Column */}
          <div
            className={`lg:col-span-6 flex flex-col items-center ${
              isRtl ? 'lg:items-start text-center lg:text-right' : 'lg:items-start text-center lg:text-left'
            }`}
          >
            {/* Emblem + Arabic/English Brand Identity */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-5">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-[3px] ring-[#C9A44C]/80 shadow-[0_18px_40px_-10px_rgba(11,60,122,0.34)] bg-white logo-gleam-wrap shrink-0">
                <img
                  src={COMPANY.logoSrc}
                  alt={t({
                    ar: 'شعار الضياء الماسية - ALDIYA ALMASIYA',
                    en: 'Aldiya Almasiya Official Logo',
                  })}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className={`flex flex-col items-center ${isRtl ? 'sm:items-start' : 'sm:items-start'}`}>
                <p className="font-display font-black text-3xl sm:text-4xl gradient-text-brand leading-tight">
                  {t({ ar: COMPANY.nameArDiacritics, en: COMPANY.nameEn })}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="h-px w-6 bg-[#C9A44C]" aria-hidden="true" />
                  <span
                    className="text-xs sm:text-sm font-bold tracking-[0.16em] text-[#0B3C7A]/85 uppercase"
                    dir="ltr"
                  >
                    {COMPANY.nameEn}
                  </span>
                  <span className="h-px w-6 bg-[#C9A44C]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display font-bold text-sm sm:text-base text-[#1476C6]">
                  {t({ ar: COMPANY.specialtyAr, en: COMPANY.specialtyEn })}
                </p>
              </div>
            </div>

            <div className="w-44 h-[2px] gold-hairline mb-5" aria-hidden="true" />

            {/* Dominant Hook Headline */}
            <h1 className="font-display font-black text-[clamp(2.15rem,4.5vw,3.6rem)] leading-[1.24] text-[#0B3C7A] text-balance">
              {t(COMPANY.heroHook)}
            </h1>

            <p className="mt-3.5 text-lg sm:text-xl font-extrabold text-[#1476C6]">
              {t(COMPANY.slogan)}
            </p>
            <p className="mt-2.5 text-base sm:text-lg text-[#102A49]/90 max-w-xl leading-relaxed font-medium">
              {t(COMPANY.heroSupport)}
            </p>

            {/* Location & Working Hours inline (no pill clutter) */}
            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1.5 text-sm font-semibold text-[#0B3C7A]/85">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C9A44C] shrink-0" />
                <span>{t(COMPANY.location)}</span>
              </span>
              <span className="hidden sm:inline text-[#1476C6]/50" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#1476C6] shrink-0" />
                <span>{t(COMPANY.hours)}</span>
              </span>
            </div>

            {/* Primary & Interactive Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#15803D] to-[#16A34A] hover:from-[#166534] hover:to-[#15803D] text-white font-bold text-base shadow-[0_14px_28px_-10px_rgba(21,128,61,0.65)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[50px]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{t({ ar: 'وَاتْسَاب', en: 'WhatsApp' })}</span>
                <span className="tabular-nums font-extrabold tracking-wide" dir="ltr">
                  {COMPANY.phoneDisplay}
                </span>
              </a>

              <button
                type="button"
                onClick={onPlayWelcome}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full gradient-brand-joy text-white font-bold text-base shadow-[0_14px_28px_-10px_rgba(20,118,198,0.6)] ring-1 ring-[#E8CF82]/60 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[50px]"
              >
                {isPlayingWelcome ? (
                  <span className="flex items-end gap-[2px] h-4 w-4 shrink-0" aria-hidden="true">
                    <span className="w-[3px] h-full bg-[#E8CF82] rounded-full eq-bar-1 origin-bottom" />
                    <span className="w-[3px] h-full bg-white rounded-full eq-bar-2 origin-bottom" />
                    <span className="w-[3px] h-full bg-[#7ED3E8] rounded-full eq-bar-3 origin-bottom" />
                    <span className="w-[3px] h-full bg-white rounded-full eq-bar-4 origin-bottom" />
                  </span>
                ) : (
                  <Volume2 className="w-5 h-5 text-[#E8CF82] shrink-0" />
                )}
                <span>
                  {isPlayingWelcome
                    ? t({ ar: 'إِيقَافُ التَّرْحِيبِ', en: 'Stop Greeting' })
                    : t({ ar: 'اسْمَعْ تَرْحِيبَ مَاسِي', en: 'Hear Omani Welcome' })}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenMasi}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F5FBFF] text-[#0B3C7A] font-bold text-base shadow-[0_10px_24px_-10px_rgba(11,60,122,0.2)] ring-1 ring-[#1476C6]/30 hover:ring-[#C9A44C] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[50px]"
              >
                <Sparkles className="w-4 h-4 text-[#C9A44C] shrink-0" />
                <span>{t({ ar: 'كَلِّمْ مَاسِي الذَّكِيَّ', en: 'Chat with Masi AI' })}</span>
              </button>
            </div>

            <a
              href="#services"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#1476C6] hover:text-[#0B3C7A] transition-colors"
            >
              <span>{t({ ar: 'اسْتَكْشِفْ خَدَمَاتِنَا وَأَعْمَالَنَا', en: 'Explore our services & work' })}</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

          {/* Visual Showcase Column featuring the user's dramatic Split Roof Protection visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2.2rem] overflow-hidden shadow-[0_28px_68px_-22px_rgba(11,60,122,0.34)] ring-2 ring-white bg-white">
              <div className="absolute top-0 inset-x-0 h-[3px] gold-hairline z-10" aria-hidden="true" />
              <SafeImage
                src={ASSETS.roofSplit}
                alt={t({
                  ar: 'حماية السطح من المطر والشمس بالواتر بروف السعودي',
                  en: 'Split roof protection showing waterproof performance under rain and Oman sun',
                })}
                fallbackTitle={t({ ar: 'حماية الأسطح', en: 'Roof Protection' })}
                loading="eager"
                className="w-full h-[320px] sm:h-[420px] lg:h-[490px] object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B3C7A]/70 via-[#0B3C7A]/20 to-transparent pointer-events-none flex items-end justify-between p-5 text-white"
                aria-hidden="true"
              >
                <span className="text-sm sm:text-base font-extrabold drop-shadow">
                  {t({ ar: 'حِمَايَةٌ مَائِيَّةٌ وَحَرَارِيَّةٌ', en: 'Water & Heat Shield' })}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#E8CF82] drop-shadow">
                  {t({ ar: 'صَلَالَةُ • ظُفَارُ', en: 'Salalah • Dhofar' })}
                </span>
              </div>
            </div>

            {/* Secondary circular Omani villa / droplet floating accent */}
            <div className="hidden sm:block absolute -bottom-7 start-6 w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden ring-4 ring-white shadow-[0_16px_34px_-10px_rgba(11,60,122,0.34)] bg-[#DFF2FF]">
              <SafeImage
                src={ASSETS.waterproofDroplets}
                alt={t({
                  ar: 'قطرات ماء تنزلق عن سطح معزول بالواتر بروف',
                  en: 'Water droplets beading off waterproofed surface',
                })}
                fallbackTitle={t({ ar: 'عزل مائي', en: 'Waterproof' })}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <WaveDivider topColor="transparent" bottomColor="#FFFFFF" withGoldEdge />
    </section>
  );
}
