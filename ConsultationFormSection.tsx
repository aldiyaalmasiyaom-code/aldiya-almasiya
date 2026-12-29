import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import {
  COMPANY,
  DHOFAR_AREAS,
  PROBLEM_TYPES,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, WaveDivider, WhatsAppIcon } from './BrandGraphics';

interface FormState {
  name: string;
  phone: string;
  region: string;
  problemType: string;
  description: string;
}

export function ConsultationFormSection() {
  const { lang, t, isRtl } = useLanguage();
  const areas = DHOFAR_AREAS[lang];
  const problems = PROBLEM_TYPES[lang];

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    region: areas[0],
    problemType: problems[0],
    description: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      region: areas[0],
      problemType: problems[0],
    }));
  }, [lang, areas, problems]);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) setSubmittedUrl(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = t({
        ar: 'يرجى إدخال الاسم الكريم.',
        en: 'Please enter your name.',
      });
    }
    if (phoneDigits.length < 8) {
      nextErrors.phone = t({
        ar: 'يرجى إدخال رقم هاتف صحيح (٨ أرقام على الأقل).',
        en: 'Please enter a valid phone number (at least 8 digits).',
      });
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const message =
      lang === 'en'
        ? [
            'Hello Aldiya Almasiya,',
            'I would like to request a free consultation:',
            `• Name: ${trimmedName}`,
            `• Phone: ${trimmedPhone}`,
            `• Area: ${form.region}, Dhofar / Oman`,
            `• Service: ${form.problemType}`,
            form.description.trim() ? `• Details: ${form.description.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n')
        : [
            'السلام عليكم ورحمة الله،',
            'أرغب في طلب استشارة مجانية من شركة الضياء الماسية:',
            `• الاسم: ${trimmedName}`,
            `• رقم الهاتف: ${trimmedPhone}`,
            `• المنطقة: ${form.region} — محافظة ظفار / سلطنة عُمان`,
            `• الخدمة المطلوبة: ${form.problemType}`,
            form.description.trim() ? `• وصف مختصر: ${form.description.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(waUrl);

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section
      id="consultation"
      className="relative bg-gradient-to-b from-[#EAF6FF] to-[#DFF2FF] overflow-x-clip"
    >
      <WaveDivider topColor="#FFFFFF" bottomColor="#EAF6FF" withGoldEdge />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-extrabold text-[#1476C6] mb-2">
            {t({ ar: 'دَعْنَا نُسَاعِدْكَ فِي حِمَايَةِ مَنْزِلِكَ', en: 'Let Us Protect Your Home' })}
          </p>
          <h2 className="font-display font-black text-[clamp(1.75rem,3.3vw,2.65rem)] text-[#0B3C7A] leading-tight text-balance">
            {t({ ar: 'اطْلُبِ اسْتِشَارَةً مَجَّانِيَّةً', en: 'Request a Free Consultation' })}
          </h2>
          <div className="w-28 h-[2px] gold-hairline mx-auto mt-4 mb-4" aria-hidden="true" />
          <p className="text-base text-[#102A49]/85 leading-relaxed">
            {t({
              ar: 'أَدْخِلْ بَيَانَاتِكَ بِاخْتِصَارٍ وَسَتَجْهَزُ رِسَالَتُكَ لِلْوَاتْسَابِ عَلَى الرَّقْمِ ',
              en: 'Fill in your details and your message will open ready for WhatsApp at ',
            })}
            <span className="font-extrabold text-[#0B3C7A] tabular-nums" dir="ltr">
              {COMPANY.phoneDisplay}
            </span>
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-[2.2rem] bg-white p-6 sm:p-10 shadow-[0_26px_64px_-24px_rgba(11,60,122,0.22)] ring-1 ring-white">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="consult-name" className="block text-sm font-bold text-[#0B3C7A] mb-2">
                    {t({ ar: 'الاسم', en: 'Full Name' })} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder={t({ ar: 'اكتب اسمك الكريم', en: 'Enter your name' })}
                    className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] placeholder:text-[#4A6585]/70 ring-1 transition-all outline-none min-h-[48px] ${
                      errors.name
                        ? 'ring-red-400 focus:ring-red-500'
                        : 'ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="consult-phone" className="block text-sm font-bold text-[#0B3C7A] mb-2">
                    {t({ ar: 'رقم الهاتف', en: 'Phone Number' })} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    inputMode="tel"
                    dir="ltr"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="9XXXXXXX"
                    className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] placeholder:text-[#4A6585]/70 ring-1 transition-all outline-none tabular-nums min-h-[48px] ${
                      isRtl ? 'text-right' : 'text-left'
                    } ${
                      errors.phone
                        ? 'ring-red-400 focus:ring-red-500'
                        : 'ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="consult-region" className="block text-sm font-bold text-[#0B3C7A] mb-2">
                    {t({ ar: 'المنطقة (صلالة وظفار)', en: 'Area (Salalah & Dhofar)' })} <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="consult-region"
                    value={form.region}
                    onChange={(e) => handleChange('region', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] ring-1 ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white transition-all outline-none min-h-[48px]"
                  >
                    {areas.map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="consult-problem" className="block text-sm font-bold text-[#0B3C7A] mb-2">
                    {t({ ar: 'نوع الخدمة أو المشكلة', en: 'Service / Issue' })} <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="consult-problem"
                    value={form.problemType}
                    onChange={(e) => handleChange('problemType', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] ring-1 ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white transition-all outline-none min-h-[48px]"
                  >
                    {problems.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="consult-desc" className="block text-sm font-bold text-[#0B3C7A] mb-2">
                  {t({ ar: 'وصف قصير للحالة (اختياري)', en: 'Short Description (Optional)' })}
                </label>
                <textarea
                  id="consult-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder={t({
                    ar: 'مثال: توجد رطوبة في سقف الغرفة أو أرغب في تنظيف وعزل الخزان...',
                    en: 'Example: Dampness in ceiling or need tank cleaning & sun insulation...',
                  })}
                  className="w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] placeholder:text-[#4A6585]/70 ring-1 ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white transition-all outline-none resize-y"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#4A6585]">
                  {t({
                    ar: 'الاستشارة مجانية — سيفتح واتساب بالرسالة جاهزة للإرسال.',
                    en: 'Free consultation — opens WhatsApp with your message pre-filled.',
                  })}
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#15803D] to-[#16A34A] hover:from-[#166534] hover:to-[#15803D] text-white font-bold text-base shadow-[0_14px_28px_-10px_rgba(21,128,61,0.65)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[50px]"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>{t({ ar: 'إرسال عبر واتساب', en: 'Send via WhatsApp' })}</span>
                </button>
              </div>
            </form>

            {submittedUrl && (
              <div
                role="status"
                className="mt-6 p-5 rounded-2xl bg-[#F0FDF4] ring-1 ring-[#15803D]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-base text-[#0B3C7A]">
                      {t({ ar: 'تم تجهيز طلب الاستشارة بنجاح', en: 'Consultation Request Ready' })}
                    </p>
                    <p className="text-sm text-[#102A49]/80 mt-0.5">
                      {t({
                        ar: 'إذا لم يفتح واتساب تلقائياً، اضغط الزر المقابل.',
                        en: 'If WhatsApp did not open automatically, click the button.',
                      })}
                    </p>
                  </div>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm whitespace-nowrap shrink-0 min-h-[42px]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{t({ ar: 'فتح واتساب الآن', en: 'Open WhatsApp' })}</span>
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      <WaveDivider topColor="#DFF2FF" bottomColor="#FFFFFF" />
    </section>
  );
}
