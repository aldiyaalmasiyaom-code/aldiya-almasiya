import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Droplets,
  Home,
  Layers,
  ShowerHead,
  Waves,
} from 'lucide-react';
import { QUICK_REPLIES, QUICK_WA_BUTTONS, buildWhatsAppUrl } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, WhatsAppIcon } from './BrandGraphics';

const BTN_ICONS = {
  droplet: Droplets,
  roof: Home,
  wall: Layers,
  shower: ShowerHead,
  tank: Waves,
  message: WhatsAppIcon,
};

export function QuickWhatsAppSection() {
  const { t, isRtl } = useLanguage();
  const [activeReplyKey, setActiveReplyKey] = useState<string>(QUICK_REPLIES[0].key);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeReply =
    QUICK_REPLIES.find((r) => r.key === activeReplyKey) ?? QUICK_REPLIES[0];

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="quick-wa" className="relative bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-extrabold text-[#1476C6] mb-2">
            {t({ ar: 'رَسَائِلُ جَاهِزَةٌ بِلَمْسَةٍ وَاحِدَةٍ', en: 'One-Tap Ready Messages' })}
          </p>
          <h2 className="font-display font-black text-[clamp(1.75rem,3.3vw,2.65rem)] text-[#0B3C7A] leading-tight text-balance">
            {t({ ar: 'ابْعَثْ لَنَا عَلَى طُولٍ', en: 'Message Us Instantly' })}
          </h2>
          <div className="w-28 h-[2px] gold-hairline mx-auto mt-4 mb-4" aria-hidden="true" />
          <p className="text-base text-[#4A6585] leading-relaxed">
            {t({
              ar: 'اخْتَرْ مُشْكِلَتَكَ وَسَيَفْتَحُ وَاتْسَاب بِالرِّسَالَةِ جَاهِزَةً لِلْإِرْسَالِ فَوْرًا عَلَى 75370818.',
              en: 'Pick your issue and WhatsApp opens ready to send immediately to 75370818.',
            })}
          </p>
        </Reveal>

        {/* 6 Big Cheerful Gradient Quick WhatsApp Buttons */}
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto">
            {QUICK_WA_BUTTONS.map((btn) => {
              const Icon = BTN_ICONS[btn.icon];
              const url = buildWhatsAppUrl(t(btn.message));
              return (
                <a
                  key={btn.id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden flex items-center justify-between gap-4 p-5 rounded-[1.5rem] gradient-brand-joy text-white shadow-[0_16px_34px_-16px_rgba(11,60,122,0.55)] ring-1 ring-[#E8CF82]/45 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_22px_42px_-16px_rgba(11,60,122,0.72)] min-h-[88px]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-white/15 ring-1 ring-white/25 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-[#E8CF82]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-extrabold text-base leading-snug">
                        {t(btn.label)}
                      </p>
                      <p className="text-xs text-[#DFF2FF] mt-0.5 leading-snug">
                        {t(btn.hint)}
                      </p>
                    </div>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/12 group-hover:bg-white/25 flex items-center justify-center shrink-0 transition-colors">
                    {isRtl ? (
                      <ArrowLeft className="w-4 h-4 text-[#E8CF82]" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#E8CF82]" />
                    )}
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>

        {/* Interactive WhatsApp Quick Replies & Welcome Info */}
        <Reveal delay={90} className="mt-12 max-w-4xl mx-auto">
          <div className="rounded-[2rem] bg-gradient-to-br from-[#F4FAFF] to-[#E8F6FE] ring-1 ring-[#1476C6]/18 p-5 sm:p-8 shadow-[0_18px_44px_-24px_rgba(11,60,122,0.2)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#0B3C7A]">
                {t({
                  ar: 'إِجَابَاتٌ وَرَسَائِلُ وَاتْسَاب السَّرِيعَةُ',
                  en: 'Instant WhatsApp Quick Replies',
                })}
              </h3>
              <span className="text-xs font-bold text-[#1476C6]">
                {t({
                  ar: 'اضْغَطْ عَلَى أَيِّ اخْتِصَارٍ لِتَصَفُّحِهِ أَوْ نَسْخِهِ',
                  en: 'Tap any shortcut to preview or copy',
                })}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-5" role="tablist">
              {QUICK_REPLIES.map((reply) => {
                const isActive = reply.key === activeReplyKey;
                return (
                  <button
                    key={reply.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveReplyKey(reply.key)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[38px] ${
                      isActive
                        ? 'bg-[#0B3C7A] text-white shadow-sm'
                        : 'bg-white text-[#0B3C7A] ring-1 ring-[#1476C6]/20 hover:bg-[#DFF2FF]'
                    }`}
                  >
                    /{t(reply.tag)}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white p-5 sm:p-6 ring-1 ring-[#CBE9F8] flex flex-col gap-4">
              <p className="text-[15px] text-[#102A49] leading-[1.9] font-medium">
                {t(activeReply.text)}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy(t(activeReply.text), activeReply.key)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAF6FF] hover:bg-[#DFF2FF] text-[#0B3C7A] text-xs sm:text-sm font-bold transition-colors min-h-[40px]"
                >
                  {copiedKey === activeReply.key ? (
                    <Check className="w-4 h-4 text-[#15803D]" />
                  ) : (
                    <Copy className="w-4 h-4 text-[#1476C6]" />
                  )}
                  <span>
                    {copiedKey === activeReply.key
                      ? t({ ar: 'تَمَّ النَّسْخُ!', en: 'Copied!' })
                      : t({ ar: 'نَسْخُ الرِّسَالَةِ', en: 'Copy Message' })}
                  </span>
                </button>

                <a
                  href={buildWhatsAppUrl(t(activeReply.text))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-bold transition-colors min-h-[40px]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{t({ ar: 'أَرْسِلْهَا عَلَى وَاتْسَاب', en: 'Send on WhatsApp' })}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
