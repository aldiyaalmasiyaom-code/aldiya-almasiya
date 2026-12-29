import { Droplets, Home, ShowerHead, Sun, Waves } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SafeImage, WhatsAppIcon } from './BrandGraphics';

const SERVICE_ICONS = {
  roof: Home,
  shower: ShowerHead,
  droplet: Droplets,
  tank: Waves,
  sun: Sun,
};

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="relative bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-sm font-extrabold text-[#1476C6] mb-2">
            {t({ ar: 'خَدَمَاتُ الضِّيَاءِ المَاسِيَّةِ', en: 'Aldiya Almasiya Services' })}
          </p>
          <h2 className="font-display font-black text-[clamp(1.75rem,3.3vw,2.65rem)] text-[#0B3C7A] leading-tight text-balance">
            {t({
              ar: 'حُلُولٌ مُتَكَامِلَةٌ لِلأَسْطُحِ وَالحَمَّامَاتِ وَالخَزَّانَاتِ',
              en: 'Complete Roof, Bathroom & Tank Solutions',
            })}
          </h2>
          <div className="w-32 h-[2px] gold-hairline mx-auto mt-4 mb-4" aria-hidden="true" />
          <p className="text-base text-[#4A6585] leading-relaxed">
            {t({
              ar: 'نَهْتَمُّ بِكُلِّ تَفْصِيلَةٍ فِي بَيْتِكَ فِي صَلَالَةَ الجَدِيدَةِ وَمُحَافَظَةِ ظُفَارَ.',
              en: 'Caring for every detail of your home across New Salalah and Dhofar Governorate.',
            })}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            const waUrl = buildWhatsAppUrl(t(service.whatsappMessage));

            return (
              <Reveal key={service.id} delay={index * 70} className="flex">
                <article className="group flex flex-col w-full rounded-[1.85rem] bg-white ring-1 ring-[#CBE9F8] shadow-[0_14px_42px_-22px_rgba(11,60,122,0.22)] hover:shadow-[0_24px_56px_-22px_rgba(20,118,198,0.34)] transition-all duration-300 hover:-translate-y-1.5 overflow-hidden">
                  {/* Card Photo */}
                  <div className="relative h-56 overflow-hidden bg-[#DFF2FF]">
                    <SafeImage
                      src={service.image}
                      alt={t(service.imageAlt)}
                      fallbackTitle={t(service.title)}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B3C7A]/50 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 start-5 w-12 h-12 rounded-full gradient-brand-joy text-white flex items-center justify-center ring-[3px] ring-white shadow-lg">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col flex-1 p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold mb-2">
                      <div className="flex items-center gap-2 text-[#C9A44C]">
                        <span>{t(service.number)}</span>
                        <span className="h-px w-5 bg-[#C9A44C]/65" aria-hidden="true" />
                        <span className="text-[#4A6585] font-semibold">
                          {t({ ar: 'صَلَالَةُ • ظُفَارُ', en: 'Salalah • Dhofar' })}
                        </span>
                      </div>
                      {service.badge && (
                        <span className="text-[11px] font-extrabold text-[#0B3C7A] bg-[#E8CF82]/40 px-2.5 py-1 rounded-full">
                          {t(service.badge)}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-extrabold text-xl text-[#0B3C7A] leading-snug">
                      {t(service.title)}
                    </h3>

                    <p className="mt-3 text-[15px] font-bold text-[#1476C6] leading-relaxed">
                      {t(service.description)}
                    </p>

                    <p className="mt-2 text-sm text-[#4A6585] leading-relaxed flex-1">
                      {t(service.detail)}
                    </p>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full gradient-brand-joy hover:opacity-95 text-white font-bold text-sm transition-all duration-200 shadow-[0_12px_24px_-10px_rgba(20,118,198,0.6)] min-h-[46px]"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>{t({ ar: 'اطْلُبِ الخِدْمَةَ وَاتْسَاب', en: 'Order on WhatsApp' })}</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
