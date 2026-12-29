import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppIcon } from './BrandGraphics';

export function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerWaUrl = buildWhatsAppUrl(
    t({
      ar: 'السلام عليكم، عاوز أستفسر عن خدمات شركة الضياء الماسية في صلالة ومحافظة ظفار.',
      en: 'Hello, I would like to inquire about Aldiya Almasiya services in Salalah & Dhofar.',
    })
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_-14px_rgba(11,60,122,0.22)] border-b border-[#CBE9F8]'
          : 'bg-white/82 backdrop-blur-sm border-b border-[#DFF2FF]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand Emblem & Single-Line Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label={t({
            ar: 'الضياء الماسية - العودة إلى الرئيسية',
            en: 'Aldiya Almasiya - Back to top',
          })}
        >
          <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#C9A44C]/65 shadow-sm logo-gleam-wrap shrink-0 bg-white">
            <img
              src={COMPANY.logoSrc}
              alt={t({ ar: 'شعار الضياء الماسية', en: 'Aldiya Almasiya Logo' })}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-extrabold text-base sm:text-lg text-[#0B3C7A] whitespace-nowrap">
              {t({ ar: COMPANY.nameAr, en: COMPANY.nameEn })}
            </span>
            <span className="text-[11px] font-semibold text-[#1476C6] whitespace-nowrap mt-0.5 hidden sm:block">
              {t({ ar: 'صَلَالَةُ • ظُفَارُ', en: 'Salalah • Dhofar' })}
            </span>
          </div>
        </a>

        {/* Clean Single-Line Nav Links */}
        <nav
          className="hidden xl:flex items-center gap-5 text-[14.5px] font-bold text-[#102A49]"
          aria-label={t({ ar: 'التنقل الرئيسي', en: 'Main navigation' })}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1476C6] transition-colors after:content-[''] after:absolute after:bottom-0 after:start-0 after:h-[2px] after:w-0 after:bg-gradient-to-l after:from-[#C9A44C] after:to-[#1476C6] after:transition-all after:duration-200 hover:after:w-full"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>

        {/* Actions: Language Switch + WhatsApp + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#EAF6FF] hover:bg-[#DFF2FF] text-[#0B3C7A] text-xs sm:text-sm font-extrabold ring-1 ring-[#1476C6]/25 transition-colors whitespace-nowrap min-h-[40px]"
            aria-label={t({ ar: 'Switch to English', en: 'التبديل إلى العربية' })}
          >
            <Globe className="w-4 h-4 text-[#1476C6]" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <a
            href={headerWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#15803D] to-[#16A34A] hover:from-[#166534] hover:to-[#15803D] text-white text-sm font-bold shadow-[0_8px_20px_-8px_rgba(21,128,61,0.65)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{t({ ar: 'واتساب', en: 'WhatsApp' })}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#0B3C7A] hover:bg-[#DFF2FF] transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? t({ ar: 'إغلاق القائمة', en: 'Close menu' }) : t({ ar: 'فتح القائمة', en: 'Open menu' })}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          className="xl:hidden bg-white/98 backdrop-blur-md border-t border-[#DFF2FF] shadow-lg px-4 py-4"
          aria-label={t({ ar: 'قائمة الجوال', en: 'Mobile menu' })}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-bold text-[#0B3C7A] hover:bg-[#DFF2FF]/70 transition-colors"
              >
                {t(link.label)}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
