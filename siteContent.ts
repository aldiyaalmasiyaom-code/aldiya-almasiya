import heroVillaImg from '../assets/images/hero_omani_villa_1798238843454.jpg';
import roofBeforeImg from '../assets/images/roof_before_leak_1798238843676.jpg';
import roofAfterImg from '../assets/images/roof_after_clean_1798238843665.jpg';
import bathroomBeforeImg from '../assets/images/bathroom_before_leak_1798238845159.jpg';
import bathroomAfterImg from '../assets/images/bathroom_after_dry_1798238843916.jpg';
import waterproofDropletsImg from '../assets/images/waterproof_droplets_1798238845503.jpg';

const BASE = import.meta.env.BASE_URL;

export const COMPANY = {
  nameAr: 'الضياء الماسية',
  nameArDiacritics: 'الضِّيَاءُ المَاسِيَّةُ',
  nameEn: 'ALDIYA ALMASIYA',
  specialtyAr: 'عَزْلُ الأَسْطُحِ وَكَشْفُ التَّسَرُّبَاتِ وَتَنْظِيفُ الخَزَّانَاتِ',
  specialtyEn: 'Roof Insulation, Leak Detection & Tank Care',
  country: { ar: 'سَلْطَنَةُ عُمَان', en: 'Sultanate of Oman' },
  location: {
    ar: 'صَلَالَةُ الجَدِيدَةُ، مُحَافَظَةُ ظُفَارَ',
    en: 'New Salalah, Dhofar Governorate',
  },
  hours: {
    ar: 'السَّبْت – الخَمِيس: ٩:٠٠ ص – ٦:٠٠ م',
    en: 'Sat – Thu: 9:00 AM – 6:00 PM',
  },
  phoneDisplay: '75370818',
  phoneIntl: '+968 75370818',
  phoneHref: '+96875370818',
  whatsappDigits: '96875370818',
  email: 'aldiya.almasiya.om@gmail.com',
  socialHandle: 'aldiya.almasiya.om',
  slogan: {
    ar: 'حِمَايَةٌ تَدُومُ... وَرَاحَةٌ بِلَا تَسْرِيبٍ',
    en: 'Lasting Protection... Leak-Free Comfort',
  },
  heroHook: {
    ar: 'لَا تُحَاتِي رُطُوبَةَ السَّقْفِ!',
    en: 'Don’t Worry About Roof Leaks!',
  },
  heroSupport: {
    ar: 'السَّقْفُ يَبْكِي؟ خَلِّ الحِمَايَةَ عَلَيْنَا! شَرِكَةٌ عُمَانِيَّةٌ فِي صَلَالَةَ الجَدِيدَةِ وَمُحَافَظَةِ ظُفَارَ — حُلُولٌ جِذْرِيَّةٌ تَبْدَأُ مِنَ التَّفَاصِيلِ.',
    en: 'Omani specialists in New Salalah & Dhofar Governorate — root-cause protection from the smallest details.',
  },
  aboutParagraph: {
    ar: 'نَحْنُ شَرِكَةُ الضِّيَاءِ المَاسِيَّةِ فِي صَلَالَةَ الجَدِيدَةِ بِمُحَافَظَةِ ظُفَارَ، مُتَخَصِّصُونَ فِي عَزْلِ الأَسْطُحِ بِالوَاتِرِ بْرُوفِ السُّعُودِيِّ، وَعَزْلِ الحَمَّامَاتِ بِضَمَانِ عَشْرِ سَنَوَاتٍ، وَكَشْفِ تَسَرُّبَاتِ المِيَاهِ وَمُعَالَجَةِ الرُّطُوبَةِ، وَتَنْظِيفِ وَعَزْلِ خَزَّانَاتِ المِيَاهِ مِنَ الشَّمْسِ. نَصِلُ إِلَى العَمِيلِ فِي مَكَانِهِ، نَفْحَصُ المُشْكِلَةَ بِدِقَّةٍ، وَنُقَدِّمُ الحَلَّ المُنَاسِبَ قَبْلَ أَنْ تَتَفَاقَمَ.',
    en: 'Aldiya Almasiya is an Omani company based in New Salalah, Dhofar Governorate, specializing in Saudi waterproof roof insulation, bathroom waterproofing with a 10-year warranty, non-destructive leak and dampness detection, and water tank cleaning and sun insulation. We come to your location, inspect carefully, and deliver the right solution before problems grow.',
  },
  logoSrc: `${BASE}assets/aistudio/business_a4aeb755.webp`,
  socialLinks: {
    instagram: 'https://www.instagram.com/aldiya.almasiya.om',
    facebook: 'https://www.facebook.com/share/1Cfxgsrhx7/',
    snapchat: 'https://www.snapchat.com/add/aldiya.almasiya.om',
  },
} as const;

export const ASSETS = {
  heroVilla: heroVillaImg,
  roofSplit: `${BASE}assets/aistudio/Roof_waterproof_coating_protecti__720f3e61_5d297150.jpg`,
  roofBefore: roofBeforeImg,
  roofAfter: roofAfterImg,
  bathroomBefore: bathroomBeforeImg,
  bathroomAfter: bathroomAfterImg,
  waterproofDroplets: waterproofDropletsImg,
  posterTankClean: `${BASE}assets/aistudio/________b2a66046.webp`,
  posterTankSun: `${BASE}assets/aistudio/______c271e2b9.webp`,
  posterLeakDetect: `${BASE}assets/aistudio/5877594059919004477_94bc39b4.jpg`,
  tankCleanVideo: `${BASE}assets/aistudio/______________________________________8e6e3ca3.mp4`,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: '#home', label: { ar: 'الرَّئِيسِيَّة', en: 'Home' } },
  { href: '#services', label: { ar: 'خَدَمَاتُنَا', en: 'Services' } },
  { href: '#why-us', label: { ar: 'لِمَاذَا نَحْنُ', en: 'Why Us' } },
  { href: '#works', label: { ar: 'أَعْمَالُنَا', en: 'Our Work' } },
  { href: '#quick-wa', label: { ar: 'رَسَائِلُ فَوْرِيَّةٌ', en: 'Quick WhatsApp' } },
  { href: '#faq', label: { ar: 'الأَسْئِلَةُ', en: 'FAQ' } },
  { href: '#contact', label: { ar: 'تَوَاصَلْ', en: 'Contact' } },
] as const;

export interface ServiceItem {
  id: string;
  number: { ar: string; en: string };
  title: { ar: string; en: string };
  badge?: { ar: string; en: string };
  description: { ar: string; en: string };
  detail: { ar: string; en: string };
  image: string;
  imageAlt: { ar: string; en: string };
  whatsappMessage: { ar: string; en: string };
  icon: 'roof' | 'shower' | 'droplet' | 'tank' | 'sun';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'roofs',
    number: { ar: '٠١', en: '01' },
    title: {
      ar: 'عَزْلُ الأَسْطُحِ بِالوَاتِرِ بْرُوفِ السُّعُودِيِّ',
      en: 'Roof Waterproofing (Saudi Coating)',
    },
    description: {
      ar: 'عَزْلٌ مَائِيٌّ وَحَرَارِيٌّ مَتِينٌ يَحْمِي بَيْتَكَ مِنَ الحَرَارَةِ وَالأَمْطَارِ.',
      en: 'Durable thermal & waterproof protection against Oman heat and rain.',
    },
    detail: {
      ar: 'نَهْتَمُّ بِأَدَقِّ التَّفَاصِيلِ حَوْلَ المَوَاسِيرِ وَوَحَدَاتِ التَّكْيِيفِ وَالخَزَّانَاتِ وَالحَوَافِّ وَالزَّوَايَا بِمَادَّةِ الوَاتِرِ بْرُوفِ السُّعُودِيِّ.',
      en: 'Precision sealing around edges, corners, AC units, pipes, and water tanks for lasting roof safety.',
    },
    image: ASSETS.roofSplit,
    imageAlt: {
      ar: 'مقارنة سطح قبل وبعد العزل بالواتر بروف السعودي تحت المطر والشمس',
      en: 'Roof protection split view showing rain resistance and clean sunlit waterproof coating',
    },
    whatsappMessage: {
      ar: 'السلام عليكم، عاوز أستفسر عن عزل الأسطح بالواتر بروف السعودي. أنا في محافظة ظفار.',
      en: 'Hello Aldiya Almasiya, I would like to inquire about Saudi waterproof roof insulation in Dhofar.',
    },
    icon: 'roof',
  },
  {
    id: 'bathrooms',
    number: { ar: '٠٢', en: '02' },
    title: {
      ar: 'عَزْلُ الحَمَّامَاتِ بِمَوَادَّ سُعُودِيَّةٍ',
      en: 'Bathroom Waterproofing',
    },
    badge: {
      ar: 'ضَمَانُ ١٠ سَنَوَاتٍ',
      en: '10-Year Warranty',
    },
    description: {
      ar: 'حِمَايَةٌ شَامِلَةٌ مَعَ ضَمَانِ عَشْرِ سَنَوَاتٍ عَلَى خِدْمَةِ عَزْلِ الحَمَّامَاتِ.',
      en: 'Complete bathroom sealing backed by a 10-year warranty on this service.',
    },
    detail: {
      ar: 'تَنْفِيذٌ دَقِيقٌ بِمَوَادِّ عَزْلٍ سُعُودِيَّةٍ مَعَ التَّرْكِيزِ عَلَى الحَوَافِّ وَالزَّوَايَا وَنِقَاطِ التَّسْرِيبِ لِجَفَافِ المَنْزِلِ بِالكَامِلِ.',
      en: 'Executed with Saudi waterproofing materials covering every edge, corner, and leak point.',
    },
    image: ASSETS.bathroomAfter,
    imageAlt: {
      ar: 'حمام عصري جاف ونظيف بعد العزل بضمان عشر سنوات',
      en: 'Modern dry bathroom after professional waterproofing',
    },
    whatsappMessage: {
      ar: 'السلام عليكم، أرغب في الاستفسار عن عزل الحمامات بضمان ١٠ سنوات في محافظة ظفار.',
      en: 'Hello Aldiya Almasiya, I want to inquire about bathroom waterproofing with the 10-year warranty.',
    },
    icon: 'shower',
  },
  {
    id: 'detection',
    number: { ar: '٠٣', en: '03' },
    title: {
      ar: 'كَشْفُ التَّسَرُّبَاتِ وَمُعَالَجَةُ الرُّطُوبَةِ',
      en: 'Leak Detection & Dampness Care',
    },
    description: {
      ar: 'كَشْفٌ دَقِيقٌ بِدُونِ تَكْسِيرٍ وَمُعَالَجَةٌ جِذْرِيَّةٌ لِلرُّطُوبَةِ وَالعَفَنِ.',
      en: 'Non-destructive detection and root-cause treatment for damp walls & mold.',
    },
    detail: {
      ar: 'نُحَدِّدُ مَصْدَرَ التَّسَرُّبِ بِدِقَّةٍ وَنُعَالِجُهُ مِنَ الجُذُورِ لِإِيقَافِ الرُّطُوبَةِ وَتَقَشُّرِ الدِّهَانَاتِ.',
      en: 'We pinpoint leak sources accurately and treat them from the root to protect walls and ceilings.',
    },
    image: ASSETS.posterLeakDetect,
    imageAlt: {
      ar: 'كشف التسربات ومعالجة الرطوبة من جذورها بدون تكسير',
      en: 'Thermal leak detection and dampness treatment poster',
    },
    whatsappMessage: {
      ar: 'السلام عليكم، عندي مشكلة تسريب مياه أو رطوبة وأرغب في كشفها ومعالجتها. أنا في محافظة ظفار.',
      en: 'Hello Aldiya Almasiya, I have a water leak or dampness issue and need inspection in Dhofar.',
    },
    icon: 'droplet',
  },
  {
    id: 'tank-clean',
    number: { ar: '٠٤', en: '04' },
    title: {
      ar: 'تَنْظِيفُ خَزَّانَاتِ المِيَاهِ قَبْلَ وَبَعْدَ',
      en: 'Water Tank Cleaning & Sanitizing',
    },
    description: {
      ar: 'مِيَاهٌ أَنْظَفُ وَصِحَّةٌ أَفْضَلُ مَعَ تَوْضِيحِ الفَرْقِ قَبْلَ وَبَعْدَ التَّنْظِيفِ.',
      en: 'Cleaner water and safer health with clear before-and-after cleaning.',
    },
    detail: {
      ar: 'إِزَالَةُ التَّرَسُّبَاتِ وَالأَمْلَاحِ وَالشَّوَائِبِ مَعَ تَعْقِيمٍ شَامِلٍ بِمَوَادَّ آمِنَةٍ وَصِحِّيَّةٍ لِعَائِلَتِكَ.',
      en: 'Thorough removal of sediments, salts, and impurities with safe sanitization for clean family water.',
    },
    image: ASSETS.posterTankClean,
    imageAlt: {
      ar: 'تنظيف وتعقيم خزانات المياه قبل وبعد',
      en: 'Water tank cleaning before and after showcase',
    },
    whatsappMessage: {
      ar: 'السلام عليكم، أرغب في الاستفسار عن خدمة تنظيف وتعقيم خزانات المياه في صلالة وظفار.',
      en: 'Hello Aldiya Almasiya, I would like to inquire about water tank cleaning in Salalah/Dhofar.',
    },
    icon: 'tank',
  },
  {
    id: 'tank-sun',
    number: { ar: '٠٥', en: '05' },
    title: {
      ar: 'عَزْلُ خَزَّانِ المِيَاهِ مِنَ الشَّمْسِ',
      en: 'Water Tank Sun & Heat Insulation',
    },
    description: {
      ar: 'حِمَايَةٌ بَعْدَ الغَسِيلِ لِتَقْلِيلِ حَرَارَةِ المِيَاهِ وَإِطَالَةِ عُمْرِ الخَزَّانِ.',
      en: 'Applied after washing to reflect sunlight, cool water, and extend tank life.',
    },
    detail: {
      ar: 'طَبَقَةُ عَزْلٍ تَعْكِسُ أَشِعَّةَ الشَّمْسِ وَتَحْمِي الخَزَّانَ مِنَ العَوَامِلِ الخَارِجِيَّةِ لِمِيَاهٍ أَكْثَرَ بُرُودَةً وَنَقَاءً.',
      en: 'Reflective heat barrier shielding your tank from harsh sun rays after full cleaning.',
    },
    image: ASSETS.posterTankSun,
    imageAlt: {
      ar: 'عزل خزان المياه من أشعة الشمس بعد غسيله',
      en: 'Water tank solar heat insulation after cleaning',
    },
    whatsappMessage: {
      ar: 'السلام عليكم، أرغب في الاستفسار عن عزل خزان المياه من أشعة الشمس بعد غسيله.',
      en: 'Hello Aldiya Almasiya, I want to inquire about sun insulation for my water tank.',
    },
    icon: 'sun',
  },
];

export const TRUST_ITEMS = [
  {
    id: 'consult',
    title: { ar: 'اسْتِشَارَةٌ مَجَّانِيَّةٌ', en: 'Free Consultation' },
    subtitle: { ar: 'تَقْيِيمٌ وَاضِحٌ قَبْلَ البَدْءِ', en: 'Clear advice before work' },
    icon: 'headset' as const,
  },
  {
    id: 'bath-warranty',
    title: { ar: 'ضَمَانُ ١٠ سَنَوَاتٍ لِلْحَمَّامَاتِ', en: '10-Yr Bath Warranty' },
    subtitle: { ar: 'عَلَى خِدْمَةِ عَزْلِ الحَمَّامَاتِ', en: 'Specifically for bathrooms' },
    icon: 'shield' as const,
  },
  {
    id: 'root',
    title: { ar: 'كَشْفٌ بِدُونِ تَكْسِيرٍ', en: 'No-Break Detection' },
    subtitle: { ar: 'مُعَالَجَةٌ مِنْ مَصْدَرِ المُشْكِلَةِ', en: 'Root-cause solutions' },
    icon: 'check' as const,
  },
  {
    id: 'salalah',
    title: { ar: 'نَصِلُ إِلَيْكَ فِي ظُفَارَ', en: 'On-Site in Dhofar' },
    subtitle: { ar: 'صَلَالَةُ الجَدِيدَةُ وَكُلُّ المِنْطَقَةِ', en: 'New Salalah & region' },
    icon: 'layers' as const,
  },
];

export const WHY_US_ITEMS = [
  {
    id: 'source',
    title: { ar: 'حَلٌّ مِنَ الجُذُورِ', en: 'Root-Cause Fix' },
    description: {
      ar: 'نَحْرِصُ عَلَى كَشْفِ السَّبَبِ الحَقِيقِيِّ لِلتَّسَرُّبِ وَمُعَالَجَتِهِ قَبْلَ أَنْ يَتَفَاقَمَ.',
      en: 'We locate the real source of leaks and fix it before further damage spreads.',
    },
    icon: 'target' as const,
  },
  {
    id: 'details',
    title: { ar: 'اهْتِمَامٌ بِأَدَقِّ التَّفَاصِيلِ', en: 'Attention to Every Detail' },
    description: {
      ar: 'مِنَ الحَوَافِّ وَالزَّوَايَا إِلَى مَنَاطِقِ المَوَاسِيرِ وَالتَّكْيِيفِ وَالخَزَّانَاتِ.',
      en: 'From corners and edges to pipes, AC units, and rooftop water tanks.',
    },
    icon: 'dropletOff' as const,
  },
  {
    id: 'dual',
    title: { ar: 'عَزْلٌ مَائِيٌّ وَحَرَارِيٌّ', en: 'Water & Heat Shield' },
    description: {
      ar: 'مَادَّةُ الوَاتِرِ بْرُوفِ السُّعُودِيِّ لِحِمَايَةِ السَّطْحِ وَتَقْلِيلِ انْتِقَالِ الحَرَارَةِ.',
      en: 'Saudi waterproof coating helps protect roofs and lower indoor heat transfer.',
    },
    icon: 'sunShield' as const,
  },
  {
    id: 'clear',
    title: { ar: 'تَعَامُلٌ وَاضِحٌ وَسَرِيعٌ', en: 'Fast & Clear Service' },
    description: {
      ar: 'رَدٌّ سَرِيعٌ عَلَى وَاتْسَاب وَتَعَامُلٌ وَاضِحٌ مِنْ أَوَّلِ رِسَالَةٍ مَعَ اسْتِشَارَةٍ مَجَّانِيَّةٍ.',
      en: 'Fast WhatsApp replies and transparent guidance right from your first message.',
    },
    icon: 'award' as const,
  },
];

export interface ComparisonCase {
  id: 'roof' | 'bathroom';
  tabLabel: { ar: string; en: string };
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  beforeLabel: { ar: string; en: string };
  afterLabel: { ar: string; en: string };
  beforeImage: string;
  afterImage: string;
  beforeAlt: { ar: string; en: string };
  afterAlt: { ar: string; en: string };
}

export const COMPARISON_CASES: ComparisonCase[] = [
  {
    id: 'roof',
    tabLabel: { ar: 'عَزْلُ الأَسْطُحِ', en: 'Roof Waterproofing' },
    title: {
      ar: 'السَّطْحُ قَبْلَ وَبَعْدَ العَزْلِ بِالوَاتِرِ بْرُوفِ السُّعُودِيِّ',
      en: 'Roof Before & After Saudi Waterproof Coating',
    },
    description: {
      ar: 'اسْحَبِ المُؤَشِّرَ لِمُقَارَنَةِ سَطْحٍ مُتَأَثِّرٍ بِالرُّطُوبَةِ مَعَ سَطْحٍ مَعْزُولٍ وَنَظِيفٍ.',
      en: 'Drag the handle to compare a damp cracked roof against a clean protected surface.',
    },
    beforeLabel: { ar: 'قَبْلَ — رُطُوبَةٌ وَتَشَقُّقَاتٌ', en: 'Before — Damp & Cracks' },
    afterLabel: { ar: 'بَعْدَ — سَطْحٌ مَعْزُولٌ', en: 'After — Waterproofed' },
    beforeImage: ASSETS.roofBefore,
    afterImage: ASSETS.roofAfter,
    beforeAlt: {
      ar: 'سطح متضرر تظهر عليه آثار الرطوبة والتسريب',
      en: 'Roof damaged by moisture and leaks',
    },
    afterAlt: {
      ar: 'سطح فيلا عُمانية معزول ونظيف بالواتر بروف',
      en: 'Clean waterproofed Omani villa roof',
    },
  },
  {
    id: 'bathroom',
    tabLabel: { ar: 'تَسْرِيبُ الحَمَّامَاتِ', en: 'Bathroom Leaks' },
    title: {
      ar: 'الحَمَّامُ قَبْلَ وَبَعْدَ العَزْلِ وَالمُعَالَجَةِ',
      en: 'Bathroom Before & After Waterproofing',
    },
    description: {
      ar: 'اسْحَبِ المُؤَشِّرَ لِمُقَارَنَةِ حَمَّامٍ مُتَأَثِّرٍ بِالنَّشْعِ مَعَ حَمَّامٍ جَافٍّ وَمَضْمُونٍ لِـ ١٠ سَنَوَاتٍ.',
      en: 'Drag to compare a leaking bathroom with a dry space protected by our 10-year warranty.',
    },
    beforeLabel: { ar: 'قَبْلَ — تَسْرِيبٌ وَرُطُوبَةٌ', en: 'Before — Leak & Damp' },
    afterLabel: { ar: 'بَعْدَ — جَافٌّ وَمَعْزُولٌ', en: 'After — Dry & Sealed' },
    beforeImage: ASSETS.bathroomBefore,
    afterImage: ASSETS.bathroomAfter,
    beforeAlt: {
      ar: 'حمام متضرر من تسريب المياه والرطوبة',
      en: 'Bathroom affected by water leaks and moisture',
    },
    afterAlt: {
      ar: 'حمام عصري جاف ونظيف بعد العزل',
      en: 'Dry modern bathroom after waterproofing',
    },
  },
];

export const MEDIA_SHOWCASE = [
  {
    id: 'poster-tank-clean',
    title: { ar: 'تَنْظِيفُ خَزَّانَاتِ المِيَاهِ قَبْلَ وَبَعْدَ', en: 'Tank Cleaning Before & After' },
    subtitle: {
      ar: 'إِزَالَةُ التَّرَسُّبَاتِ وَتَعْقِيمٌ شَامِلٌ لِمِيَاهٍ نَقِيَّةٍ',
      en: 'Sediment removal & full safe sanitization',
    },
    src: ASSETS.posterTankClean,
  },
  {
    id: 'poster-tank-sun',
    title: { ar: 'عَزْلُ الخَزَّانِ مِنَ الشَّمْسِ بَعْدَ غَسِيلِهِ', en: 'Solar Tank Insulation' },
    subtitle: {
      ar: 'حَرَارَةٌ أَقَلُّ وَمِيَاهٌ أَكْثَرُ بُرُودَةً وَنَقَاءً',
      en: 'Reflects sunlight & keeps water cooler',
    },
    src: ASSETS.posterTankSun,
  },
  {
    id: 'poster-leak-detect',
    title: { ar: 'كَشْفُ التَّسَرُّبَاتِ وَالرُّطُوبَةِ بِدُونِ تَكْسِيرٍ', en: 'Non-Destructive Leak Detection' },
    subtitle: {
      ar: 'مُعَالَجَةٌ جِذْرِيَّةٌ لِلرُّطُوبَةِ وَالعَفَنِ',
      en: 'Root-cause dampness & mold treatment',
    },
    src: ASSETS.posterLeakDetect,
  },
] as const;

export const WORK_STEPS = [
  {
    number: { ar: '١', en: '1' },
    title: { ar: 'اضْغَطْ عَلَى زِرِّ وَاتْسَاب', en: 'Tap WhatsApp' },
    description: {
      ar: 'أَوِ اسْأَلْ «مَاسِي» مُسَاعِدَنَا الذَّكِيَّ عَلَى الرَّقْمِ 75370818.',
      en: 'Or ask Masi, our smart assistant, anytime.',
    },
    icon: 'message' as const,
  },
  {
    number: { ar: '٢', en: '2' },
    title: { ar: 'ابْعَثِ المُشْكِلَةَ وَالمَكَانَ', en: 'Send Issue & Location' },
    description: {
      ar: 'صُورَةٌ وَاضِحَةٌ لِلسَّطْحِ أَوِ التَّسَرُّبِ وَمَوْقِعُكَ فِي ظُفَارَ.',
      en: 'Share a clear photo and your Dhofar location.',
    },
    icon: 'phone' as const,
  },
  {
    number: { ar: '٣', en: '3' },
    title: { ar: 'نَأْتِي لِلْمُعَايَنَةِ عِنْدَكَ', en: 'On-Site Inspection' },
    description: {
      ar: 'كَشْفٌ دَقِيقٌ لِتَحْدِيدِ المَصْدَرِ وَنَوْعِ المُعَالَجَةِ المُنَاسِبَةِ.',
      en: 'Accurate check to pinpoint the root cause.',
    },
    icon: 'search' as const,
  },
  {
    number: { ar: '٤', en: '4' },
    title: { ar: 'نُنَفِّذُ الحَلَّ الجِذْرِيَّ', en: 'Expert Execution' },
    description: {
      ar: 'تَنْفِيذُ العَزْلِ أَوِ التَّنْظِيفِ بِإِتْقَانٍ وَاهْتِمَامٍ بِالتَّفَاصِيلِ.',
      en: 'Clean workmanship with attention to every detail.',
    },
    icon: 'hammer' as const,
  },
  {
    number: { ar: '٥', en: '5' },
    title: { ar: 'رَاحَةٌ بِلَا تَسْرِيبٍ', en: 'Lasting Peace of Mind' },
    description: {
      ar: 'تَسْلِيمٌ نَظِيفٌ مَعَ ضَمَانِ ١٠ سَنَوَاتٍ عَلَى عَزْلِ الحَمَّامَاتِ.',
      en: 'Clean handover plus 10-year warranty on bathrooms.',
    },
    icon: 'check' as const,
  },
];

export const QUICK_WA_BUTTONS = [
  {
    id: 'leak',
    label: { ar: 'عِنْدِي تَسَرُّبُ مِيَاهٍ', en: 'I have a water leak' },
    hint: { ar: 'كَشْفٌ دَقِيقٌ بِدُونِ تَكْسِيرٍ', en: 'Non-destructive check' },
    message: {
      ar: 'السلام عليكم، عندي مشكلة تسريب مياه وعاوز أكشف عليها. أنا في محافظة ظفار.',
      en: 'Hello, I have a water leak issue and need an inspection. I am in Dhofar Governorate.',
    },
    icon: 'droplet' as const,
  },
  {
    id: 'roof',
    label: { ar: 'أُرِيدُ عَزْلَ السَّطْحِ', en: 'I need roof insulation' },
    hint: { ar: 'وَاتِرْ بْرُوفْ سُعُودِيّ مَتِين', en: 'Saudi waterproof coating' },
    message: {
      ar: 'السلام عليكم، عاوز أستفسر عن عزل الأسطح. أنا في محافظة ظفار.',
      en: 'Hello, I would like to inquire about roof insulation. I am in Dhofar Governorate.',
    },
    icon: 'roof' as const,
  },
  {
    id: 'wall',
    label: { ar: 'عِنْدِي رُطُوبَةٌ فِي الحَائِطِ', en: 'Wall dampness / moisture' },
    hint: { ar: 'مُعَالَجَةٌ جِذْرِيَّةٌ لِلرُّطُوبَةِ وَالعَفَنِ', en: 'Root dampness & mold care' },
    message: {
      ar: 'السلام عليكم، عندي رطوبة ظاهرة في الحيطة وعاوز أعرف الحل. أنا في محافظة ظفار.',
      en: 'Hello, I have visible dampness on my wall and want the right solution. I am in Dhofar.',
    },
    icon: 'wall' as const,
  },
  {
    id: 'bath',
    label: { ar: 'عَزْلُ الحَمَّامَاتِ (ضَمَانُ ١٠ سَنَوَاتٍ)', en: 'Bathroom insulation (10-yr)' },
    hint: { ar: 'مَوَادُ عَزْلٍ سُعُودِيَّةٌ مَعَ ضَمَانِ ١٠ سَنَوَاتٍ', en: 'Saudi materials & 10-yr warranty' },
    message: {
      ar: 'السلام عليكم، أرغب في الاستفسار عن عزل الحمامات بضمان ١٠ سنوات في محافظة ظفار.',
      en: 'Hello, I want to inquire about bathroom waterproofing with the 10-year warranty in Dhofar.',
    },
    icon: 'shower' as const,
  },
  {
    id: 'tank',
    label: { ar: 'تَنْظِيفُ وَعَزْلُ خَزَّانِ المِيَاهِ', en: 'Water tank clean & sun coat' },
    hint: { ar: 'تَنْظِيفٌ قَبْلَ وَبَعْدَ + عَزْلٌ مِنَ الشَّمْسِ', en: 'Clean, sanitize & insulate' },
    message: {
      ar: 'السلام عليكم، أرغب في الاستفسار عن تنظيف خزان المياه وعزله من الشمس في صلالة وظفار.',
      en: 'Hello, I would like to inquire about water tank cleaning and sun insulation in Salalah/Dhofar.',
    },
    icon: 'tank' as const,
  },
  {
    id: 'general',
    label: { ar: 'اسْتِفْسَارٌ عَامٌّ وَاسْتِشَارَةٌ', en: 'General inquiry' },
    hint: { ar: 'رَدٌّ سَرِيعٌ وَاسْتِشَارَةٌ مَجَّانِيَّةٌ', en: 'Fast reply & free advice' },
    message: {
      ar: 'السلام عليكم، عاوز أستفسر عن خدمات شركة الضياء الماسية.',
      en: 'Hello, I would like to inquire about Aldiya Almasiya services.',
    },
    icon: 'message' as const,
  },
] as const;

export const QUICK_REPLIES = [
  {
    key: 'price',
    tag: { ar: 'السِّعْرُ', en: 'Price' },
    text: {
      ar: 'السِّعْرُ يَتَحَدَّدُ بَعْدَ المُعَايَنَةِ حَسَبَ مِسَاحَةِ السَّطْحِ وَحَالَتِهِ وَنَوْعِ المُعَالَجَةِ المَطْلُوبَةِ. ابْعَثْ لَنَا صُورَةَ السَّطْحِ وَمَوْقِعَكَ وَنَقُولُ لَكَ الخُطْوَةَ وَالتَّكْلِفَةَ التَّقْرِيبِيَّةَ قَبْلَ الزِّيَارَةِ.',
      en: 'Pricing is confirmed after inspection based on surface area, condition, and treatment needed. Send us a photo and your location on WhatsApp for guidance before the visit.',
    },
  },
  {
    key: 'location',
    tag: { ar: 'المَوْقِعُ', en: 'Coverage' },
    text: {
      ar: 'نُغَطِّي صَلَالَةَ الجَدِيدَةَ وَمُحَافَظَةَ ظُفَارَ، وَنَصِلُ لِلْعَمِيلِ فِي مَكَانِهِ لِلْمُعَايَنَةِ وَالتَّنْفِيذِ.',
      en: 'We cover New Salalah and Dhofar Governorate, visiting clients directly on site for inspection and execution.',
    },
  },
  {
    key: 'booking',
    tag: { ar: 'الحَجْزُ', en: 'Booking' },
    text: {
      ar: 'أَبْعِثْ لَنَا الاِسْمَ وَرَقْمَ التَّوَاصُلِ وَالمَوْقِعَ بِاللُّوكِيشِنِ وَالوَقْتَ المُنَاسِبَ لَكَ، وَسَنُؤَكِّدُ لَكَ المَوْعِدَ.',
      en: 'Send your name, contact number, GPS location pin, and preferred time on WhatsApp so we can confirm your appointment.',
    },
  },
  {
    key: 'photo',
    tag: { ar: 'الصُّورَةُ', en: 'Photo Tip' },
    text: {
      ar: 'أَرْسِلْ لَنَا صُورَةً وَاضِحَةً لِمَكَانِ التَّسَرُّبِ وَصُورَةً لِلسَّطْحِ مِنْ فَوْقَ إِنْ وُجِدَتْ؛ ذَلِكَ يُسَاعِدُنَا فِي تَحْدِيدِ السَّبَبِ المُحْتَمَلِ قَبْلَ المُعَايَنَةِ.',
      en: 'Sending a clear photo of the leak spot and the rooftop (if available) helps us assess the likely cause ahead of the visit.',
    },
  },
  {
    key: 'welcome',
    tag: { ar: 'رِسَالَةُ التَّرْحِيبِ', en: 'Welcome Msg' },
    text: {
      ar: 'حَيَّاكَ اللهُ فِي الضِّيَاءِ المَاسِيَّةِ 🌧️ نَخْدِمُكَ فِي عَزْلِ الأَسْطُحِ وَكَشْفِ تَسَرُّبَاتِ المِيَاهِ وَمُعَالَجَةِ الرُّطُوبَةِ وَخِدْمَاتِ الخَزَّانَاتِ فِي صَلَالَةَ وَمُحَافَظَةِ ظُفَارَ. لِمُسَاعَدَتِكَ بِسُرْعَةٍ أَرْسِلْ: ١- مَوْقِعَكَ ٢- صُورَةَ مَكَانِ التَّسَرُّبِ أَوِ السَّطْحِ ٣- المُشْكِلَةَ مُنْذُ مَتَى؟',
      en: 'Welcome to Aldiya Almasiya! We serve Salalah & Dhofar with roof insulation, leak detection, dampness care, and water tank services. For a quick reply, share: 1) your location, 2) a photo, 3) how long it has been leaking.',
    },
  },
  {
    key: 'afterhours',
    tag: { ar: 'خَارِجَ الأَوْقَاتِ', en: 'After Hours' },
    text: {
      ar: 'حَيَّاكَ اللهُ، وَصَلَتْنَا رِسَالَتُكَ فِي الضِّيَاءِ المَاسِيَّةِ. حَالِيًّا خَارِجَ أَوْقَاتِ العَمَلِ (السَّبْت–الخَمِيس ٩ ص – ٦ م)، وَإِنْ كَانَ التَّسَرُّبُ شَغَّالًا الآنَ أَرْسِلْ صُورَةً وَفِيدْيُو قَصِيرًا وَمَوْقِعَكَ وَسَنَرُدُّ أَوَّلَ مَا نَبْدَأُ.',
      en: 'We received your message! Outside working hours (Sat–Thu, 9 AM–6 PM). If there is an active leak right now, send a photo, short video, and location so we prioritize it first thing.',
    },
  },
] as const;

export const FAQ_ITEMS = [
  {
    id: 'omani-company',
    question: {
      ar: 'هَلْ شَرِكَةُ الضِّيَاءِ المَاسِيَّةِ عُمَانِيَّةٌ؟',
      en: 'Is Aldiya Almasiya an Omani company?',
    },
    answer: {
      ar: 'نَعَمْ، الضِّيَاءُ المَاسِيَّةُ شَرِكَةٌ عُمَانِيَّةٌ فِي صَلَالَةَ الجَدِيدَةِ بِمُحَافَظَةِ ظُفَارَ، أَمَّا كَلِمَةُ «السُّعُودِيِّ» فَتُشِيرُ فَقَطْ إِلَى مَادَّةِ الوَاتِرِ بْرُوفِ المُمْتَازَةِ المُسْتَخْدَمَةِ فِي العَزْلِ.',
      en: 'Yes, Aldiya Almasiya is an Omani company based in New Salalah, Dhofar Governorate. "Saudi" refers only to the high-grade waterproofing material used.',
    },
  },
  {
    id: 'bath-warranty',
    question: {
      ar: 'مَا هِيَ الخِدْمَةُ الَّتِي يَشْمَلُهَا ضَمَانُ ١٠ سَنَوَاتٍ؟',
      en: 'Which service carries the 10-year warranty?',
    },
    answer: {
      ar: 'ضَمَانُ العَشْرِ سَنَوَاتٍ مُخَصَّصٌ لِخِدْمَةِ عَزْلِ الحَمَّامَاتِ بِمَوَادَّ سُعُودِيَّةٍ، مَعَ الاهْتِمَامِ بِالحَوَافِّ وَالزَّوَايَا وَنِقَاطِ التَّسْرِيبِ. أَمَّا بَاقِي الخَدَمَاتِ فَتُوضَّحُ تَفَاصِيلُهَا أَثْنَاءَ الاسْتِشَارَةِ المَجَّانِيَّةِ.',
      en: 'The 10-year warranty applies specifically to our bathroom waterproofing service using Saudi materials. Details for other services are explained clearly during the free consultation.',
    },
  },
  {
    id: 'tank-services',
    question: {
      ar: 'هَلْ تُقَدِّمُونَ تَنْظِيفَ وَعَزْلَ خَزَّانَاتِ المِيَاهِ؟',
      en: 'Do you clean and insulate water tanks?',
    },
    answer: {
      ar: 'نَعَمْ! نُقَدِّمُ تَنْظِيفَ وَتَعْقِيمَ خَزَّانَاتِ المِيَاهِ مَعَ إِزَالَةِ التَّرَسُّبَاتِ وَالأَمْلَاحِ وَتَوْضِيحِ الفَرْقِ قَبْلَ وَبَعْدَ، ثُمَّ عَزْلَ الخَزَّانِ مِنَ الشَّمْسِ بَعْدَ غَسِيلِهِ لِمِيَاهٍ أَكْثَرَ بُرُودَةً وَنَقَاءً.',
      en: 'Yes! We provide full water tank cleaning and sanitizing with before-and-after clarity, followed by solar heat insulation after washing to help keep water cooler and cleaner.',
    },
  },
  {
    id: 'price-how',
    question: {
      ar: 'كَيْفَ يَتِمُّ تَحْدِيدُ السِّعْرِ؟',
      en: 'How is pricing determined?',
    },
    answer: {
      ar: 'السِّعْرُ يَتَحَدَّدُ بَعْدَ المُعَايَنَةِ حَسَبَ مِسَاحَةِ السَّطْحِ أَوِ الخَزَّانِ وَحَالَتِهِ وَنَوْعِ المُعَالَجَةِ المَطْلُوبَةِ. أَرْسِلْ صُورَةً وَمَوْقِعَكَ عَلَى وَاتْسَاب 75370818 لِاسْتِشَارَةٍ مَجَّانِيَّةٍ.',
      en: 'Pricing is determined after inspection based on surface/tank size, condition, and required treatment. Send a photo and location on WhatsApp 75370818 for a free consultation.',
    },
  },
  {
    id: 'areas',
    question: {
      ar: 'مَا مَنَاطِقُ الخِدْمَةِ وَأَوْقَاتُ العَمَلِ؟',
      en: 'Where do you serve and what are your hours?',
    },
    answer: {
      ar: 'نَخْدِمُ صَلَالَةَ الجَدِيدَةَ وَمُحَافَظَةَ ظُفَارَ وَنَصِلُ إِلَى العَمِيلِ فِي مَكَانِهِ. أَوْقَاتُ العَمَلِ: السَّبْت إِلَى الخَمِيس مِنْ ٩:٠٠ صَبَاحًا حَتَّى ٦:٠٠ مَسَاءً.',
      en: 'We serve New Salalah and Dhofar Governorate directly at the client’s location. Working hours: Saturday to Thursday, 9:00 AM to 6:00 PM.',
    },
  },
] as const;

export const DHOFAR_AREAS = {
  ar: [
    'صلالة الجديدة',
    'صلالة (المركز)',
    'السعادة',
    'عوقد',
    'دهاريز',
    'الحافة',
    'طاقة',
    'مرباط',
    'ثمريت',
    'رخيوت / ضلكوت',
    'مقشن / شليم',
    'منطقة أخرى في سلطنة عُمان',
  ],
  en: [
    'New Salalah',
    'Salalah Central',
    'Al Saadah',
    'Awqad',
    'Al Dahariz',
    'Al Haffa',
    'Taqah',
    'Mirbat',
    'Thumrait',
    'Rakhyut / Dhalkut',
    'Muqshin / Shaleem',
    'Other area in Oman',
  ],
} as const;

export const PROBLEM_TYPES = {
  ar: [
    'عزل الأسطح بالواتر بروف السعودي',
    'عزل الحمامات (ضمان ١٠ سنوات)',
    'كشف التسربات ومعالجة الرطوبة',
    'تنظيف خزانات المياه قبل وبعد',
    'عزل خزان المياه من الشمس بعد غسيله',
    'استشارة مجانية عامة',
  ],
  en: [
    'Roof Waterproofing (Saudi Coating)',
    'Bathroom Waterproofing (10-Yr Warranty)',
    'Leak Detection & Dampness Treatment',
    'Water Tank Cleaning & Sanitizing',
    'Water Tank Sun Insulation',
    'General Free Consultation',
  ],
} as const;
