import type { LanguageCode } from './i18n';
import type { TabType } from './routes';

export interface RouteSeoMeta {
  title: string;
  description: string;
  h1: string;
}

export const EN_ROUTE_SEO: Record<TabType, RouteSeoMeta> = {
  home: {
    title: 'Time 941 — Exact World Time, Time Zone Converter & Precision Clocks',
    description:
      'Check exact world time synced to atomic precision, compare time zones visually, explore a live 3D day-night Earth globe, and use free online time tools on Time 941.',
    h1: 'Time 941 — Exact World Time, Time Zone Converter & Precision Clocks'
  },
  'world-clock': {
    title: 'World Clock — Live Current Local Time in 170+ Cities | Time 941',
    description:
      'Track exact current local time across 170+ major cities worldwide. Compare UTC offsets, day or night status, and pin your favorite world clocks on Time 941.',
    h1: 'World Clock — Live Local Time Around the World'
  },
  compare: {
    title: 'Meeting Planner & Time Zone Comparator Across Cities | Time 941',
    description:
      'Find the best overlapping meeting hours across multiple time zones. Visually compare business hours, share meeting links, and export calendar invites.',
    h1: 'International Meeting Planner & Time Zone Comparator'
  },
  'tz-map': {
    title: 'Interactive World Time Zone Map & Live Solar Terminator | Time 941',
    description:
      'Explore political time zone borders worldwide including fractional offsets like UTC+5:30 and UTC+5:45, overlaid with a live day-night solar map.',
    h1: 'Interactive World Time Zone Map'
  },
  'tz-converter': {
    title: 'Time Zone Converter (EST, PST, UTC, CET, IST, JST) | Time 941',
    description:
      'Convert any date and time instantly between EST, PST, CST, GMT, UTC, CET, IST, JST, and 400+ IANA time zones with automatic DST adjustment.',
    h1: 'Time Zone Converter'
  },
  'city-diff': {
    title: 'City-to-City Time Difference Calculator | Time 941',
    description:
      'Calculate the exact hour difference between any two cities worldwide, see who is ahead or behind, and jump directly into the meeting planner.',
    h1: 'City-to-City Time Difference Calculator'
  },
  dst: {
    title: 'Daylight Saving Time (DST) Tracker & Clock Change Countdown | Time 941',
    description:
      'Check upcoming Daylight Saving Time transitions, spring forward and fall back dates, and see whether any city currently observes summer time.',
    h1: 'Daylight Saving Time (DST) Tracker & Countdown'
  },
  unix: {
    title: 'Unix Timestamp & Epoch Converter (Seconds & Milliseconds) | Time 941',
    description:
      'Convert Unix epoch timestamps to human-readable UTC and local dates in seconds, milliseconds, or microseconds with ISO 8601 output.',
    h1: 'Unix Timestamp & Epoch Converter'
  },
  'date-calc': {
    title: 'Date & Business Days Calculator — Add or Subtract Dates | Time 941',
    description:
      'Calculate days, weeks, months, or working business days between two dates, or add and subtract days from any calendar date.',
    h1: 'Date & Business Days Calculator'
  },
  calendar: {
    title: 'World Calendar & Public Holidays by Country | Time 941',
    description:
      'Browse a clean monthly and yearly calendar with ISO week numbers and official public holidays across major countries.',
    h1: 'Calendar & Public Holidays Explorer'
  },
  age: {
    title: 'Exact Age Calculator — Years, Months, Days & Next Birthday | Time 941',
    description:
      'Calculate your exact chronological age down to years, months, weeks, days, hours, and see a live countdown to your next birthday.',
    h1: 'Exact Chronological Age Calculator'
  },
  'sun-moon': {
    title: 'Sunrise, Sunset, Golden Hour & Live 3D Moon Phases | Time 941',
    description:
      'Check exact sunrise, sunset, solar noon, golden hour, civil twilight, day length, and current lunar illumination with an interactive 3D moon.',
    h1: 'Sunrise, Golden Hour & Moon Phase Calculator'
  },
  stopwatch: {
    title: 'Online Stopwatch with Lap Times & Millisecond Precision | Time 941',
    description:
      'Free precision online stopwatch with millisecond readout, instant lap splits, keyboard shortcuts, and zero clutter.',
    h1: 'Precision Online Stopwatch'
  },
  timer: {
    title: 'Online Countdown Timer with Live Tab Display & Alarm | Time 941',
    description:
      'Set a reliable online countdown timer with presets, live browser tab countdown, and audio alert that keeps running while you browse.',
    h1: 'Online Countdown Timer'
  },
  alarm: {
    title: 'Free Online Alarm Clock with Custom Labels & Sound | Time 941',
    description:
      'Set an online alarm clock right in your browser with custom labels, 12h/24h support, and persistent background alerts.',
    h1: 'Online Alarm Clock'
  },
  blog: {
    title: 'Time 941 Blog — Time Zones, Apple 9:41 History & Chronometry',
    description:
      'Read in-depth guides on why Apple uses 9:41 AM, UTC vs GMT, international meeting planning, jet lag science, and atomic clocks.',
    h1: 'Time 941 Blog — Time Intelligence & Tech Culture'
  },
  about: {
    title: 'About Time 941 — Precision World Time & Astronomy Platform',
    description:
      'Learn about Time 941, our IANA time zone and solar telemetry methodology, editorial standards, and commitment to fast, ad-light precision.',
    h1: 'About Time 941'
  },
  privacy: {
    title: 'Privacy Policy — Time 941',
    description:
      'Read the Time 941 Privacy Policy covering local-first browser storage, analytics, advertising disclosures, and your privacy rights.',
    h1: 'Privacy Policy'
  },
  terms: {
    title: 'Terms & Conditions — Time 941',
    description:
      'Review the Terms & Conditions for using Time 941 world clocks, time zone converters, astronomy calculators, and editorial content.',
    h1: 'Terms & Conditions'
  },
  contact: {
    title: 'Contact Time 941 — Support & Editorial Inquiries',
    description:
      'Get in touch with the Time 941 team for technical feedback, time zone corrections, partnerships, or support at support@time941.com.',
    h1: 'Contact Time 941'
  }
};

export const HOME_META_DESCRIPTIONS: Record<LanguageCode, string> = {
  en: EN_ROUTE_SEO.home.description,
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
    if (language === 'en') {
      return EN_ROUTE_SEO[activeTab].description;
    }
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
 * Synchronizes document meta description, canonical link, and social preview tags.
 */
export function syncDocumentMeta(title: string, description: string, canonicalUrl?: string): void {
  if (typeof document === 'undefined') return;
  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);

  if (canonicalUrl) {
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl && canonicalEl.getAttribute('href') !== canonicalUrl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }
    setMetaContent('meta[property="og:url"]', canonicalUrl);
  }
}
