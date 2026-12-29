import { useState } from 'react';
import { ArrowLeftRight, Play, X, ZoomIn } from 'lucide-react';
import { ASSETS, COMPARISON_CASES, MEDIA_SHOWCASE } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SafeImage } from './BrandGraphics';

export function BeforeAfterSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<'roof' | 'bathroom'>('roof');
  const [position, setPosition] = useState(50);
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; title: string } | null>(null);

  const current =
    COMPARISON_CASES.find((item) => item.id === activeId) ?? COMPARISON_CASES[0];

  const handleTabSwitch = (id: 'roof' | 'bathroom') => {
    setActiveId(id);
    setPosition(50);
  };

  return (
    <section id="works" className="relative bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-sm font-extrabold text-[#1476C6] mb-2">
            {t({ ar: 'أَعْمَالُنَا وَالفَرْقُ الوَاضِحُ', en: 'Our Work & Visible Results' })}
          </p>
          <h2 className="font-display font-black text-[clamp(1.75rem,3.3vw,2.65rem)] text-[#0B3C7A] leading-tight text-balance">
            {t({ ar: 'قَبْلَ وَبَعْدَ المُعَالَجَةِ', en: 'Before & After Treatment' })}
          </h2>
          <div className="w-28 h-[2px] gold-hairline mx-auto mt-4 mb-4" aria-hidden="true" />
          <p className="text-base text-[#4A6585] leading-relaxed">
            {t({
              ar: 'اسْحَبِ المُؤَشِّرَ يَمِينًا أَوْ يَسَارًا لِمُشَاهَدَةِ الفَرْقِ بَيْنَ الحَالَةِ المُتَضَرِّرَةِ وَالنَّتِيجَةِ المَعْزُولَةِ.',
              en: 'Drag the slider left or right to compare damaged vs. protected surfaces.',
            })}
          </p>
        </Reveal>

        {/* Interactive Case Switcher */}
        <div className="flex justify-center mb-8">
          <div
            className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#EAF6FF] ring-1 ring-[#1476C6]/20"
            role="tablist"
            aria-label={t({ ar: 'اختيار نموذج المقارنة', en: 'Choose comparison case' })}
          >
            {COMPARISON_CASES.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabSwitch(item.id)}
                  className={`px-5 sm:px-7 py-2.5 rounded-full text-sm font-bold transition-all duration-200 whitespace-nowrap min-h-[42px] ${
                    isActive
                      ? 'gradient-brand-joy text-white shadow-[0_8px_20px_-8px_rgba(11,60,122,0.5)]'
                      : 'text-[#0B3C7A] hover:bg-white/80'
                  }`}
                >
                  {t(item.tabLabel)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Slider Container */}
        <Reveal>
          <div className="max-w-4xl mx-auto">
            <div className="mb-4 text-center">
              <h3 className="font-display font-extrabold text-xl text-[#0B3C7A]">
                {t(current.title)}
              </h3>
              <p className="text-sm text-[#4A6585] mt-1">{t(current.description)}</p>
            </div>

            <div
              className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-[2rem] overflow-hidden select-none shadow-[0_24px_60px_-24px_rgba(11,60,122,0.3)] ring-2 ring-[#DFF2FF] bg-[#EAF6FF]"
              dir="ltr"
            >
              <SafeImage
                src={current.afterImage}
                alt={t(current.afterAlt)}
                fallbackTitle={t(current.afterLabel)}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <SafeImage
                  src={current.beforeImage}
                  alt={t(current.beforeAlt)}
                  fallbackTitle={t(current.beforeLabel)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <span
                className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#0B3C7A]/85 backdrop-blur-sm text-white text-xs sm:text-sm font-bold shadow pointer-events-none"
                dir="auto"
              >
                {t(current.beforeLabel)}
              </span>
              <span
                className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#1476C6]/92 backdrop-blur-sm text-white text-xs sm:text-sm font-bold shadow pointer-events-none"
                dir="auto"
              >
                {t(current.afterLabel)}
              </span>

              <div
                className="absolute inset-y-0 w-[3px] bg-white shadow-[0_0_14px_rgba(11,60,122,0.45)] pointer-events-none"
                style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-[#0B3C7A] ring-[3px] ring-[#1476C6] shadow-[0_8px_24px_rgba(11,60,122,0.35)] flex items-center justify-center">
                  <ArrowLeftRight className="w-5 h-5" />
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label={t({
                  ar: 'شريط المقارنة بين قبل وبعد المعالجة',
                  en: 'Before and after comparison slider',
                })}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>
          </div>
        </Reveal>

        {/* Real Attached Media Gallery: Tank Cleaning Video + 3 Official Posters */}
        <Reveal delay={100} className="mt-16 max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="font-display font-black text-2xl sm:text-3xl text-[#0B3C7A]">
              {t({
                ar: 'مَعْرِضُ الفِيدْيُو وَالمُلْصَقَاتِ التَّوْضِيحِيَّةِ',
                en: 'Video & Service Showcase Gallery',
              })}
            </h3>
            <p className="text-sm sm:text-base text-[#4A6585] mt-1.5">
              {t({
                ar: 'مَشَاهِدُ تَوْضِيحِيَّةٌ لِتَنْظِيفِ وَعَزْلِ خَزَّانَاتِ المِيَاهِ وَكَشْفِ التَّسَرُّبَاتِ',
                en: 'Illustrative showcases of tank cleaning, sun insulation & leak detection',
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Attached Tank Cleaning Video */}
            <div className="lg:col-span-4 rounded-[1.85rem] overflow-hidden bg-[#0B3C7A] ring-2 ring-[#C9A44C]/55 shadow-[0_20px_50px_-20px_rgba(11,60,122,0.36)] flex flex-col">
              <div className="px-5 py-3.5 bg-gradient-to-r from-[#0B3C7A] to-[#1476C6] text-white flex items-center gap-2">
                <Play className="w-4 h-4 text-[#E8CF82] fill-[#E8CF82]" />
                <span className="font-display font-bold text-sm">
                  {t({
                    ar: 'فِيدْيُو تَنْظِيفِ خَزَّانَاتِ المِيَاهِ قَبْلَ وَبَعْدَ',
                    en: 'Tank Cleaning Video (Before & After)',
                  })}
                </span>
              </div>
              <div className="flex-1 bg-[#082D5C] flex items-center justify-center min-h-[380px]">
                <video
                  src={ASSETS.tankCleanVideo}
                  poster={ASSETS.posterTankClean}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full max-h-[500px] object-contain"
                />
              </div>
            </div>

            {/* 3 Official Posters with Zoom Lightbox */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {MEDIA_SHOWCASE.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxSrc({ src: item.src, title: t(item.title) })}
                  className="group text-start rounded-[1.5rem] overflow-hidden bg-white ring-1 ring-[#CBE9F8] shadow-[0_14px_34px_-18px_rgba(11,60,122,0.22)] hover:shadow-[0_22px_48px_-18px_rgba(20,118,198,0.34)] transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EAF6FF]">
                    <SafeImage
                      src={item.src}
                      alt={t(item.title)}
                      fallbackTitle={t(item.title)}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0B3C7A]/0 group-hover:bg-[#0B3C7A]/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity w-11 h-11 rounded-full bg-white text-[#0B3C7A] shadow-lg flex items-center justify-center">
                        <ZoomIn className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h4 className="font-display font-extrabold text-sm text-[#0B3C7A] leading-snug">
                      {t(item.title)}
                    </h4>
                    <p className="text-xs text-[#4A6585] mt-1 leading-relaxed">
                      {t(item.subtitle)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Simple Poster Lightbox Modal */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[100] bg-[#082D5C]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxSrc.title}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label={t({ ar: 'إغلاق الصورة', en: 'Close image' })}
              className="self-end w-10 h-10 rounded-full bg-white text-[#0B3C7A] shadow-lg flex items-center justify-center hover:bg-[#DFF2FF] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.title}
              className="max-h-[78vh] w-auto rounded-2xl shadow-2xl ring-2 ring-white/50 object-contain bg-white"
            />
            <p className="text-white font-display font-bold text-sm sm:text-base text-center">
              {lightboxSrc.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
