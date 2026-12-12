import type { LanguageCode } from './i18n';
import type { TabType } from '../App';

export const HOME_META_DESCRIPTIONS: Record<LanguageCode, string> = {
  en: 'Check exact world time, compare time zones visually, explore a live 3D day-night Earth globe, and use precision time, date, and astronomy tools on Time 941.',
  es: 'Consulta la hora exacta mundial, compara zonas horarias visualmente, explora un globo 3D día-noche en vivo y usa herramientas de tiempo en Time 941.',
  zh: '在 Time 941 查看全球精确时间、可视化对比时区、探索实时 3D 昼夜地球仪，并使用精准的时间、日期与天文工具。',
  hi: 'Time 941 पर सटीक विश्व समय देखें, टाइम ज़ोन की तुलना करें, लाइव 3D दिन-रात ग्लोब देखें और सटीक समय व तिथि टूल का उपयोग करें।',
  ar: 'تحقق من الوقت العالمي الدقيق، وقارن المناطق الزمنية بصرياً، واستكشف كرة أرضية ثلاثية الأبعاد مباشرة، واستخدم أدوات الوقت الدقيقة على Time 941.',
  fr: 'Consultez l’heure exacte dans le monde, comparez les fuseaux horaires, explorez un globe 3D jour-nuit en direct et utilisez des outils de temps sur Time 941.',
  bn: 'Time 941-এ সঠিক বিশ্ব সময় দেখুন, টাইম জোন তুলনা করুন, লাইভ 3D দিন-রাত গ্লোব দেখুন এবং নির্ভুল সময় ও তারিখ টুল ব্যবহার করুন।',
  pt: 'Confira a hora exata mundial, compare fusos horários visualmente, explore um globo 3D dia-noite ao vivo e use ferramentas de tempo precisas no Time 941.',
  ru: 'Узнавайте точное мировое время, сравнивайте часовые пояса, изучайте 3D-глобус дня и ночи и используйте точные инструменты времени на Time 941.',
  ja: 'Time 941 で正確な世界時計を確認し、タイムゾーンを視覚的に比較し、リアルタイムの3D昼夜地球儀や高精度な時間・日付ツールをご利用ください。'
};

interface BuildMetaDescriptionParams {
  language: LanguageCode;
  activeTab: TabType;
  isSpecificCitySelected: boolean;
  cityName?: string;
  countryName?: string;
  pageTitle: string;
}

/**
 * Builds a concise, localized meta description aligned with the active route and city.
 */
export function buildMetaDescription({
  language,
  activeTab,
  isSpecificCitySelected,
  cityName,
  countryName,
  pageTitle
}: BuildMetaDescriptionParams): string {
  const baseDescription = HOME_META_DESCRIPTIONS[language] ?? HOME_META_DESCRIPTIONS.en;

  if (activeTab === 'home' && isSpecificCitySelected && cityName && countryName) {
    if (language === 'en') {
      return `Check the exact current local time, UTC offset, sunrise, sunset, and daylight saving status in ${cityName}, ${countryName} on Time 941.`;
    }
    if (language === 'es') {
      return `Consulta la hora exacta actual, desfase UTC, amanecer, atardecer y cambio de hora en ${cityName}, ${countryName} en Time 941.`;
    }
    return `${pageTitle}. ${baseDescription}`;
  }

  if (activeTab !== 'home') {
    return `${pageTitle} — ${baseDescription}`;
  }

  return baseDescription;
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el && el.getAttribute('content') !== content) {
    el.setAttribute('content', content);
  }
}

/**
 * Synchronizes document meta description and social preview tags only when values change.
 */
export function syncDocumentMeta(title: string, description: string): void {
  if (typeof document === 'undefined') return;
  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
}
