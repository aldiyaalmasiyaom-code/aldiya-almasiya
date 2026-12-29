import { Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppIcon } from './BrandGraphics';

export function FloatingActions() {
  const { t } = useLanguage();

  const waUrl = buildWhatsAppUrl(
    t({
      ar: 'السلام عليكم، عاوز أستفسر عن عزل الأسطح أو عزل الحمامات أو تنظيف الخزانات. أنا في محافظة ظفار.',
      en: 'Hello, I want to inquire about roof/bathroom insulation or tank cleaning in Dhofar.',
    })
  );

  return (
    <>
      {/* Desktop / Tablet floating WhatsApp button at bottom left */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t({
          ar: `تواصل عبر واتساب على الرقم ${COMPANY.phoneDisplay}`,
          en: `Contact via WhatsApp ${COMPANY.phoneDisplay}`,
        })}
        className="hidden md:inline-flex fixed bottom-6 left-6 z-40 items-center gap-2.5 pl-5 pr-4 py-3.5 rounded-full bg-gradient-to-r from-[#15803D] to-[#16A34A] hover:from-[#166534] hover:to-[#15803D] text-white font-bold shadow-[0_14px_30px_-8px_rgba(21,128,61,0.7)] ring-2 ring-white/85 transition-all duration-200 hover:-translate-y-1"
      >
        <WhatsAppIcon className="w-6 h-6 shrink-0" />
        <span className="text-sm tabular-nums" dir="ltr">
          {COMPANY.phoneDisplay}
        </span>
      </a>

      {/* Compact Mobile Fixed Bottom Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DFF2FF] px-3 py-2 shadow-[0_-8px_24px_-12px_rgba(11,60,122,0.25)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-gradient-to-r from-[#15803D] to-[#16A34A] text-white font-bold text-sm min-h-[44px]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{t({ ar: 'واتساب', en: 'WhatsApp' })}</span>
          </a>
          <a
            href={`tel:${COMPANY.phoneHref}`}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-full gradient-brand-joy text-white font-bold text-sm min-h-[44px]"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span className="tabular-nums" dir="ltr">
              {COMPANY.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
