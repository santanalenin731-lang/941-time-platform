import type { LanguageCode } from '../lib/i18n';

/**
 * Centralized institutional, contact, and AdSense configuration for Time 941.
 * Update `domain`, `contactEmail`, and `web3formsAccessKey` once the final
 * domain and email inbox are provisioned.
 */
export const SITE_LEGAL_CONFIG = {
  brandName: 'Time 941',
  domain: 'https://time941.com',
  contactEmail: 'contacto@time941.com',
  /**
   * Web3Forms access key linked to `contactEmail`.
   * Get one for free at https://web3forms.com/ using your final email.
   * When empty, the contact form falls back to opening the user's mail client (`mailto:`).
   */
  web3formsAccessKey: '07cf2813-1e33-453b-a0de-966277545e92',
  editorialLead: {
    es: 'Equipo Editorial y de Ingeniería de Time 941',
    en: 'Time 941 Editorial & Engineering Team',
    zh: 'Time 941 编辑与工程团队',
    hi: 'Time 941 संपादकीय एवं इंजीनियरिंग टीम',
    ar: 'فريق التحرير والهندسة في Time 941',
    fr: 'Équipe éditoriale et technique de Time 941',
    bn: 'Time 941 সম্পাদকীয় ও প্রকৌশল দল',
    pt: 'Equipe Editorial e de Engenharia da Time 941',
    ru: 'Редакция и инженерная команда Time 941',
    ja: 'Time 941 編集・エンジニアリングチーム'
  } satisfies Record<LanguageCode, string>,
  location: {
    es: 'Santo Domingo, República Dominicana',
    en: 'Santo Domingo, Dominican Republic',
    zh: '多米尼加共和国，圣多明各',
    hi: 'सैंटो डोमिंगो, डोमिनिकन गणराज्य',
    ar: 'سانتو دومينغو، جمهورية الدومينيكان',
    fr: 'Saint-Domingue, République dominicaine',
    bn: 'সান্তো ডোমিঙ্গো, ডোমিনিকান প্রজাতন্ত্র',
    pt: 'Santo Domingo, República Dominicana',
    ru: 'Санто-Доминго, Доминиканская Республика',
    ja: 'サントドミンゴ、ドミニカ共和国'
  } satisfies Record<LanguageCode, string>,
  responseHours: {
    es: 'Lunes a Viernes, 9:00 a. m. – 6:00 p. m. (AST) · Respuesta en 24–48 h',
    en: 'Monday to Friday, 9:00 a.m. – 6:00 p.m. (AST) · 24–48h response',
    zh: '周一至周五，上午 9:00 – 下午 6:00 (AST) · 24–48 小时内回复',
    hi: 'सोमवार से शुक्रवार, सुबह 9:00 – शाम 6:00 (AST) · 24–48 घंटे में उत्तर',
    ar: 'الإثنين إلى الجمعة، 9:00 صباحاً – 6:00 مساءً (AST) · الرد خلال 24–48 ساعة',
    fr: 'Du lundi au vendredi, 9 h 00 – 18 h 00 (AST) · Réponse sous 24 à 48 h',
    bn: 'সোমবার থেকে শুক্রবার, সকাল ৯:০০ – সন্ধ্যা ৬:০০ (AST) · ২৪–৪৮ ঘণ্টার মধ্যে উত্তর',
    pt: 'Segunda a sexta, 9h00 – 18h00 (AST) · Resposta em 24–48 h',
    ru: 'Понедельник – пятница, 9:00 – 18:00 (AST) · Ответ в течение 24–48 ч',
    ja: '月曜～金曜 9:00 – 18:00 (AST) · 24～48時間以内に返信'
  } satisfies Record<LanguageCode, string>,
  responseTimeShort: {
    es: '24 a 48 horas laborables',
    en: '24 to 48 business hours',
    zh: '24 至 48 个工作小时',
    hi: '24 से 48 कार्य घंटे',
    ar: '24 إلى 48 ساعة عمل',
    fr: '24 à 48 heures ouvrées',
    bn: '২৪ থেকে ৪৮ কর্মঘণ্টা',
    pt: '24 a 48 horas úteis',
    ru: '24–48 рабочих часов',
    ja: '24～48営業時間'
  } satisfies Record<LanguageCode, string>,
  lastUpdated: {
    es: '12 de diciembre de 2026',
    en: 'December 12, 2026',
    zh: '2026年12月12日',
    hi: '12 दिसंबर 2026',
    ar: '12 ديسمبر 2026',
    fr: '12 décembre 2026',
    bn: '১২ ডিসেম্বর ২০২৬',
    pt: '12 de dezembro de 2026',
    ru: '12 декабря 2026 г.',
    ja: '2026年12月12日'
  } satisfies Record<LanguageCode, string>,
  locationEs: 'Santo Domingo, República Dominicana',
  locationEn: 'Santo Domingo, Dominican Republic',
  responseHoursEs: 'Lunes a Viernes, 9:00 a. m. – 6:00 p. m. (AST) · Respuesta en 24–48 h',
  responseHoursEn: 'Monday to Friday, 9:00 a.m. – 6:00 p.m. (AST) · 24–48h response',
  lastUpdatedEs: '12 de diciembre de 2026',
  lastUpdatedEn: 'December 12, 2026',
} as const;
