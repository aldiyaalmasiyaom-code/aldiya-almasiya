import { useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import {
  FacebookIcon,
  InstagramIcon,
  OmaniHeritageBackdrop,
  Reveal,
  SnapchatIcon,
  WaveDivider,
  WhatsAppIcon,
} from './BrandGraphics';

export function ContactFooterSection() {
  const { t, isRtl } = useLanguage();
  const [copied, setCopied] = useState(false);

  const directWaUrl = buildWhatsAppUrl(
    t({
      ar: 'السلام عليكم، عاوز أستفسر عن خدمات شركة الضياء الماسية في صلالة ومحافظة ظفار.',
      en: 'Hello, I would like to contact Aldiya Almasiya regarding services in Salalah & Dhofar.',
    })
  );

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.socialHandle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="relative bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sm font-extrabold text-[#1476C6] mb-2">
              {t({ ar: 'يُسْعِدُنَا تَوَاصُلُكَ مَعَنَا', en: 'We’re Happy to Hear from You' })}
            </p>
            <h2 className="font-display font-black text-[clamp(1.75rem,3.3vw,2.65rem)] text-[#0B3C7A] leading-tight">
              {t({ ar: 'تَوَاصَلْ مَعَنَا', en: 'Contact Us' })}
            </h2>
            <div className="w-28 h-[2px] gold-hairline mx-auto mt-4" aria-hidden="true" />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {/* WhatsApp & Phone */}
            <Reveal className="h-full">
              <div className="h-full p-6 rounded-[1.5rem] bg-[#F4FAFF] ring-1 ring-[#1476C6]/15 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-[#15803D] text-white flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(21,128,61,0.55)] mb-4">
                  <WhatsAppIcon className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0B3C7A]">
                  {t({ ar: 'واتساب واتصال', en: 'WhatsApp & Call' })}
                </h3>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 font-display font-extrabold text-2xl text-[#1476C6] hover:text-[#0B3C7A] transition-colors tabular-nums"
                  dir="ltr"
                >
                  {COMPANY.phoneDisplay}
                </a>
                <a
                  href={`tel:${COMPANY.phoneHref}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#4A6585] hover:text-[#0B3C7A] tabular-nums"
                  dir="ltr"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{COMPANY.phoneIntl}</span>
                </a>
              </div>
            </Reveal>

            {/* Email */}
            <Reveal delay={60} className="h-full">
              <div className="h-full p-6 rounded-[1.5rem] bg-[#F4FAFF] ring-1 ring-[#1476C6]/15 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full gradient-brand-joy text-white flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(20,118,198,0.55)] mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0B3C7A]">
                  {t({ ar: 'البريد الإلكتروني', en: 'Email' })}
                </h3>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="mt-3 text-sm font-bold text-[#1476C6] hover:text-[#0B3C7A] transition-colors break-all"
                  dir="ltr"
                >
                  {COMPANY.email}
                </a>
                <p className="mt-1 text-xs text-[#4A6585]">
                  {t({ ar: 'للمراسلات الرسمية', en: 'For official inquiries' })}
                </p>
              </div>
            </Reveal>

            {/* Location */}
            <Reveal delay={120} className="h-full">
              <div className="h-full p-6 rounded-[1.5rem] bg-[#F4FAFF] ring-1 ring-[#1476C6]/15 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#7ED3E8] to-[#1476C6] text-white flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(20,118,198,0.45)] mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0B3C7A]">
                  {t({ ar: 'الموقع ومنطقة الخدمة', en: 'Location & Area' })}
                </h3>
                <p className="mt-2 font-display font-bold text-base text-[#0B3C7A]">
                  {t(COMPANY.location)}
                </p>
                <p className="mt-1 text-xs text-[#4A6585]">{t(COMPANY.country)}</p>
              </div>
            </Reveal>

            {/* Working Hours */}
            <Reveal delay={180} className="h-full">
              <div className="h-full p-6 rounded-[1.5rem] bg-[#F4FAFF] ring-1 ring-[#1476C6]/15 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full gradient-gold-soft text-[#0B3C7A] flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(201,164,76,0.55)] mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0B3C7A]">
                  {t({ ar: 'أوقات العمل', en: 'Working Hours' })}
                </h3>
                <p className="mt-2 font-display font-bold text-sm text-[#1476C6] leading-relaxed">
                  {t(COMPANY.hours)}
                </p>
                <p className="mt-1 text-xs text-[#4A6585]">
                  {t({ ar: 'الجمعة: عطلة', en: 'Friday: Closed' })}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Big Social Media Follow Buttons with Updated Exact Facebook Link */}
          <Reveal delay={140} className="mt-10 max-w-3xl mx-auto">
            <div className="rounded-[1.75rem] bg-gradient-to-r from-[#EAF6FF] via-[#F4FAFF] to-[#EAF6FF] ring-1 ring-[#1476C6]/18 px-6 py-6 flex flex-col items-center gap-4">
              <div className="text-center">
                <p className="font-display font-extrabold text-base text-[#0B3C7A]">
                  {t({
                    ar: 'تَابِعْنَا عَلَى فِيسْبُوك وَإِنْسْتِجْرَام وَسْنَاب شَات',
                    en: 'Follow Us on Social Media',
                  })}
                </p>
                <button
                  type="button"
                  onClick={copyHandle}
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#1476C6] hover:text-[#0B3C7A] transition-colors"
                  dir="ltr"
                  aria-label="Copy social handle"
                >
                  <span>@{COMPANY.socialHandle}</span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#15803D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 w-full">
                <a
                  href={COMPANY.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#0B3C7A] hover:bg-[#1476C6] hover:text-white ring-1 ring-[#1476C6]/25 shadow-sm font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 min-h-[46px]"
                >
                  <FacebookIcon className="w-5 h-5" />
                  <span>{t({ ar: 'فيسبوك', en: 'Facebook' })}</span>
                </a>
                <a
                  href={COMPANY.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#0B3C7A] hover:bg-[#1476C6] hover:text-white ring-1 ring-[#1476C6]/25 shadow-sm font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 min-h-[46px]"
                >
                  <InstagramIcon className="w-5 h-5" />
                  <span>{t({ ar: 'إنستجرام', en: 'Instagram' })}</span>
                </a>
                <a
                  href={COMPANY.socialLinks.snapchat}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#0B3C7A] hover:bg-[#1476C6] hover:text-white ring-1 ring-[#1476C6]/25 shadow-sm font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 min-h-[46px]"
                >
                  <SnapchatIcon className="w-5 h-5" />
                  <span>{t({ ar: 'سناب شات', en: 'Snapchat' })}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deep Navy Footer */}
      <footer className="relative bg-gradient-to-b from-[#0B3C7A] to-[#082D5C] text-white overflow-x-clip pb-24 md:pb-10">
        <WaveDivider topColor="#FFFFFF" bottomColor="#0B3C7A" withGoldEdge />

        <OmaniHeritageBackdrop className="absolute bottom-0 inset-x-0 w-full h-40 text-white/[0.05]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            <div
              className={`md:col-span-5 flex flex-col items-center ${
                isRtl ? 'md:items-start text-center md:text-right' : 'md:items-start text-center md:text-left'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-[#C9A44C]/85 bg-white shrink-0">
                  <img
                    src={COMPANY.logoSrc}
                    alt={t({ ar: 'شعار الضياء الماسية', en: 'Aldiya Almasiya Logo' })}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="font-display font-black text-2xl text-white">
                    {t({ ar: COMPANY.nameAr, en: COMPANY.nameEn })}
                  </p>
                  <p className="text-xs tracking-[0.16em] text-[#7ED3E8] uppercase mt-0.5" dir="ltr">
                    {COMPANY.nameEn}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm font-bold text-[#DFF2FF]">
                {t({ ar: COMPANY.specialtyAr, en: COMPANY.specialtyEn })}
              </p>
              <p className="mt-1.5 text-sm text-white/75 leading-relaxed max-w-sm">
                {t(COMPANY.slogan)} — {t(COMPANY.location)}، {t(COMPANY.country)}.
              </p>
            </div>

            <div
              className={`md:col-span-3 ${
                isRtl ? 'text-center md:text-right' : 'text-center md:text-left'
              }`}
            >
              <h3 className="font-display font-bold text-base text-[#E8CF82] mb-4">
                {t({ ar: 'روابط سريعة', en: 'Quick Links' })}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-[#7ED3E8] transition-colors">
                      {t(link.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`md:col-span-4 ${
                isRtl ? 'text-center md:text-right' : 'text-center md:text-left'
              }`}
            >
              <h3 className="font-display font-bold text-base text-[#E8CF82] mb-4">
                {t({ ar: 'معلومات التواصل', en: 'Contact Info' })}
              </h3>
              <ul className="space-y-3 text-sm text-white/90">
                <li className="flex items-center justify-center md:justify-start gap-2.5">
                  <WhatsAppIcon className="w-4 h-4 text-[#7ED3E8] shrink-0" />
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#7ED3E8] transition-colors tabular-nums font-bold"
                    dir="ltr"
                  >
                    {COMPANY.phoneIntl}
                  </a>
                </li>
                <li className="flex items-center justify-center md:justify-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#7ED3E8] shrink-0" />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="hover:text-[#7ED3E8] transition-colors break-all"
                    dir="ltr"
                  >
                    {COMPANY.email}
                  </a>
                </li>
                <li className="flex items-center justify-center md:justify-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#7ED3E8] shrink-0" />
                  <span>{t(COMPANY.location)}</span>
                </li>
                <li className="flex items-center justify-center md:justify-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#E8CF82] shrink-0" />
                  <span>{t(COMPANY.hours)}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
            <p>
              © {new Date().getFullYear()} {t({ ar: COMPANY.nameAr, en: COMPANY.nameEn })} —{' '}
              {t({ ar: 'جميع الحقوق محفوظة.', en: 'All rights reserved.' })}
            </p>
            <p dir="ltr">@{COMPANY.socialHandle}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
