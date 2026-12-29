import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './BrandGraphics';

export function FaqSection() {
  const { t, isRtl } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-white py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-sm font-extrabold text-[#1476C6] mb-2">
            {t({ ar: 'إِجَابَاتٌ وَاضِحَةٌ وَمُبَاشِرَةٌ', en: 'Clear & Direct Answers' })}
          </p>
          <h2 className="font-display font-black text-[clamp(1.75rem,3.3vw,2.65rem)] text-[#0B3C7A] leading-tight text-balance">
            {t({ ar: 'الأَسْئِلَةُ الشَّائِعَةُ', en: 'Frequently Asked Questions' })}
          </h2>
          <div className="w-28 h-[2px] gold-hairline mx-auto mt-4" aria-hidden="true" />
        </Reveal>

        <div className="flex flex-col gap-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl transition-all duration-200 ring-1 ${
                  isOpen
                    ? 'bg-[#F4FAFF] ring-[#1476C6]/35 shadow-[0_12px_30px_-18px_rgba(11,60,122,0.2)]'
                    : 'bg-white ring-[#DFF2FF] hover:ring-[#7ED3E8]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className={`w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 min-h-[56px] ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                >
                  <span className="font-display font-extrabold text-base sm:text-lg text-[#0B3C7A] leading-snug">
                    {t(item.question)}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'gradient-brand-joy text-white rotate-180'
                        : 'bg-[#EAF6FF] text-[#1476C6]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-6 pb-5 pt-0 text-[15px] text-[#102A49]/90 leading-relaxed"
                  >
                    <div className="h-px w-full bg-[#DFF2FF] mb-4" aria-hidden="true" />
                    <p>{t(item.answer)}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
