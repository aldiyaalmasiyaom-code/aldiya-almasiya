import { CheckCircle2, Headset, Layers, ShieldCheck } from 'lucide-react';
import { COMPANY, TRUST_ITEMS } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './BrandGraphics';

const ICONS = {
  headset: Headset,
  shield: ShieldCheck,
  check: CheckCircle2,
  layers: Layers,
};

export function TrustBar() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t({ ar: 'مزايا الضياء الماسية', en: 'Aldiya Almasiya highlights' })}
      className="relative bg-white py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TRUST_ITEMS.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#F4FAFF] to-[#E9F6FE] hover:from-[#EAF6FF] hover:to-[#DFF2FF] transition-all duration-200 ring-1 ring-[#1476C6]/15 shadow-[0_8px_22px_-12px_rgba(11,60,122,0.14)]"
                >
                  <div className="w-12 h-12 rounded-full gradient-brand-joy text-white flex items-center justify-center shrink-0 shadow-[0_8px_18px_-6px_rgba(20,118,198,0.55)] ring-2 ring-[#E8CF82]/60">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display font-extrabold text-[15px] text-[#0B3C7A] leading-snug">
                      {t(item.title)}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4A6585] mt-0.5 leading-snug">
                      {t(item.subtitle)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Crisp About Strip derived from the user's official About Us paragraph */}
        <Reveal delay={80} className="mt-8">
          <div className="relative rounded-3xl bg-gradient-to-r from-[#0B3C7A]/[0.03] via-[#DFF2FF]/45 to-[#0B3C7A]/[0.03] ring-1 ring-[#1476C6]/12 px-6 py-6 sm:px-10 sm:py-7 text-center max-w-4xl mx-auto">
            <p className="text-[15px] sm:text-base text-[#102A49] leading-[1.9] font-medium">
              {t(COMPANY.aboutParagraph)}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
