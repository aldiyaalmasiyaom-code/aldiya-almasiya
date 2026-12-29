import { Hammer, PhoneCall, SearchCheck, ShieldCheck } from 'lucide-react';
import { WORK_STEPS } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, WaveDivider, WhatsAppIcon } from './BrandGraphics';

const STEP_ICONS = {
  message: WhatsAppIcon,
  phone: PhoneCall,
  search: SearchCheck,
  hammer: Hammer,
  check: ShieldCheck,
};

export function WorkStepsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#F0F9FF] overflow-x-clip">
      <WaveDivider topColor="#FFFFFF" bottomColor="#F0F9FF" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-sm font-extrabold text-[#1476C6] mb-2">
            {t({ ar: 'رِحْلَةٌ بَسِيطَةٌ وَوَاضِحَةٌ', en: 'Simple & Clear Process' })}
          </p>
          <h2 className="font-display font-black text-[clamp(1.75rem,3.3vw,2.65rem)] text-[#0B3C7A] leading-tight text-balance">
            {t({ ar: 'خُطُوَاتُ العَمَلِ مَعَنَا', en: 'How We Work' })}
          </h2>
          <div className="w-28 h-[2px] gold-hairline mx-auto mt-4" aria-hidden="true" />
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <div
            className="hidden lg:block absolute top-8 start-[10%] end-[10%] h-[2px] bg-gradient-to-l from-[#1476C6]/25 via-[#C9A44C]/65 to-[#1476C6]/25 pointer-events-none"
            aria-hidden="true"
          />

          {WORK_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[step.icon];
            return (
              <Reveal
                key={step.number.en}
                delay={index * 70}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-16 h-16 rounded-full bg-white ring-2 ring-[#1476C6]/30 shadow-[0_14px_30px_-10px_rgba(11,60,122,0.24)] flex items-center justify-center text-[#1476C6] mb-4">
                  <Icon className="w-6 h-6" />
                  <span className="absolute -top-1.5 -end-1.5 w-7 h-7 rounded-full gradient-brand-joy text-white text-xs font-extrabold flex items-center justify-center ring-2 ring-white tabular-nums">
                    {t(step.number)}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-lg text-[#0B3C7A] leading-snug">
                  {t(step.title)}
                </h3>
                <p className="mt-2 text-sm text-[#4A6585] leading-relaxed max-w-[230px]">
                  {t(step.description)}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>

      <WaveDivider topColor="#F0F9FF" bottomColor="#FFFFFF" />
    </section>
  );
}
