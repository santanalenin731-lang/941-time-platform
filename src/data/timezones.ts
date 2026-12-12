import type { LanguageCode } from '../lib/i18n';

export interface TimezoneAbbrev {
  id: string;
  abbr: string;
  nameEn: string;
  nameEs: string;
  iana: string;
  fixedOffsetMinutes?: number; // For fixed-offset zones like UTC/GMT/EST-fixed
  sampleCity: string;
  region: 'Americas' | 'Europe' | 'Asia' | 'Oceania' | 'Global';
  disambiguationEn?: string;
  disambiguationEs?: string;
  dstPairAbbr?: string; // e.g., EST <-> EDT
}

export const TIMEZONE_ABBREVS: TimezoneAbbrev[] = [
  {
    id: 'utc',
    abbr: 'UTC',
    nameEn: 'Coordinated Universal Time',
    nameEs: 'Tiempo Universal Coordinado',
    iana: 'UTC',
    fixedOffsetMinutes: 0,
    sampleCity: 'Universal Reference',
    region: 'Global'
  },
  {
    id: 'gmt',
    abbr: 'GMT',
    nameEn: 'Greenwich Mean Time',
    nameEs: 'Hora del Meridiano de Greenwich',
    iana: 'Europe/London',
    fixedOffsetMinutes: 0,
    sampleCity: 'London (Winter)',
    region: 'Europe',
    dstPairAbbr: 'BST'
  },
  {
    id: 'est',
    abbr: 'EST',
    nameEn: 'Eastern Standard Time (North America)',
    nameEs: 'Hora Estándar del Este (Norteamérica)',
    iana: 'America/New_York',
    sampleCity: 'New York / Miami / Toronto',
    region: 'Americas',
    dstPairAbbr: 'EDT',
    disambiguationEn: 'Uses live New York offset (switches to EDT UTC-4 in summer).',
    disambiguationEs: 'Usa el horario vivo de Nueva York (cambia a EDT UTC-4 en verano).'
  },
  {
    id: 'edt',
    abbr: 'EDT',
    nameEn: 'Eastern Daylight Time',
    nameEs: 'Hora de Verano del Este',
    iana: 'America/New_York',
    fixedOffsetMinutes: -240,
    sampleCity: 'New York (Summer)',
    region: 'Americas',
    dstPairAbbr: 'EST'
  },
  {
    id: 'cst',
    abbr: 'CST',
    nameEn: 'Central Standard Time (North America)',
    nameEs: 'Hora Estándar Central (Norteamérica)',
    iana: 'America/Chicago',
    sampleCity: 'Chicago / Dallas / Mexico City',
    region: 'Americas',
    dstPairAbbr: 'CDT',
    disambiguationEn: 'CST can also mean China Standard Time (UTC+8) or Cuba Standard Time (UTC-5).',
    disambiguationEs: 'CST también puede referirse a China Standard Time (UTC+8) o Cuba (UTC-5).'
  },
  {
    id: 'mst',
    abbr: 'MST',
    nameEn: 'Mountain Standard Time',
    nameEs: 'Hora Estándar de la Montaña',
    iana: 'America/Denver',
    sampleCity: 'Denver / Phoenix',
    region: 'Americas',
    dstPairAbbr: 'MDT'
  },
  {
    id: 'pst',
    abbr: 'PST',
    nameEn: 'Pacific Standard Time',
    nameEs: 'Hora Estándar del Pacífico',
    iana: 'America/Los_Angeles',
    sampleCity: 'Los Angeles / San Francisco / Vancouver',
    region: 'Americas',
    dstPairAbbr: 'PDT',
    disambiguationEn: 'Uses live Los Angeles offset (switches to PDT UTC-7 in summer).',
    disambiguationEs: 'Usa el horario vivo de Los Ángeles (cambia a PDT UTC-7 en verano).'
  },
  {
    id: 'pdt',
    abbr: 'PDT',
    nameEn: 'Pacific Daylight Time',
    nameEs: 'Hora de Verano del Pacífico',
    iana: 'America/Los_Angeles',
    fixedOffsetMinutes: -420,
    sampleCity: 'Los Angeles (Summer)',
    region: 'Americas',
    dstPairAbbr: 'PST'
  },
  {
    id: 'ast',
    abbr: 'AST',
    nameEn: 'Atlantic Standard Time (Caribbean / RD)',
    nameEs: 'Hora Estándar del Atlántico (Caribe / RD)',
    iana: 'America/Santo_Domingo',
    fixedOffsetMinutes: -240,
    sampleCity: 'Santo Domingo / San Juan',
    region: 'Americas',
    disambiguationEn: 'AST can also mean Arabia Standard Time (UTC+3). Here it is Atlantic UTC-4.',
    disambiguationEs: 'AST también puede referirse a Arabia Standard Time (UTC+3). Aquí es Atlántico UTC-4.'
  },
  {
    id: 'art',
    abbr: 'ART',
    nameEn: 'Argentina Time',
    nameEs: 'Hora de Argentina',
    iana: 'America/Argentina/Buenos_Aires',
    fixedOffsetMinutes: -180,
    sampleCity: 'Buenos Aires',
    region: 'Americas'
  },
  {
    id: 'brt',
    abbr: 'BRT',
    nameEn: 'Brasília Time',
    nameEs: 'Hora de Brasilia',
    iana: 'America/Sao_Paulo',
    fixedOffsetMinutes: -180,
    sampleCity: 'São Paulo / Río de Janeiro',
    region: 'Americas'
  },
  {
    id: 'cot',
    abbr: 'COT',
    nameEn: 'Colombia Time',
    nameEs: 'Hora de Colombia',
    iana: 'America/Bogota',
    fixedOffsetMinutes: -300,
    sampleCity: 'Bogotá / Lima',
    region: 'Americas'
  },
  {
    id: 'clt',
    abbr: 'CLT',
    nameEn: 'Chile Standard Time',
    nameEs: 'Hora de Chile',
    iana: 'America/Santiago',
    sampleCity: 'Santiago',
    region: 'Americas',
    dstPairAbbr: 'CLST'
  },
  {
    id: 'cet',
    abbr: 'CET',
    nameEn: 'Central European Time',
    nameEs: 'Hora de Europa Central',
    iana: 'Europe/Madrid',
    sampleCity: 'Madrid / Paris / Berlin / Rome',
    region: 'Europe',
    dstPairAbbr: 'CEST',
    disambiguationEn: 'Uses live Madrid/Paris offset (switches to CEST UTC+2 in summer).',
    disambiguationEs: 'Usa el horario vivo de Madrid/París (cambia a CEST UTC+2 en verano).'
  },
  {
    id: 'cest',
    abbr: 'CEST',
    nameEn: 'Central European Summer Time',
    nameEs: 'Hora de Verano de Europa Central',
    iana: 'Europe/Madrid',
    fixedOffsetMinutes: 120,
    sampleCity: 'Madrid / Paris (Summer)',
    region: 'Europe',
    dstPairAbbr: 'CET'
  },
  {
    id: 'bst',
    abbr: 'BST',
    nameEn: 'British Summer Time',
    nameEs: 'Hora de Verano Británica',
    iana: 'Europe/London',
    fixedOffsetMinutes: 60,
    sampleCity: 'London (Summer)',
    region: 'Europe',
    dstPairAbbr: 'GMT',
    disambiguationEn: 'BST can also mean Bangladesh Standard Time (UTC+6). Here it is British Summer Time UTC+1.',
    disambiguationEs: 'BST también puede ser Bangladesh (UTC+6). Aquí corresponde a Reino Unido UTC+1.'
  },
  {
    id: 'wet',
    abbr: 'WET',
    nameEn: 'Western European Time',
    nameEs: 'Hora de Europa Occidental',
    iana: 'Europe/Lisbon',
    sampleCity: 'Lisbon / Canary Islands',
    region: 'Europe',
    dstPairAbbr: 'WEST'
  },
  {
    id: 'eet',
    abbr: 'EET',
    nameEn: 'Eastern European Time',
    nameEs: 'Hora de Europa Oriental',
    iana: 'Europe/Athens',
    sampleCity: 'Athens / Helsinki / Bucharest',
    region: 'Europe',
    dstPairAbbr: 'EEST'
  },
  {
    id: 'gst',
    abbr: 'GST',
    nameEn: 'Gulf Standard Time',
    nameEs: 'Hora Estándar del Golfo',
    iana: 'Asia/Dubai',
    fixedOffsetMinutes: 240,
    sampleCity: 'Dubai / Abu Dhabi',
    region: 'Asia'
  },
  {
    id: 'ist',
    abbr: 'IST',
    nameEn: 'India Standard Time',
    nameEs: 'Hora Estándar de la India',
    iana: 'Asia/Kolkata',
    fixedOffsetMinutes: 330,
    sampleCity: 'New Delhi / Mumbai / Bengaluru',
    region: 'Asia',
    disambiguationEn: 'IST can also mean Irish Standard Time (UTC+1) or Israel Standard Time (UTC+2). Here it is India UTC+5:30.',
    disambiguationEs: 'IST también puede ser Irlanda (UTC+1) o Israel (UTC+2). Aquí corresponde a India UTC+5:30.'
  },
  {
    id: 'sgt',
    abbr: 'SGT',
    nameEn: 'Singapore Time',
    nameEs: 'Hora de Singapur',
    iana: 'Asia/Singapore',
    fixedOffsetMinutes: 480,
    sampleCity: 'Singapore / Hong Kong',
    region: 'Asia'
  },
  {
    id: 'cst-cn',
    abbr: 'CST (CN)',
    nameEn: 'China Standard Time',
    nameEs: 'Hora Estándar de China',
    iana: 'Asia/Shanghai',
    fixedOffsetMinutes: 480,
    sampleCity: 'Beijing / Shanghai',
    region: 'Asia'
  },
  {
    id: 'jst',
    abbr: 'JST',
    nameEn: 'Japan Standard Time',
    nameEs: 'Hora Estándar de Japón',
    iana: 'Asia/Tokyo',
    fixedOffsetMinutes: 540,
    sampleCity: 'Tokyo / Osaka',
    region: 'Asia'
  },
  {
    id: 'kst',
    abbr: 'KST',
    nameEn: 'Korea Standard Time',
    nameEs: 'Hora Estándar de Corea',
    iana: 'Asia/Seoul',
    fixedOffsetMinutes: 540,
    sampleCity: 'Seoul',
    region: 'Asia'
  },
  {
    id: 'aest',
    abbr: 'AEST',
    nameEn: 'Australian Eastern Time',
    nameEs: 'Hora del Este de Australia',
    iana: 'Australia/Sydney',
    sampleCity: 'Sydney / Melbourne',
    region: 'Oceania',
    dstPairAbbr: 'AEDT'
  },
  {
    id: 'nzst',
    abbr: 'NZST',
    nameEn: 'New Zealand Time',
    nameEs: 'Hora de Nueva Zelanda',
    iana: 'Pacific/Auckland',
    sampleCity: 'Auckland / Wellington',
    region: 'Oceania',
    dstPairAbbr: 'NZDT'
  }
];

export const POPULAR_TZ_PAIRS: Array<{ from: string; to: string; label: string }> = [
  { from: 'est', to: 'pst', label: 'EST → PST' },
  { from: 'est', to: 'cet', label: 'EST → CET' },
  { from: 'utc', to: 'est', label: 'UTC → EST' },
  { from: 'pst', to: 'ist', label: 'PST → IST' },
  { from: 'gmt', to: 'cst', label: 'GMT → CST' },
  { from: 'ast', to: 'cet', label: 'AST → CET' },
  { from: 'est', to: 'jst', label: 'EST → JST' }
];

type Localized10 = Record<LanguageCode, string>;

const TIMEZONE_NAME_TRANSLATIONS: Record<string, Localized10> = {
  utc: {
    es: 'Tiempo Universal Coordinado',
    en: 'Coordinated Universal Time',
    zh: '协调世界时',
    hi: 'समन्वित सार्वत्रिक समय',
    ar: 'التوقيت العالمي المنسق',
    fr: 'Temps universel coordonné',
    bn: 'সমন্বিত সর্বজনীন সময়',
    pt: 'Tempo Universal Coordenado',
    ru: 'Всемирное координированное время',
    ja: '協定世界時'
  },
  gmt: {
    es: 'Hora del Meridiano de Greenwich',
    en: 'Greenwich Mean Time',
    zh: '格林尼治标准时间',
    hi: 'ग्रीनविच मीन टाइम',
    ar: 'توقيت غرينتش',
    fr: 'Heure moyenne de Greenwich',
    bn: 'গ্রিনিচ মান সময়',
    pt: 'Horário de Greenwich',
    ru: 'Среднее время по Гринвичу',
    ja: 'グリニッジ標準時'
  },
  est: {
    es: 'Hora Estándar del Este (Norteamérica)',
    en: 'Eastern Standard Time (North America)',
    zh: '北美东部标准时间',
    hi: 'पूर्वी मानक समय (उत्तरी अमेरिका)',
    ar: 'التوقيت الشرقي القياسي (أمريكا الشمالية)',
    fr: "Heure normale de l'Est (Amérique du Nord)",
    bn: 'পূর্বাঞ্চলীয় মান সময় (উত্তর আমেরিকা)',
    pt: 'Horário Padrão do Leste (América do Norte)',
    ru: 'Североамериканское восточное время',
    ja: '米国東部標準時'
  },
  edt: {
    es: 'Hora de Verano del Este',
    en: 'Eastern Daylight Time',
    zh: '北美东部夏令时间',
    hi: 'पूर्वी डेलाइट समय',
    ar: 'التوقيت الشرقي الصيفي',
    fr: "Heure avancée de l'Est",
    bn: 'পূর্বাঞ্চলীয় দিবালোক সময়',
    pt: 'Horário de Verão do Leste',
    ru: 'Восточное летнее время (США)',
    ja: '米国東部夏時間'
  },
  cst: {
    es: 'Hora Estándar Central (Norteamérica)',
    en: 'Central Standard Time (North America)',
    zh: '北美中部标准时间',
    hi: 'केंद्रीय मानक समय (उत्तरी अमेरिका)',
    ar: 'التوقيت المركزي القياسي (أمريكا الشمالية)',
    fr: 'Heure normale du Centre (Amérique du Nord)',
    bn: 'মধ্যাঞ্চলীয় মান সময় (উত্তর আমেরিকা)',
    pt: 'Horário Padrão Central (América do Norte)',
    ru: 'Североамериканское центральное время',
    ja: '米国中部標準時'
  },
  mst: {
    es: 'Hora Estándar de la Montaña',
    en: 'Mountain Standard Time',
    zh: '北美山地标准时间',
    hi: 'पर्वतीय मानक समय',
    ar: 'توقيت الجبال القياسي',
    fr: 'Heure normale des Rocheuses',
    bn: 'পার্বত্য মান সময়',
    pt: 'Horário Padrão das Montanhas',
    ru: 'Горное время (США)',
    ja: '米国山岳部標準時'
  },
  pst: {
    es: 'Hora Estándar del Pacífico',
    en: 'Pacific Standard Time',
    zh: '北美太平洋标准时间',
    hi: 'प्रशांत मानक समय',
    ar: 'توقيت المحيط الهادئ القياسي',
    fr: 'Heure normale du Pacifique',
    bn: 'প্রশান্ত মহাসাগরীয় মান সময়',
    pt: 'Horário Padrão do Pacífico',
    ru: 'Тихоокеанское стандартное время',
    ja: '米国太平洋標準時'
  },
  pdt: {
    es: 'Hora de Verano del Pacífico',
    en: 'Pacific Daylight Time',
    zh: '北美太平洋夏令时间',
    hi: 'प्रशांत डेलाइट समय',
    ar: 'توقيت المحيط الهادئ الصيفي',
    fr: 'Heure avancée du Pacifique',
    bn: 'প্রশান্ত মহাসাগরীয় দিবালোক সময়',
    pt: 'Horário de Verão do Pacífico',
    ru: 'Тихоокеанское летнее время',
    ja: '米国太平洋夏時間'
  },
  ast: {
    es: 'Hora Estándar del Atlántico (Caribe / RD)',
    en: 'Atlantic Standard Time (Caribbean / DR)',
    zh: '大西洋标准时间（加勒比 / 多米尼加）',
    hi: 'अटलांटिक मानक समय (कैरेबियन / डोमिनिकन गणराज्य)',
    ar: 'التوقيت الأطلسي القياسي (الكاريبي)',
    fr: "Heure normale de l'Atlantique (Caraïbes / RD)",
    bn: 'আটলান্টিক মান সময় (ক্যারিবীয়)',
    pt: 'Horário Padrão do Atlântico (Caribe / RD)',
    ru: 'Атлантическое стандартное время (Карибы)',
    ja: '大西洋標準時（カリブ海）'
  },
  art: {
    es: 'Hora de Argentina',
    en: 'Argentina Time',
    zh: '阿根廷时间',
    hi: 'अर्जेंटीना समय',
    ar: 'توقيت الأرجنتين',
    fr: "Heure d'Argentine",
    bn: 'আর্জেন্টিনা সময়',
    pt: 'Horário da Argentina',
    ru: 'Аргентинское время',
    ja: 'アルゼンチン時間'
  },
  brt: {
    es: 'Hora de Brasilia',
    en: 'Brasília Time',
    zh: '巴西利亚时间',
    hi: 'ब्रासीलिया समय',
    ar: 'توقيت برازيليا',
    fr: 'Heure de Brasilia',
    bn: 'ব্রাসিলিয়া সময়',
    pt: 'Horário de Brasília',
    ru: 'Время Бразилиа',
    ja: 'ブラジリア時間'
  },
  cot: {
    es: 'Hora de Colombia',
    en: 'Colombia Time',
    zh: '哥伦比亚时间',
    hi: 'कोलंबिया समय',
    ar: 'توقيت كولومبيا',
    fr: 'Heure de Colombie',
    bn: 'কলম্বিয়া সময়',
    pt: 'Horário da Colômbia',
    ru: 'Колумбийское время',
    ja: 'コロンビア時間'
  },
  clt: {
    es: 'Hora de Chile',
    en: 'Chile Standard Time',
    zh: '智利标准时间',
    hi: 'चिली मानक समय',
    ar: 'توقيت تشيلي القياسي',
    fr: 'Heure normale du Chili',
    bn: 'চিলি মান সময়',
    pt: 'Horário Padrão do Chile',
    ru: 'Чилийское стандартное время',
    ja: 'チリ標準時'
  },
  cet: {
    es: 'Hora de Europa Central',
    en: 'Central European Time',
    zh: '中欧时间',
    hi: 'मध्य यूरोपीय समय',
    ar: 'توقيت وسط أوروبا',
    fr: "Heure d'Europe centrale",
    bn: 'মধ্য ইউরোপীয় সময়',
    pt: 'Horário da Europa Central',
    ru: 'Центральноевропейское время',
    ja: '中央ヨーロッパ時間'
  },
  cest: {
    es: 'Hora de Verano de Europa Central',
    en: 'Central European Summer Time',
    zh: '中欧夏令时间',
    hi: 'मध्य यूरोपीय ग्रीष्मकालीन समय',
    ar: 'توقيت وسط أوروبا الصيفي',
    fr: "Heure d'été d'Europe centrale",
    bn: 'মধ্য ইউরোপীয় গ্রীষ্মকালীন সময়',
    pt: 'Horário de Verão da Europa Central',
    ru: 'Центральноевропейское летнее время',
    ja: '中央ヨーロッパ夏時間'
  },
  bst: {
    es: 'Hora de Verano Británica',
    en: 'British Summer Time',
    zh: '英国夏令时间',
    hi: 'ब्रिटिश ग्रीष्मकालीन समय',
    ar: 'التوقيت الصيفي البريطاني',
    fr: "Heure d'été britannique",
    bn: 'ব্রিটিশ গ্রীষ্মকালীন সময়',
    pt: 'Horário de Verão Britânico',
    ru: 'Британское летнее время',
    ja: '英国夏時間'
  },
  wet: {
    es: 'Hora de Europa Occidental',
    en: 'Western European Time',
    zh: '西欧时间',
    hi: 'पश्चिमी यूरोपीय समय',
    ar: 'توقيت غرب أوروبا',
    fr: "Heure d'Europe de l'Ouest",
    bn: 'পশ্চিম ইউরোপীয় সময়',
    pt: 'Horário da Europa Ocidental',
    ru: 'Западноевропейское время',
    ja: '西ヨーロッパ時間'
  },
  eet: {
    es: 'Hora de Europa Oriental',
    en: 'Eastern European Time',
    zh: '东欧时间',
    hi: 'पूर्वी यूरोपीय समय',
    ar: 'توقيت شرق أوروبا',
    fr: "Heure d'Europe de l'Est",
    bn: 'পূর্ব ইউরোপীয় সময়',
    pt: 'Horário da Europa Oriental',
    ru: 'Восточноевропейское время',
    ja: '東ヨーロッパ時間'
  },
  gst: {
    es: 'Hora Estándar del Golfo',
    en: 'Gulf Standard Time',
    zh: '海湾标准时间',
    hi: 'खाड़ी मानक समय',
    ar: 'توقيت الخليج القياسي',
    fr: 'Heure normale du Golfe',
    bn: 'উপসাগরীয় মান সময়',
    pt: 'Horário Padrão do Golfo',
    ru: 'Стандартное время Персидского залива',
    ja: '湾岸標準時'
  },
  ist: {
    es: 'Hora Estándar de la India',
    en: 'India Standard Time',
    zh: '印度标准时间',
    hi: 'भारतीय मानक समय',
    ar: 'التوقيت القياسي الهندي',
    fr: "Heure normale de l'Inde",
    bn: 'ভারতীয় মান সময়',
    pt: 'Horário Padrão da Índia',
    ru: 'Индийское стандартное время',
    ja: 'インド標準時'
  },
  sgt: {
    es: 'Hora de Singapur',
    en: 'Singapore Time',
    zh: '新加坡时间',
    hi: 'सिंगापुर समय',
    ar: 'توقيت سنغافورة',
    fr: 'Heure de Singapour',
    bn: 'সিঙ্গাপুর সময়',
    pt: 'Horário de Singapura',
    ru: 'Сингапурское время',
    ja: 'シンガポール時間'
  },
  'cst-cn': {
    es: 'Hora Estándar de China',
    en: 'China Standard Time',
    zh: '中国标准时间',
    hi: 'चीन मानक समय',
    ar: 'توقيت الصين القياسي',
    fr: 'Heure normale de Chine',
    bn: 'চীন মান সময়',
    pt: 'Horário Padrão da China',
    ru: 'Китайское стандартное время',
    ja: '中国標準時'
  },
  jst: {
    es: 'Hora Estándar de Japón',
    en: 'Japan Standard Time',
    zh: '日本标准时间',
    hi: 'जापान मानक समय',
    ar: 'توقيت اليابان القياسي',
    fr: 'Heure normale du Japon',
    bn: 'জাপান মান সময়',
    pt: 'Horário Padrão do Japão',
    ru: 'Японское стандартное время',
    ja: '日本標準時'
  },
  kst: {
    es: 'Hora Estándar de Corea',
    en: 'Korea Standard Time',
    zh: '韩国标准时间',
    hi: 'कोरिया मानक समय',
    ar: 'توقيت كوريا القياسي',
    fr: 'Heure normale de Corée',
    bn: 'কোরিয়া মান সময়',
    pt: 'Horário Padrão da Coreia',
    ru: 'Корейское стандартное время',
    ja: '韓国標準時'
  },
  aest: {
    es: 'Hora del Este de Australia',
    en: 'Australian Eastern Time',
    zh: '澳大利亚东部时间',
    hi: 'ऑस्ट्रेलियाई पूर्वी समय',
    ar: 'توقيت شرق أستراليا',
    fr: "Heure de l'Est australien",
    bn: 'অস্ট্রেলীয় পূর্বাঞ্চলীয় সময়',
    pt: 'Horário do Leste Australiano',
    ru: 'Австралийское восточное время',
    ja: 'オーストラリア東部時間'
  },
  nzst: {
    es: 'Hora de Nueva Zelanda',
    en: 'New Zealand Time',
    zh: '新西兰时间',
    hi: 'न्यूज़ीलैंड समय',
    ar: 'توقيت نيوزيلندا',
    fr: 'Heure de Nouvelle-Zélande',
    bn: 'নিউজিল্যান্ড সময়',
    pt: 'Horário da Nova Zelândia',
    ru: 'Новозеландское время',
    ja: 'ニュージーランド時間'
  }
};

const TIMEZONE_SAMPLE_CITY_TRANSLATIONS: Record<string, Localized10> = {
  utc: {
    es: 'Referencia universal',
    en: 'Universal Reference',
    zh: '全球通用基准',
    hi: 'सार्वत्रिक संदर्भ',
    ar: 'مرجع عالمي موحد',
    fr: 'Référence universelle',
    bn: 'সর্বজনীন মানদণ্ড',
    pt: 'Referência universal',
    ru: 'Универсальный эталон',
    ja: '世界基準時刻'
  },
  gmt: {
    es: 'Londres (Invierno)',
    en: 'London (Winter)',
    zh: '伦敦（冬季）',
    hi: 'लंदन (सर्दी)',
    ar: 'لندن (شتاءً)',
    fr: 'Londres (Hiver)',
    bn: 'লন্ডন (শীতকাল)',
    pt: 'Londres (Inverno)',
    ru: 'Лондон (зима)',
    ja: 'ロンドン（冬期）'
  },
  est: {
    es: 'Nueva York / Miami / Toronto',
    en: 'New York / Miami / Toronto',
    zh: '纽约 / 迈阿密 / 多伦多',
    hi: 'न्यूयॉर्क / मियामी / टोरंटो',
    ar: 'نيويورك / ميامي / تورونتو',
    fr: 'New York / Miami / Toronto',
    bn: 'নিউ ইয়র্ক / মিয়ামি / টরন্টো',
    pt: 'Nova York / Miami / Toronto',
    ru: 'Нью-Йорк / Майами / Торонто',
    ja: 'ニューヨーク / マイアミ / トロント'
  },
  edt: {
    es: 'Nueva York (Verano)',
    en: 'New York (Summer)',
    zh: '纽约（夏季）',
    hi: 'न्यूयॉर्क (गर्मी)',
    ar: 'نيويورك (صيفاً)',
    fr: 'New York (Été)',
    bn: 'নিউ ইয়র্ক (গ্রীষ্মকাল)',
    pt: 'Nova York (Verão)',
    ru: 'Нью-Йорк (лето)',
    ja: 'ニューヨーク（夏期）'
  },
  cst: {
    es: 'Chicago / Dallas / Ciudad de México',
    en: 'Chicago / Dallas / Mexico City',
    zh: '芝加哥 / 达拉斯 / 墨西哥城',
    hi: 'शिकागो / डलास / मेक्सिको सिटी',
    ar: 'شيكاغو / دالاس / مدينة مكسيكو',
    fr: 'Chicago / Dallas / Mexico',
    bn: 'শিকাগো / ডালাস / মেক্সিকো সিটি',
    pt: 'Chicago / Dallas / Cidade do México',
    ru: 'Чикаго / Даллас / Мехико',
    ja: 'シカゴ / ダラス / メキシコシティ'
  },
  mst: {
    es: 'Denver / Phoenix',
    en: 'Denver / Phoenix',
    zh: '丹佛 / 菲尼克斯',
    hi: 'डेनवर / फीनिक्स',
    ar: 'دنفر / فينيكس',
    fr: 'Denver / Phoenix',
    bn: 'ডেনভার / ফিনিক্স',
    pt: 'Denver / Phoenix',
    ru: 'Денвер / Финикс',
    ja: 'デンバー / フェニックス'
  },
  pst: {
    es: 'Los Ángeles / San Francisco / Vancouver',
    en: 'Los Angeles / San Francisco / Vancouver',
    zh: '洛杉矶 / 旧金山 / 温哥华',
    hi: 'लॉस एंजिल्स / सैन फ्रांसिस्को / वैंकूवर',
    ar: 'لوس أنجلوس / سان فرانسيسكو / فانكوفر',
    fr: 'Los Angeles / San Francisco / Vancouver',
    bn: 'লস অ্যাঞ্জেলেস / সান ফ্রান্সিসকো / ভ্যাঙ্কুভার',
    pt: 'Los Angeles / São Francisco / Vancouver',
    ru: 'Лос-Анджелес / Сан-Франциско / Ванкувер',
    ja: 'ロサンゼルス / サンフランシスコ / バンクーバー'
  },
  pdt: {
    es: 'Los Ángeles (Verano)',
    en: 'Los Angeles (Summer)',
    zh: '洛杉矶（夏季）',
    hi: 'लॉस एंजिल्स (गर्मी)',
    ar: 'لوس أنجلوس (صيفاً)',
    fr: 'Los Angeles (Été)',
    bn: 'লস অ্যাঞ্জেলেস (গ্রীষ্মকাল)',
    pt: 'Los Angeles (Verão)',
    ru: 'Лос-Анджелес (лето)',
    ja: 'ロサンゼルス（夏期）'
  },
  ast: {
    es: 'Santo Domingo / San Juan',
    en: 'Santo Domingo / San Juan',
    zh: '圣多明各 / 圣胡安',
    hi: 'सैंटो डोमिंगो / सैन जुआन',
    ar: 'سانتو دومينغو / سان خوان',
    fr: 'Saint-Domingue / San Juan',
    bn: 'সান্তো ডোমিঙ্গো / সান জুয়ান',
    pt: 'Santo Domingo / San Juan',
    ru: 'Санто-Доминго / Сан-Хуан',
    ja: 'サントドミンゴ / サンフアン'
  },
  art: {
    es: 'Buenos Aires',
    en: 'Buenos Aires',
    zh: '布宜诺斯艾利斯',
    hi: 'ब्यूनस आयर्स',
    ar: 'بوينس آيرس',
    fr: 'Buenos Aires',
    bn: 'বুয়েনস আইরেস',
    pt: 'Buenos Aires',
    ru: 'Буэнос-Айрес',
    ja: 'ブエノスアイレス'
  },
  brt: {
    es: 'São Paulo / Río de Janeiro',
    en: 'São Paulo / Rio de Janeiro',
    zh: '圣保罗 / 里约热内卢',
    hi: 'साओ पाउलो / रियो डि जेनेरियो',
    ar: 'ساو باولو / ريو دي جانيرو',
    fr: 'São Paulo / Rio de Janeiro',
    bn: 'সাঁও পাওলো / রিও ডি জেনেইরো',
    pt: 'São Paulo / Rio de Janeiro',
    ru: 'Сан-Паулу / Рио-де-Жанейро',
    ja: 'サンパウロ / リオデジャネイロ'
  },
  cot: {
    es: 'Bogotá / Lima',
    en: 'Bogota / Lima',
    zh: '波哥大 / 利马',
    hi: 'बोगोटा / लीमा',
    ar: 'بوغوتا / ليما',
    fr: 'Bogota / Lima',
    bn: 'বোগোটা / লিমা',
    pt: 'Bogotá / Lima',
    ru: 'Богота / Лима',
    ja: 'ボゴタ / リマ'
  },
  clt: {
    es: 'Santiago',
    en: 'Santiago',
    zh: '圣地亚哥',
    hi: 'सैंटियागो',
    ar: 'سانتياغو',
    fr: 'Santiago',
    bn: 'সান্তিয়াগো',
    pt: 'Santiago',
    ru: 'Сантьяго',
    ja: 'サンティアゴ'
  },
  cet: {
    es: 'Madrid / París / Berlín / Roma',
    en: 'Madrid / Paris / Berlin / Rome',
    zh: '马德里 / 巴黎 / 柏林 / 罗马',
    hi: 'मैड्रिड / पेरिस / बर्लिन / रोम',
    ar: 'مدريد / باريس / برلين / روما',
    fr: 'Madrid / Paris / Berlin / Rome',
    bn: 'মাদ্রিদ / প্যারিস / বার্লিন / রোম',
    pt: 'Madri / Paris / Berlim / Roma',
    ru: 'Мадрид / Париж / Берлин / Рим',
    ja: 'マドリード / パリ / ベルリン / ローマ'
  },
  cest: {
    es: 'Madrid / París (Verano)',
    en: 'Madrid / Paris (Summer)',
    zh: '马德里 / 巴黎（夏季）',
    hi: 'मैड्रिड / पेरिस (गर्मी)',
    ar: 'مدريد / باريس (صيفاً)',
    fr: 'Madrid / Paris (Été)',
    bn: 'মাদ্রিদ / প্যারিস (গ্রীষ্মকাল)',
    pt: 'Madri / Paris (Verão)',
    ru: 'Мадрид / Париж (лето)',
    ja: 'マドリード / パリ（夏期）'
  },
  bst: {
    es: 'Londres (Verano)',
    en: 'London (Summer)',
    zh: '伦敦（夏季）',
    hi: 'लंदन (गर्मी)',
    ar: 'لندن (صيفاً)',
    fr: 'Londres (Été)',
    bn: 'লন্ডন (গ্রীষ্মকাল)',
    pt: 'Londres (Verão)',
    ru: 'Лондон (лето)',
    ja: 'ロンドン（夏期）'
  },
  wet: {
    es: 'Lisboa / Islas Canarias',
    en: 'Lisbon / Canary Islands',
    zh: '里斯本 / 加那利群岛',
    hi: 'लिस्बन / कैनरी द्वीपसमूह',
    ar: 'لشبونة / جزر الكناري',
    fr: 'Lisbonne / Îles Canaries',
    bn: 'লিসবন / ক্যানারি দ্বীপপুঞ্জ',
    pt: 'Lisboa / Ilhas Canárias',
    ru: 'Лиссабон / Канарские острова',
    ja: 'リスボン / カナリア諸島'
  },
  eet: {
    es: 'Atenas / Helsinki / Bucarest',
    en: 'Athens / Helsinki / Bucharest',
    zh: '雅典 / 赫尔辛基 / 布加勒斯特',
    hi: 'एथेंस / हेलसिंकी / बुखारेस्ट',
    ar: 'أثينا / هلسنكي / بوخارست',
    fr: 'Athènes / Helsinki / Bucarest',
    bn: 'এথেন্স / হেলসিঙ্কি / বুখারেস্ট',
    pt: 'Atenas / Helsinque / Bucareste',
    ru: 'Афины / Хельсинки / Бухарест',
    ja: 'アテネ / ヘルシンキ / ブカレスト'
  },
  gst: {
    es: 'Dubái / Abu Dabi',
    en: 'Dubai / Abu Dhabi',
    zh: '迪拜 / 阿布扎比',
    hi: 'दुबई / अबू धाबी',
    ar: 'دبي / أبوظبي',
    fr: 'Dubaï / Abou Dabi',
    bn: 'দুবাই / আবুধাবি',
    pt: 'Dubai / Abu Dhabi',
    ru: 'Дубай / Абу-Даби',
    ja: 'ドバイ / アブダビ'
  },
  ist: {
    es: 'Nueva Delhi / Bombay / Bangalore',
    en: 'New Delhi / Mumbai / Bengaluru',
    zh: '新德里 / 孟买 / 班加罗尔',
    hi: 'नई दिल्ली / मुंबई / बेंगलुरु',
    ar: 'نيودلهي / مومباي / بنغالورو',
    fr: 'New Delhi / Mumbai / Bangalore',
    bn: 'নয়াদিল্লি / মুম্বাই / বেঙ্গালুরু',
    pt: 'Nova Déli / Mumbai / Bangalore',
    ru: 'Нью-Дели / Мумбаи / Бангалор',
    ja: 'ニューデリー / ムンバイ / ベンガルール'
  },
  sgt: {
    es: 'Singapur / Hong Kong',
    en: 'Singapore / Hong Kong',
    zh: '新加坡 / 香港',
    hi: 'सिंगापुर / हांगकांग',
    ar: 'سنغافورة / هونغ كونغ',
    fr: 'Singapour / Hong Kong',
    bn: 'সিঙ্গাপুর / হংকং',
    pt: 'Singapura / Hong Kong',
    ru: 'Сингапур / Гонконг',
    ja: 'シンガポール / 香港'
  },
  'cst-cn': {
    es: 'Pekín / Shanghái',
    en: 'Beijing / Shanghai',
    zh: '北京 / 上海',
    hi: 'बीजिंग / शंघाई',
    ar: 'بكين / شنغهاي',
    fr: 'Pékin / Shanghai',
    bn: 'বেইজিং / সাংহাই',
    pt: 'Pequim / Xangai',
    ru: 'Пекин / Шанхай',
    ja: '北京 / 上海'
  },
  jst: {
    es: 'Tokio / Osaka',
    en: 'Tokyo / Osaka',
    zh: '东京 / 大阪',
    hi: 'टोक्यो / ओसाका',
    ar: 'طوكيو / أوساكا',
    fr: 'Tokyo / Osaka',
    bn: 'টোকিও / ওসাকা',
    pt: 'Tóquio / Osaka',
    ru: 'Токио / Осака',
    ja: '東京 / 大阪'
  },
  kst: {
    es: 'Seúl',
    en: 'Seoul',
    zh: '首尔',
    hi: 'सियोल',
    ar: 'سيول',
    fr: 'Séoul',
    bn: 'সিওল',
    pt: 'Seul',
    ru: 'Сеул',
    ja: 'ソウル'
  },
  aest: {
    es: 'Sídney / Melbourne',
    en: 'Sydney / Melbourne',
    zh: '悉尼 / 墨尔本',
    hi: 'सिडनी / मेलबर्न',
    ar: 'سيدني / ملبورن',
    fr: 'Sydney / Melbourne',
    bn: 'সিডনি / মেলবোর্ন',
    pt: 'Sydney / Melbourne',
    ru: 'Сидней / Мельбурн',
    ja: 'シドニー / メルボルン'
  },
  nzst: {
    es: 'Auckland / Wellington',
    en: 'Auckland / Wellington',
    zh: '奥克兰 / 惠灵顿',
    hi: 'ऑकलैंड / वेलिंगटन',
    ar: 'أوكلاند / ويلينغتون',
    fr: 'Auckland / Wellington',
    bn: 'অকল্যান্ড / ওয়েলিংটন',
    pt: 'Auckland / Wellington',
    ru: 'Окленд / Веллингтон',
    ja: 'オークランド / ウェリントン'
  }
};

const TIMEZONE_DISAMBIGUATION_TRANSLATIONS: Record<string, Localized10> = {
  est: {
    es: 'Usa el horario vivo de Nueva York (cambia a EDT UTC-4 en verano).',
    en: 'Uses live New York offset (switches to EDT UTC-4 in summer).',
    zh: '采用纽约实时偏移（夏季自动切换为 EDT UTC-4）。',
    hi: 'न्यूयॉर्क के लाइव समय अंतर का उपयोग करता है (गर्मियों में EDT UTC-4 पर बदलता है)।',
    ar: 'يستخدم التوقيت الفعلي لنيويورك (يتحول إلى EDT UTC-4 صيفاً).',
    fr: 'Utilise le décalage réel de New York (passe à EDT UTC-4 en été).',
    bn: 'নিউ ইয়র্কের লাইভ অফসেট ব্যবহার করে (গ্রীষ্মে EDT UTC-4 এ পরিবর্তিত হয়)।',
    pt: 'Usa o fuso ao vivo de Nova York (muda para EDT UTC-4 no verão).',
    ru: 'Использует текущее смещение Нью-Йорка (летом переходит на EDT UTC-4).',
    ja: 'ニューヨークの現在時刻を基準にします（夏期は EDT UTC-4 に切り替わります）。'
  },
  cst: {
    es: 'CST también puede referirse a China Standard Time (UTC+8) o Cuba (UTC-5).',
    en: 'CST can also mean China Standard Time (UTC+8) or Cuba Standard Time (UTC-5).',
    zh: 'CST 也可能指中国标准时间 (UTC+8) 或古巴标准时间 (UTC-5)。',
    hi: 'CST का अर्थ चीन मानक समय (UTC+8) या क्यूबा मानक समय (UTC-5) भी हो सकता है।',
    ar: 'قد يشير اختصار CST أيضاً إلى توقيت الصين القياسي (UTC+8) أو كوبا (UTC-5).',
    fr: 'CST peut aussi désigner China Standard Time (UTC+8) ou Cuba (UTC-5).',
    bn: 'CST বলতে চীন মান সময় (UTC+8) বা কিউবা মান সময় (UTC-5)-কেও বোঝাতে পারে।',
    pt: 'CST também pode significar Horário da China (UTC+8) ou de Cuba (UTC-5).',
    ru: 'CST также может обозначать китайское время (UTC+8) или время Кубы (UTC-5).',
    ja: 'CST は中国標準時 (UTC+8) やキューバ標準時 (UTC-5) を指す場合もあります。'
  },
  pst: {
    es: 'Usa el horario vivo de Los Ángeles (cambia a PDT UTC-7 en verano).',
    en: 'Uses live Los Angeles offset (switches to PDT UTC-7 in summer).',
    zh: '采用洛杉矶实时偏移（夏季自动切换为 PDT UTC-7）。',
    hi: 'लॉस एंजिल्स के लाइव समय अंतर का उपयोग करता है (गर्मियों में PDT UTC-7 पर बदलता है)।',
    ar: 'يستخدم التوقيت الفعلي للوس أنجلوس (يتحول إلى PDT UTC-7 صيفاً).',
    fr: 'Utilise le décalage réel de Los Angeles (passe à PDT UTC-7 en été).',
    bn: 'লস অ্যাঞ্জেলেসের লাইভ অফসেট ব্যবহার করে (গ্রীষ্মে PDT UTC-7 এ পরিবর্তিত হয়)।',
    pt: 'Usa o fuso ao vivo de Los Angeles (muda para PDT UTC-7 no verão).',
    ru: 'Использует текущее смещение Лос-Анджелеса (летом переходит на PDT UTC-7).',
    ja: 'ロサンゼルスの現在時刻を基準にします（夏期は PDT UTC-7 に切り替わります）。'
  },
  ast: {
    es: 'AST también puede referirse a Arabia Standard Time (UTC+3). Aquí es Atlántico UTC-4.',
    en: 'AST can also mean Arabia Standard Time (UTC+3). Here it is Atlantic UTC-4.',
    zh: 'AST 也可能指阿拉伯标准时间 (UTC+3)。此处为大西洋时间 UTC-4。',
    hi: 'AST का अर्थ अरब मानक समय (UTC+3) भी हो सकता है। यहाँ यह अटलांटिक UTC-4 है।',
    ar: 'قد يشير AST أيضاً إلى التوقيت العربي القياسي (UTC+3). المقصود هنا التوقيت الأطلسي UTC-4.',
    fr: 'AST peut aussi désigner Arabia Standard Time (UTC+3). Ici il s’agit de l’Atlantique UTC-4.',
    bn: 'AST বলতে আরব মান সময় (UTC+3)-কেও বোঝাতে পারে। এখানে এটি আটলান্টিক UTC-4।',
    pt: 'AST também pode significar Horário da Arábia (UTC+3). Aqui corresponde ao Atlântico UTC-4.',
    ru: 'AST также может означать Аравийское время (UTC+3). Здесь это Атлантическое UTC-4.',
    ja: 'AST はアラビア標準時 (UTC+3) を指すこともあります。ここでは大西洋標準時 UTC-4 です。'
  },
  cet: {
    es: 'Usa el horario vivo de Madrid/París (cambia a CEST UTC+2 en verano).',
    en: 'Uses live Madrid/Paris offset (switches to CEST UTC+2 in summer).',
    zh: '采用马德里/巴黎实时偏移（夏季自动切换为 CEST UTC+2）。',
    hi: 'मैड्रिड/पेरिस के लाइव समय अंतर का उपयोग करता है (गर्मियों में CEST UTC+2 पर बदलता है)।',
    ar: 'يستخدم التوقيت الفعلي لمدريد/باريس (يتحول إلى CEST UTC+2 صيفاً).',
    fr: 'Utilise le décalage réel de Madrid/Paris (passe à CEST UTC+2 en été).',
    bn: 'মাদ্রিদ/প্যারিসের লাইভ অফসেট ব্যবহার করে (গ্রীষ্মে CEST UTC+2 এ পরিবর্তিত হয়)।',
    pt: 'Usa o fuso ao vivo de Madri/Paris (muda para CEST UTC+2 no verão).',
    ru: 'Использует текущее смещение Мадрида/Парижа (летом переходит на CEST UTC+2).',
    ja: 'マドリード／パリの現在時刻を基準にします（夏期は CEST UTC+2 に切り替わります）。'
  },
  bst: {
    es: 'BST también puede ser Bangladesh (UTC+6). Aquí corresponde a Reino Unido UTC+1.',
    en: 'BST can also mean Bangladesh Standard Time (UTC+6). Here it is British Summer Time UTC+1.',
    zh: 'BST 也可能指孟加拉国标准时间 (UTC+6)。此处为英国夏令时 UTC+1。',
    hi: 'BST का अर्थ बांग्लादेश मानक समय (UTC+6) भी हो सकता है। यहाँ यह ब्रिटिश ग्रीष्मकालीन समय UTC+1 है।',
    ar: 'قد يشير BST أيضاً إلى توقيت بنغلاديش (UTC+6). المقصود هنا التوقيت الصيفي البريطاني UTC+1.',
    fr: 'BST peut aussi désigner le Bangladesh (UTC+6). Ici il correspond au Royaume-Uni UTC+1.',
    bn: 'BST বলতে বাংলাদেশ মান সময় (UTC+6)-কেও বোঝাতে পারে। এখানে এটি ব্রিটিশ গ্রীষ্মকালীন সময় UTC+1।',
    pt: 'BST também pode significar Horário de Bangladesh (UTC+6). Aqui é o Horário de Verão Britânico UTC+1.',
    ru: 'BST также может означать время Бангладеш (UTC+6). Здесь это Британское летнее время UTC+1.',
    ja: 'BST はバングラデシュ標準時 (UTC+6) を指すこともあります。ここでは英国夏時間 UTC+1 です。'
  },
  ist: {
    es: 'IST también puede ser Irlanda (UTC+1) o Israel (UTC+2). Aquí corresponde a India UTC+5:30.',
    en: 'IST can also mean Irish Standard Time (UTC+1) or Israel Standard Time (UTC+2). Here it is India UTC+5:30.',
    zh: 'IST 也可能指爱尔兰 (UTC+1) 或以色列标准时间 (UTC+2)。此处为印度时间 UTC+5:30。',
    hi: 'IST का अर्थ आयरिश (UTC+1) या इज़राइल मानक समय (UTC+2) भी हो सकता है। यहाँ यह भारत UTC+5:30 है।',
    ar: 'قد يشير IST أيضاً إلى توقيت أيرلندا (UTC+1) أو توقيت القدس (UTC+2). المقصود هنا توقيت الهند UTC+5:30.',
    fr: "IST peut aussi désigner l'Irlande (UTC+1) ou Israël (UTC+2). Ici c'est l'Inde UTC+5:30.",
    bn: 'IST বলতে আইরিশ (UTC+1) বা ইসরায়েল (UTC+2)-কেও বোঝাতে পারে। এখানে এটি ভারত UTC+5:30।',
    pt: 'IST também pode significar Irlanda (UTC+1) ou Israel (UTC+2). Aqui corresponde à Índia UTC+5:30.',
    ru: 'IST также может обозначать время Ирландии (UTC+1) или Израиля (UTC+2). Здесь это Индия UTC+5:30.',
    ja: 'IST はアイルランド (UTC+1) やイスラエル標準時 (UTC+2) を指すこともあります。ここではインド標準時 UTC+5:30 です。'
  }
};

export function getLocalizedTimezoneName(tz: TimezoneAbbrev, lang: LanguageCode | string): string {
  const norm = (lang || 'en').split('-')[0] as LanguageCode;
  const entry = TIMEZONE_NAME_TRANSLATIONS[tz.id];
  if (entry && entry[norm]) return entry[norm];
  return norm === 'es' ? tz.nameEs : tz.nameEn;
}

export function getLocalizedTimezoneDisambiguation(tz: TimezoneAbbrev, lang: LanguageCode | string): string | undefined {
  const norm = (lang || 'en').split('-')[0] as LanguageCode;
  const entry = TIMEZONE_DISAMBIGUATION_TRANSLATIONS[tz.id];
  if (entry && entry[norm]) return entry[norm];
  return norm === 'es' ? tz.disambiguationEs : tz.disambiguationEn;
}

export function getLocalizedTimezoneSampleCity(tz: TimezoneAbbrev, lang: LanguageCode | string): string {
  const norm = (lang || 'en').split('-')[0] as LanguageCode;
  const entry = TIMEZONE_SAMPLE_CITY_TRANSLATIONS[tz.id];
  if (entry && entry[norm]) return entry[norm];
  return tz.sampleCity;
}
