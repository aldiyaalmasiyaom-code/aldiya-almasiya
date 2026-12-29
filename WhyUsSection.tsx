import { Award, DropletOff, Sun, Target } from 'lucide-react';
import { ASSETS, COMPANY, WHY_US_ITEMS } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { OmaniHeritageBackdrop, Reveal, SafeImage, WaveDivider } from './BrandGraphics';

const WHY_ICONS = {
  target: Target,
  dropletOff: DropletOff,
  sunShield: Sun,
  award: Award,
};

export function WhyUsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="why-us"
      className="relative bg-gradient-to-b from-[#E8F6FE] via-[#DEF2FD] to-[#EAF7FF] overflow-x-clip"
    >
      <WaveDivider topColor="#FFFFFF" bottomColor="#E8F6FE" />

      <OmaniHeritageBackdrop className="absolute bottom-6 inset-x-0 w-full h-44 text-[#1476C6]/10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-sm font-extrabold text-[#1476C6] mb-2">
                {t({ ar: 'قِيَمُنَا وَجَوْدَةُ عَمَلِنَا', en: 'Our Standards & Care' })}
              </p>
              <h2 className="font-display font-black text-[clamp(1.75rem,3.3vw,2.65rem)] text-[#0B3C7A] leading-tight text-balance">
                {t({ ar: 'لِمَاذَا الضِّيَاءُ المَاسِيَّةُ؟', en: 'Why Choose Aldiya Almasiya?' })}
              </h2>
              <div className="w-28 h-[2px] gold-hairline mt-4 mb-4" aria-hidden="true" />
              <p className="text-base text-[#102A49]/85 leading-relaxed max-w-2xl mb-8 font-medium">
                {t({
                  ar: 'لِأَنَّ الجَوْدَةَ تَظْهَرُ فِي التَّفَاصِيلِ: مِنَ الحَوَافِّ وَالزَّوَايَا إِلَى المَوَاسِيرِ وَالتَّكْيِيفِ وَالخَزَّانَاتِ.',
                  en: 'Because true quality shows in the details — edges, corners, pipes, AC bases, and tanks.',
                })}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_US_ITEMS.map((item, idx) => {
                const Icon = WHY_ICONS[item.icon];
                return (
                  <Reveal key={item.id} delay={idx * 70}>
                    <div className="h-full p-5 sm:p-6 rounded-2xl bg-white/95 ring-1 ring-[#1476C6]/15 shadow-[0_14px_34px_-18px_rgba(11,60,122,0.2)] flex flex-col gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7ED3E8] via-[#1CA3D1] to-[#0B3C7A] text-white flex items-center justify-center shadow-[0_8px_18px_-8px_rgba(20,118,198,0.5)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#0B3C7A]">
                        {t(item.title)}
                      </h3>
                      <p className="text-sm text-[#4A6585] leading-relaxed">
                        {t(item.description)}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="relative rounded-[2.2rem] overflow-hidden bg-white ring-2 ring-white shadow-[0_26px_60px_-22px_rgba(11,60,122,0.3)]">
                <div className="absolute top-0 inset-x-0 h-[3px] gold-hairline z-10" aria-hidden="true" />
                <SafeImage
                  src={ASSETS.heroVilla}
                  alt={t({
                    ar: 'فيلا عُمانية بيضاء حديثة محمية بالعزل',
                    en: 'Modern white Omani villa protected by waterproofing',
                  })}
                  fallbackTitle={t({ ar: 'حماية تدوم', en: 'Lasting protection' })}
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                />
                <div className="p-6 bg-white">
                  <p className="font-display font-extrabold text-lg gradient-text-brand">
                    {t(COMPANY.slogan)}
                  </p>
                  <p className="mt-1.5 text-sm text-[#4A6585] leading-relaxed">
                    {t({
                      ar: 'نَحْمِي بَيْتَكَ فِي أَجْوَاءِ صَلَالَةَ وَسَلْطَنَةِ عُمَانَ مِنْ رُطُوبَةِ الخَرِيفِ وَحَرَارَةِ الصَّيْفِ.',
                      en: 'Protecting homes across Salalah and Oman from monsoon dampness and summer heat.',
                    })}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <WaveDivider topColor="#EAF7FF" bottomColor="#FFFFFF" withGoldEdge />
    </section>
  );
}
