/**
 * Pure client-side Date, Public Holidays, ICS export, and Lunar/Solar Astronomy engine.
 * Zero external APIs, < 6 KB gzipped.
 */

import type { LanguageCode } from './i18n';

export interface HolidayItem {
  date: string; // YYYY-MM-DD
  nameEn: string;
  nameEs: string;
  isLongWeekend?: boolean;
}

export interface HolidayCountry {
  code: string;
  nameEn: string;
  nameEs: string;
  weekendDays: number[]; // 0 = Sun, 6 = Sat
}

export const HOLIDAY_COUNTRIES: HolidayCountry[] = [
  { code: 'DO', nameEn: 'Dominican Republic', nameEs: 'República Dominicana', weekendDays: [0, 6] },
  { code: 'US', nameEn: 'United States', nameEs: 'Estados Unidos', weekendDays: [0, 6] },
  { code: 'ES', nameEn: 'Spain', nameEs: 'España', weekendDays: [0, 6] },
  { code: 'MX', nameEn: 'Mexico', nameEs: 'México', weekendDays: [0, 6] },
  { code: 'CO', nameEn: 'Colombia', nameEs: 'Colombia', weekendDays: [0, 6] },
  { code: 'AR', nameEn: 'Argentina', nameEs: 'Argentina', weekendDays: [0, 6] },
  { code: 'GB', nameEn: 'United Kingdom', nameEs: 'Reino Unido', weekendDays: [0, 6] },
  { code: 'CA', nameEn: 'Canada', nameEs: 'Canadá', weekendDays: [0, 6] }
];

type Localized10 = Record<LanguageCode, string>;

const HOLIDAY_COUNTRY_TRANSLATIONS: Record<string, Localized10> = {
  DO: {
    es: 'República Dominicana',
    en: 'Dominican Republic',
    zh: '多米尼加共和国',
    hi: 'डोमिनिकन गणराज्य',
    ar: 'جمهورية الدومينيكان',
    fr: 'République dominicaine',
    bn: 'ডোমিনিকান প্রজাতন্ত্র',
    pt: 'República Dominicana',
    ru: 'Доминиканская Республика',
    ja: 'ドミニカ共和国'
  },
  US: {
    es: 'Estados Unidos',
    en: 'United States',
    zh: '美国',
    hi: 'संयुक्त राज्य अमेरिका',
    ar: 'الولايات المتحدة',
    fr: 'États-Unis',
    bn: 'যুক্তরাষ্ট্র',
    pt: 'Estados Unidos',
    ru: 'США',
    ja: 'アメリカ合衆国'
  },
  ES: {
    es: 'España',
    en: 'Spain',
    zh: '西班牙',
    hi: 'स्पेन',
    ar: 'إسبانيا',
    fr: 'Espagne',
    bn: 'স্পেন',
    pt: 'Espanha',
    ru: 'Испания',
    ja: 'スペイン'
  },
  MX: {
    es: 'México',
    en: 'Mexico',
    zh: '墨西哥',
    hi: 'मेक्सिको',
    ar: 'المكسيك',
    fr: 'Mexique',
    bn: 'মেক্সিকো',
    pt: 'México',
    ru: 'Мексика',
    ja: 'メキシコ'
  },
  CO: {
    es: 'Colombia',
    en: 'Colombia',
    zh: '哥伦比亚',
    hi: 'कोलंबिया',
    ar: 'كولومبيا',
    fr: 'Colombie',
    bn: 'কলম্বিয়া',
    pt: 'Colômbia',
    ru: 'Колумбия',
    ja: 'コロンビア'
  },
  AR: {
    es: 'Argentina',
    en: 'Argentina',
    zh: '阿根廷',
    hi: 'अर्जेंटीना',
    ar: 'الأرجنتين',
    fr: 'Argentine',
    bn: 'আর্জেন্টিনা',
    pt: 'Argentina',
    ru: 'Аргентина',
    ja: 'アルゼンチン'
  },
  GB: {
    es: 'Reino Unido',
    en: 'United Kingdom',
    zh: '英国',
    hi: 'यूनाइटेड किंगडम',
    ar: 'المملكة المتحدة',
    fr: 'Royaume-Uni',
    bn: 'যুক্তরাজ্য',
    pt: 'Reino Unido',
    ru: 'Великобритания',
    ja: 'イギリス'
  },
  CA: {
    es: 'Canadá',
    en: 'Canada',
    zh: '加拿大',
    hi: 'कनाडा',
    ar: 'كندا',
    fr: 'Canada',
    bn: 'কানাডা',
    pt: 'Canadá',
    ru: 'Канада',
    ja: 'カナダ'
  }
};

const HOLIDAY_NAME_TRANSLATIONS: Record<string, Localized10> = {
  "New Year's Day": {
    es: 'Año Nuevo', en: "New Year's Day", zh: '元旦', hi: 'नव वर्ष दिवस', ar: 'رأس السنة الميلادية',
    fr: "Jour de l'An", bn: 'নববর্ষ', pt: 'Ano Novo', ru: 'Новый год', ja: '元日'
  },
  'Epiphany (Three Kings Day)': {
    es: 'Día de los Santos Reyes', en: 'Epiphany (Three Kings Day)', zh: '主显节（三王节）', hi: 'एपिफ़नी (थ्री किंग्स डे)', ar: 'عيد الغطاس',
    fr: 'Épiphanie (Jour des Rois)', bn: 'এপিফ্যানি (তিন রাজার দিন)', pt: 'Dia de Reis', ru: 'Богоявление', ja: '公現祭（三王の日）'
  },
  'Our Lady of Altagracia': {
    es: 'Día de la Altagracia', en: 'Our Lady of Altagracia', zh: '阿尔塔格拉西亚圣母日', hi: 'अवर लेडी ऑफ़ अल्टाग्रासिया दिवस', ar: 'يوم سيدة ألتاغراسيا',
    fr: 'Notre-Dame de la Altagracia', bn: 'আওয়ার লেডি অব আল্টাগ্রাসিয়া দিবস', pt: 'Nossa Senhora de Altagracia', ru: 'День Богоматери Альтаграсии', ja: 'アルタグラシアの聖母の日'
  },
  "Duarte's Day": {
    es: 'Día de Duarte', en: "Duarte's Day", zh: '杜阿尔特纪念日', hi: 'डुआर्टे दिवस', ar: 'يوم دوارتي',
    fr: 'Jour de Duarte', bn: 'দুয়ার্তে দিবস', pt: 'Dia de Duarte', ru: 'День Дуарте', ja: 'ドゥアルテの日'
  },
  'Independence Day': {
    es: 'Día de la Independencia', en: 'Independence Day', zh: '独立日', hi: 'स्वतंत्रता दिवस', ar: 'عيد الاستقلال',
    fr: "Jour de l'Indépendance", bn: 'স্বাধীনতা দিবস', pt: 'Dia da Independência', ru: 'День независимости', ja: '独立記念日'
  },
  'Good Friday': {
    es: 'Viernes Santo', en: 'Good Friday', zh: '耶稣受难日', hi: 'गुड फ्राइडे', ar: 'الجمعة العظيمة',
    fr: 'Vendredi saint', bn: 'গুড ফ্রাইডে', pt: 'Sexta-feira Santa', ru: 'Страстная пятница', ja: '聖金曜日'
  },
  'Labor Day': {
    es: 'Día del Trabajo', en: 'Labor Day', zh: '劳动节', hi: 'मज़दूर दिवस', ar: 'عيد العمال',
    fr: 'Fête du Travail', bn: 'শ্রমিক দিবস', pt: 'Dia do Trabalho', ru: 'День труда', ja: '労働者の日'
  },
  'Corpus Christi': {
    es: 'Corpus Christi', en: 'Corpus Christi', zh: '基督圣体节', hi: 'कॉर्पस क्रिस्टी', ar: 'عيد القربان',
    fr: 'Fête-Dieu', bn: 'কর্পাস ক্রিস্টি', pt: 'Corpus Christi', ru: 'Праздник Тела и Крови Христовых', ja: '聖体祭'
  },
  'Restoration Day': {
    es: 'Día de la Restauración', en: 'Restoration Day', zh: '复国纪念日', hi: 'पुनर्स्थापना दिवस', ar: 'يوم الاستعادة',
    fr: 'Jour de la Restauration', bn: 'পুনরুদ্ধার দিবস', pt: 'Dia da Restauração', ru: 'День реставрации', ja: '独立回復記念日'
  },
  'Our Lady of Las Mercedes': {
    es: 'Día de las Mercedes', en: 'Our Lady of Las Mercedes', zh: '梅塞德斯圣母节', hi: 'अवर लेडी ऑफ़ लास मर्सिडीज़ दिवस', ar: 'يوم سيدة الرحمة',
    fr: 'Notre-Dame de la Merci', bn: 'আওয়ার লেডি অব লাস মার্সেদেস দিবস', pt: 'Nossa Senhora das Mercês', ru: 'День Богоматери Милосердия', ja: 'メルセデスの聖母の日'
  },
  'Constitution Day': {
    es: 'Día de la Constitución', en: 'Constitution Day', zh: '宪法日', hi: 'संविधान दिवस', ar: 'يوم الدستور',
    fr: 'Jour de la Constitution', bn: 'সংবিধান দিবস', pt: 'Dia da Constituição', ru: 'День Конституции', ja: '憲法記念日'
  },
  'Christmas Day': {
    es: 'Navidad', en: 'Christmas Day', zh: '圣诞节', hi: 'क्रिसमस', ar: 'عيد الميلاد',
    fr: 'Jour de Noël', bn: 'বড়দিন', pt: 'Natal', ru: 'Рождество', ja: 'クリスマス'
  },
  'Martin Luther King Jr. Day': {
    es: 'Día de Martin Luther King Jr.', en: 'Martin Luther King Jr. Day', zh: '马丁·路德·金纪念日', hi: 'मार्टिन लूथर किंग जूनियर दिवस', ar: 'يوم مارتن لوثر كينغ الابن',
    fr: 'Jour de Martin Luther King Jr.', bn: 'মার্টিন লুথার কিং জুনিয়র দিবস', pt: 'Dia de Martin Luther King Jr.', ru: 'День Мартина Лютера Кинга', ja: 'マーティン・ルーサー・キング・ジュニアの日'
  },
  "Presidents' Day": {
    es: 'Día de los Presidentes', en: "Presidents' Day", zh: '总统日', hi: 'राष्ट्रपति दिवस', ar: 'يوم الرؤساء',
    fr: 'Jour des Présidents', bn: 'প্রেসিডেন্টস ডে', pt: 'Dia dos Presidentes', ru: 'День президентов', ja: '大統領の日'
  },
  'Memorial Day': {
    es: 'Día de los Caídos', en: 'Memorial Day', zh: '阵亡将士纪念日', hi: 'स्मृति दिवस', ar: 'يوم الذكرى',
    fr: 'Memorial Day', bn: 'মেমোরিয়াল ডে', pt: 'Memorial Day', ru: 'День поминовения', ja: '戦没将兵追悼記念日'
  },
  'Juneteenth': {
    es: 'Juneteenth', en: 'Juneteenth', zh: '六月节', hi: 'जूनटीन्थ', ar: 'يوم جونتينث (التحرر)',
    fr: 'Juneteenth', bn: 'জুনটিন্থ', pt: 'Juneteenth', ru: 'День освобождения рабов (Juneteenth)', ja: 'ジューンティーンス'
  },
  'Columbus / Indigenous Peoples Day': {
    es: 'Día de Colón / Pueblos Indígenas', en: 'Columbus / Indigenous Peoples Day', zh: '哥伦布日 / 原住民日', hi: 'कोलंबस / स्वदेशी जन दिवस', ar: 'يوم كولومبوس / الشعوب الأصلية',
    fr: 'Jour de Christophe Colomb / Peuples autochtones', bn: 'কলম্বাস / আদিবাসী দিবস', pt: 'Dia de Colombo / Povos Indígenas', ru: 'День Колумба / Коренных народов', ja: 'コロンブス・デー／先住民の日'
  },
  'Veterans Day': {
    es: 'Día de los Veteranos', en: 'Veterans Day', zh: '退伍军人节', hi: 'पूर्व सैनिक दिवस', ar: 'يوم المحاربين القدامى',
    fr: 'Jour des Anciens Combattants', bn: 'ভেটেরানস ডে', pt: 'Dia dos Veteranos', ru: 'День ветеранов', ja: '復員軍人の日'
  },
  'Thanksgiving Day': {
    es: 'Día de Acción de Gracias', en: 'Thanksgiving Day', zh: '感恩节', hi: 'थैंक्सगिविंग दिवस', ar: 'عيد الشكر',
    fr: 'Thanksgiving', bn: 'থ্যাংকসগিভিং ডে', pt: 'Dia de Ação de Graças', ru: 'День благодарения', ja: '感謝祭'
  },
  'Epiphany': {
    es: 'Epifanía del Señor (Reyes)', en: 'Epiphany', zh: '主显节', hi: 'एपिफ़नी', ar: 'عيد الغطاس',
    fr: 'Épiphanie', bn: 'এপিফ্যানি', pt: 'Epifania', ru: 'Богоявление', ja: '公現祭'
  },
  'Assumption of Mary': {
    es: 'Asunción de la Virgen', en: 'Assumption of Mary', zh: '圣母升天节', hi: 'मरियम का स्वर्गारोहण', ar: 'عيد انتقال العذراء',
    fr: 'Assomption de Marie', bn: 'মেরির স্বর্গারোহণ দিবস', pt: 'Assunção de Nossa Senhora', ru: 'Успение Пресвятой Богородицы', ja: '聖母被昇天祭'
  },
  'National Day of Spain': {
    es: 'Fiesta Nacional de España', en: 'National Day of Spain', zh: '西班牙国庆节', hi: 'स्पेन का राष्ट्रीय दिवस', ar: 'اليوم الوطني لإسبانيا',
    fr: 'Fête nationale espagnole', bn: 'স্পেনের জাতীয় দিবস', pt: 'Dia Nacional da Espanha', ru: 'Национальный день Испании', ja: 'スペイン建国記念日'
  },
  "All Saints' Day": {
    es: 'Todos los Santos', en: "All Saints' Day", zh: '诸圣节', hi: 'ऑल सेंट्स डे', ar: 'عيد جميع القديسين',
    fr: 'Toussaint', bn: 'অল সেইন্টস ডে', pt: 'Dia de Todos os Santos', ru: 'День всех святых', ja: '諸聖人の日'
  },
  'Immaculate Conception': {
    es: 'Inmaculada Concepción', en: 'Immaculate Conception', zh: '圣母无染原罪节', hi: 'निर्मल गर्भाधान दिवस', ar: 'عيد الحبل بلا دنس',
    fr: 'Immaculée Conception', bn: 'ইম্যাকুলেট কনসেপশন', pt: 'Imaculada Conceição', ru: 'Непорочное зачатие Девы Марии', ja: '無原罪の御宿りの祭日'
  },
  "Benito Juárez's Birthday": {
    es: 'Natalicio de Benito Juárez', en: "Benito Juárez's Birthday", zh: '贝尼托·华雷斯诞辰纪念日', hi: 'बेनिटो जुआरेज़ जयंती', ar: 'ذكرى ميلاد بينيتو خواريز',
    fr: 'Anniversaire de Benito Juárez', bn: 'বেনিতো জুয়ারেজের জন্মদিন', pt: 'Nascimento de Benito Juárez', ru: 'День рождения Бенито Хуареса', ja: 'ベニート・フアレス生誕記念日'
  },
  'Revolution Day': {
    es: 'Día de la Revolución', en: 'Revolution Day', zh: '革命纪念日', hi: 'क्रांति दिवस', ar: 'يوم الثورة',
    fr: 'Jour de la Révolution', bn: 'বিপ্লব দিবস', pt: 'Dia da Revolução', ru: 'День революции', ja: '革命記念日'
  },
  'Battle of Boyacá': {
    es: 'Batalla de Boyacá', en: 'Battle of Boyacá', zh: '博亚卡战役纪念日', hi: 'बोयाका की लड़ाई दिवस', ar: 'ذكرى معركة بوياكا',
    fr: 'Bataille de Boyacá', bn: 'বয়াকার যুদ্ধ দিবস', pt: 'Batalha de Boyacá', ru: 'День битвы при Бояке', ja: 'ボヤカの戦い記念日'
  },
  'Day of Remembrance': {
    es: 'Día de la Memoria', en: 'Day of Remembrance', zh: '真相与正义纪念日', hi: 'स्मरण दिवस', ar: 'يوم الذكرى للحقيقة والعدالة',
    fr: 'Journée de la Mémoire', bn: 'স্মরণ দিবস', pt: 'Dia da Memória', ru: 'День памяти и справедливости', ja: '真実と正義のための記憶の日'
  },
  'Malvinas Veterans Day': {
    es: 'Día del Veterano y de los Caídos', en: 'Malvinas Veterans Day', zh: '马尔维纳斯群岛退伍军人节', hi: 'माल्विनास पूर्व सैनिक दिवस', ar: 'يوم قدامى محاربي مالفيناس',
    fr: 'Journée des Anciens Combattants des Malouines', bn: 'মালভিনাস ভেটেরানস ডে', pt: 'Dia dos Veteranos das Malvinas', ru: 'День ветеранов Мальвинских островов', ja: 'マルビナス戦争戦没者・退役軍人の日'
  },
  'May Revolution Day': {
    es: 'Revolución de Mayo', en: 'May Revolution Day', zh: '五月革命纪念日', hi: 'मई क्रांति दिवस', ar: 'يوم ثورة مايو',
    fr: 'Révolution de Mai', bn: 'মে বিপ্লব দিবস', pt: 'Dia da Revolução de Maio', ru: 'День Майской революции', ja: '五月革命記念日'
  },
  'Flag Day': {
    es: 'Día de la Bandera', en: 'Flag Day', zh: '国旗日', hi: 'ध्वज दिवस', ar: 'يوم العلم',
    fr: 'Jour du Drapeau', bn: 'পতাকা দিবস', pt: 'Dia da Bandeira', ru: 'День флага', ja: '国旗の日'
  },
  'Easter Monday': {
    es: 'Lunes de Pascua', en: 'Easter Monday', zh: '复活节星期一', hi: 'ईस्टर सोमवार', ar: 'إثنين الفصح',
    fr: 'Lundi de Pâques', bn: 'ইস্টার মানডে', pt: 'Segunda-feira de Páscoa', ru: 'Светлый понедельник', ja: 'イースター・マンデー'
  },
  'Early May Bank Holiday': {
    es: 'Festivo de Mayo', en: 'Early May Bank Holiday', zh: '五月初银行假日', hi: 'मई प्रारंभिक बैंक अवकाश', ar: 'عطلة أوائل مايو المصرفية',
    fr: 'Jour férié de début mai', bn: 'মে মাসের প্রারম্ভিক ব্যাংক ছুটি', pt: 'Feriado de Início de Maio', ru: 'Майский банковский выходной', ja: 'アーリー・メイ・バンク・ホリデー'
  },
  'Spring Bank Holiday': {
    es: 'Festivo de Primavera', en: 'Spring Bank Holiday', zh: '春季银行假日', hi: 'वसंत बैंक अवकाश', ar: 'عطلة الربيع المصرفية',
    fr: 'Jour férié de printemps', bn: 'বসন্ত ব্যাংক ছুটি', pt: 'Feriado da Primavera', ru: 'Весенний банковский выходной', ja: 'スプリング・バンク・ホリデー'
  },
  'Summer Bank Holiday': {
    es: 'Festivo de Verano', en: 'Summer Bank Holiday', zh: '夏季银行假日', hi: 'ग्रीष्म बैंक अवकाश', ar: 'عطلة الصيف المصرفية',
    fr: "Jour férié d'été", bn: 'গ্রীষ্ম ব্যাংক ছুটি', pt: 'Feriado de Verão', ru: 'Летний банковский выходной', ja: 'サマー・バンク・ホリデー'
  },
  'Boxing Day': {
    es: 'Boxing Day (Día de San Esteban)', en: 'Boxing Day', zh: '节礼日', hi: 'बॉक्सिंग डे', ar: 'يوم الصناديق',
    fr: 'Lendemain de Noël (Boxing Day)', bn: 'বক্সিং ডে', pt: 'Boxing Day', ru: 'День подарков (Boxing Day)', ja: 'ボクシング・デー'
  },
  'Canada Day': {
    es: 'Día de Canadá', en: 'Canada Day', zh: '加拿大日', hi: 'कनाडा दिवस', ar: 'يوم كندا',
    fr: 'Fête du Canada', bn: 'কানাডা দিবস', pt: 'Dia do Canadá', ru: 'День Канады', ja: 'カナダ・デー'
  },
  'Labour Day': {
    es: 'Día del Trabajo', en: 'Labour Day', zh: '劳动节', hi: 'श्रम दिवस', ar: 'عيد العمال',
    fr: 'Fête du Travail', bn: 'শ্রম দিবস', pt: 'Dia do Trabalho', ru: 'День труда', ja: 'レイバー・デー'
  },
  'Thanksgiving': {
    es: 'Acción de Gracias', en: 'Thanksgiving', zh: '感恩节', hi: 'थैंक्सगिविंग', ar: 'عيد الشكر',
    fr: 'Action de grâce', bn: 'থ্যাংকসগিভিং', pt: 'Dia de Ação de Graças', ru: 'День благодарения', ja: '感謝祭'
  },
  'Remembrance Day': {
    es: 'Día del Recuerdo', en: 'Remembrance Day', zh: '阵亡将士纪念日', hi: 'स्मरण दिवस', ar: 'يوم الذكرى',
    fr: 'Jour du Souvenir', bn: 'স্মরণ দিবস', pt: 'Dia da Lembrança', ru: 'День памяти павших', ja: '戦没者追悼記念日'
  }
};

const LUNAR_PHASE_TRANSLATIONS: Record<number, Localized10> = {
  0: {
    es: 'Luna Nueva', en: 'New Moon', zh: '新月', hi: 'अमावस्या', ar: 'المحاق',
    fr: 'Nouvelle Lune', bn: 'অমাবস্যা', pt: 'Lua Nova', ru: 'Новолуние', ja: '新月'
  },
  1: {
    es: 'Luna Creciente', en: 'Waxing Crescent', zh: '峨眉月', hi: 'बढ़ता अर्धचंद्र', ar: 'الهلال المتزايد',
    fr: 'Premier Croissant', bn: 'বর্ধমান কাস্তে চাঁদ', pt: 'Lua Crescente', ru: 'Растущий серп', ja: '三日月'
  },
  2: {
    es: 'Cuarto Creciente', en: 'First Quarter', zh: '上弦月', hi: 'प्रथम चतुर्थांश', ar: 'التربيع الأول',
    fr: 'Premier Quartier', bn: 'প্রথম চতুর্থাংশ', pt: 'Quarto Crescente', ru: 'Первая четверть', ja: '上弦の月'
  },
  3: {
    es: 'Gibosa Creciente', en: 'Waxing Gibbous', zh: '盈凸月', hi: 'बढ़ता उभरा चंद्रमा', ar: 'الأحدب المتزايد',
    fr: 'Gibbeuse Croissante', bn: 'বর্ধমান উত্তল চাঁদ', pt: 'Gibosa Crescente', ru: 'Растущая луна', ja: '満ちゆく月'
  },
  4: {
    es: 'Luna Llena', en: 'Full Moon', zh: '满月', hi: 'पूर्णिमा', ar: 'البدر',
    fr: 'Pleine Lune', bn: 'পূর্ণিমা', pt: 'Lua Cheia', ru: 'Полнолуние', ja: '満月'
  },
  5: {
    es: 'Gibosa Menguante', en: 'Waning Gibbous', zh: '亏凸月', hi: 'घटता उभरा चंद्रमा', ar: 'الأحدب المتناقص',
    fr: 'Gibbeuse Décroissante', bn: 'ক্ষয়িষ্ণু উত্তল চাঁদ', pt: 'Gibosa Minguante', ru: 'Убывающая луна', ja: '欠けゆく月'
  },
  6: {
    es: 'Cuarto Menguante', en: 'Last Quarter', zh: '下弦月', hi: 'अंतिम चतुर्थांश', ar: 'التربيع الأخير',
    fr: 'Dernier Quartier', bn: 'শেষ চতুর্থাংশ', pt: 'Quarto Minguante', ru: 'Последняя четверть', ja: '下弦の月'
  },
  7: {
    es: 'Luna Menguante', en: 'Waning Crescent', zh: '残月', hi: 'घटता अर्धचंद्र', ar: 'الهلال المتناقص',
    fr: 'Dernier Croissant', bn: 'ক্ষয়িষ্ণু কাস্তে চাঁদ', pt: 'Lua Minguante', ru: 'Убывающий серп', ja: '残月'
  }
};

export function getLocalizedHolidayCountryName(country: HolidayCountry, language: LanguageCode | string): string {
  const norm = (language || 'en').split('-')[0] as LanguageCode;
  const entry = HOLIDAY_COUNTRY_TRANSLATIONS[country.code];
  if (entry && entry[norm]) return entry[norm];
  return norm === 'es' ? country.nameEs : country.nameEn;
}

export function getLocalizedHolidayName(holiday: HolidayItem, language: LanguageCode | string): string {
  const norm = (language || 'en').split('-')[0] as LanguageCode;
  if (norm === 'es') return holiday.nameEs;
  if (norm === 'en') return holiday.nameEn;
  const entry = HOLIDAY_NAME_TRANSLATIONS[holiday.nameEn];
  if (entry && entry[norm]) return entry[norm];
  return holiday.nameEn;
}

export function getLocalizedLunarPhaseName(
  phase: Pick<LunarPhaseInfo, 'phaseIndex' | 'nameEn' | 'nameEs'>,
  language: LanguageCode | string
): string {
  const norm = (language || 'en').split('-')[0] as LanguageCode;
  const entry = LUNAR_PHASE_TRANSLATIONS[phase.phaseIndex];
  if (entry && entry[norm]) return entry[norm];
  return norm === 'es' ? phase.nameEs : phase.nameEn;
}

function pad2(n: number): string {
  return n.toString().padStart(2, '0');
}

export function formatIsoDate(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

/** Anonymous Gregorian Easter algorithm (Meeus/Jones/Butcher) */
export function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

function addDaysLocal(base: Date, days: number): Date {
  const d = new Date(base.getTime());
  d.setDate(d.getDate() + days);
  return d;
}

function nthWeekdayOfMonth(year: number, month0: number, weekday: number, nth: number): Date {
  const first = new Date(year, month0, 1, 12);
  const offset = (weekday - first.getDay() + 7) % 7;
  return new Date(year, month0, 1 + offset + (nth - 1) * 7, 12);
}

function lastWeekdayOfMonth(year: number, month0: number, weekday: number): Date {
  const last = new Date(year, month0 + 1, 0, 12);
  const offset = (last.getDay() - weekday + 7) % 7;
  return new Date(year, month0, last.getDate() - offset, 12);
}

/**
 * Generates accurate public holidays for any year for supported countries.
 */
export function getHolidaysForCountry(countryCode: string, year: number): HolidayItem[] {
  const easter = getEasterSunday(year);
  const goodFriday = addDaysLocal(easter, -2);
  const easterMonday = addDaysLocal(easter, 1);
  const corpusChristi = addDaysLocal(easter, 60);

  const mk = (d: Date, nameEn: string, nameEs: string): HolidayItem => {
    const dow = d.getDay();
    return {
      date: formatIsoDate(d),
      nameEn,
      nameEs,
      isLongWeekend: dow === 1 || dow === 5
    };
  };

  let items: HolidayItem[] = [];

  switch (countryCode) {
    case 'DO':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(new Date(year, 0, 6, 12), 'Epiphany (Three Kings Day)', 'Día de los Santos Reyes'),
        mk(new Date(year, 0, 21, 12), 'Our Lady of Altagracia', 'Día de la Altagracia'),
        mk(new Date(year, 0, 26, 12), "Duarte's Day", 'Día de Duarte'),
        mk(new Date(year, 1, 27, 12), 'Independence Day', 'Día de la Independencia'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Día del Trabajo'),
        mk(corpusChristi, 'Corpus Christi', 'Corpus Christi'),
        mk(new Date(year, 7, 16, 12), 'Restoration Day', 'Día de la Restauración'),
        mk(new Date(year, 8, 24, 12), 'Our Lady of Las Mercedes', 'Día de las Mercedes'),
        mk(new Date(year, 10, 6, 12), 'Constitution Day', 'Día de la Constitución'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Día de Navidad')
      ];
      break;
    case 'US':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(nthWeekdayOfMonth(year, 0, 1, 3), 'Martin Luther King Jr. Day', 'Día de Martin Luther King Jr.'),
        mk(nthWeekdayOfMonth(year, 1, 1, 3), "Presidents' Day", 'Día de los Presidentes'),
        mk(lastWeekdayOfMonth(year, 4, 1), 'Memorial Day', 'Día de los Caídos'),
        mk(new Date(year, 5, 19, 12), 'Juneteenth', 'Juneteenth'),
        mk(new Date(year, 6, 4, 12), 'Independence Day', 'Día de la Independencia'),
        mk(nthWeekdayOfMonth(year, 8, 1, 1), 'Labor Day', 'Día del Trabajo'),
        mk(nthWeekdayOfMonth(year, 9, 1, 2), 'Columbus / Indigenous Peoples Day', 'Día de Colón / Pueblos Indígenas'),
        mk(new Date(year, 10, 11, 12), 'Veterans Day', 'Día de los Veteranos'),
        mk(nthWeekdayOfMonth(year, 10, 4, 4), 'Thanksgiving Day', 'Día de Acción de Gracias'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    case 'ES':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(new Date(year, 0, 6, 12), 'Epiphany', 'Epifanía del Señor (Reyes)'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Fiesta del Trabajo'),
        mk(new Date(year, 7, 15, 12), 'Assumption of Mary', 'Asunción de la Virgen'),
        mk(new Date(year, 9, 12, 12), 'National Day of Spain', 'Fiesta Nacional de España'),
        mk(new Date(year, 10, 1, 12), "All Saints' Day", 'Todos los Santos'),
        mk(new Date(year, 11, 6, 12), 'Constitution Day', 'Día de la Constitución'),
        mk(new Date(year, 11, 8, 12), 'Immaculate Conception', 'Inmaculada Concepción'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Natividad del Señor')
      ];
      break;
    case 'MX':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(nthWeekdayOfMonth(year, 1, 1, 1), 'Constitution Day', 'Día de la Constitución'),
        mk(nthWeekdayOfMonth(year, 2, 1, 3), "Benito Juárez's Birthday", 'Natalicio de Benito Juárez'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Día del Trabajo'),
        mk(new Date(year, 8, 16, 12), 'Independence Day', 'Día de la Independencia'),
        mk(nthWeekdayOfMonth(year, 10, 1, 3), 'Revolution Day', 'Día de la Revolución'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    case 'CO':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Día del Trabajo'),
        mk(new Date(year, 6, 20, 12), 'Independence Day', 'Día de la Independencia'),
        mk(new Date(year, 7, 7, 12), 'Battle of Boyacá', 'Batalla de Boyacá'),
        mk(new Date(year, 11, 8, 12), 'Immaculate Conception', 'Inmaculada Concepción'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    case 'AR':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(new Date(year, 2, 24, 12), 'Day of Remembrance', 'Día de la Memoria'),
        mk(new Date(year, 3, 2, 12), 'Malvinas Veterans Day', 'Día del Veterano y de los Caídos'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Día del Trabajador'),
        mk(new Date(year, 4, 25, 12), 'May Revolution Day', 'Revolución de Mayo'),
        mk(new Date(year, 5, 20, 12), 'Flag Day', 'Día de la Bandera'),
        mk(new Date(year, 6, 9, 12), 'Independence Day', 'Día de la Independencia'),
        mk(new Date(year, 11, 8, 12), 'Immaculate Conception', 'Inmaculada Concepción'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    case 'GB':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(easterMonday, 'Easter Monday', 'Lunes de Pascua'),
        mk(nthWeekdayOfMonth(year, 4, 1, 1), 'Early May Bank Holiday', 'Festivo de Mayo'),
        mk(lastWeekdayOfMonth(year, 4, 1), 'Spring Bank Holiday', 'Festivo de Primavera'),
        mk(lastWeekdayOfMonth(year, 7, 1), 'Summer Bank Holiday', 'Festivo de Verano'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad'),
        mk(new Date(year, 11, 26, 12), 'Boxing Day', 'Boxing Day (Día de San Esteban)')
      ];
      break;
    case 'CA':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 6, 1, 12), 'Canada Day', 'Día de Canadá'),
        mk(nthWeekdayOfMonth(year, 8, 1, 1), 'Labour Day', 'Día del Trabajo'),
        mk(nthWeekdayOfMonth(year, 9, 1, 2), 'Thanksgiving', 'Acción de Gracias'),
        mk(new Date(year, 10, 11, 12), 'Remembrance Day', 'Día del Recuerdo'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    default:
      items = [];
  }

  return items.sort((a, b) => a.date.localeCompare(b.date));
}

/** Generate & trigger download of an .ics calendar file */
export function downloadIcsFile(
  filename: string,
  events: Array<{ date: string; summary: string; description?: string }>
) {
  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Time 941//Time Platform//EN',
    'CALSCALE:GREGORIAN'
  ];

  events.forEach((ev, idx) => {
    const startCompact = ev.date.replace(/-/g, '');
    const nextDay = addDaysLocal(parseLocalDate(ev.date), 1);
    const endCompact = formatIsoDate(nextDay).replace(/-/g, '');
    lines.push(
      'BEGIN:VEVENT',
      `UID:time941-${startCompact}-${idx}@timenuevecuarentayuno.com`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${startCompact}`,
      `DTEND;VALUE=DATE:${endCompact}`,
      `SUMMARY:${ev.summary.replace(/[,;]/g, ' ')}`,
      ...(ev.description ? [`DESCRIPTION:${ev.description.replace(/\n/g, ' ')}`] : []),
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Exact Lunar Phase calculation using Synodic Month (29.53058867 days) from J2000 New Moon reference.
 */
export interface LunarPhaseInfo {
  phaseFraction: number; // 0 = New Moon, 0.25 = First Quarter, 0.5 = Full Moon, 0.75 = Last Quarter
  phaseIndex: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
  illuminationPercent: number;
  ageDays: number;
  nameEn: string;
  nameEs: string;
  nextFullMoon: Date;
  nextNewMoon: Date;
}

const SYNODIC_MONTH = 29.53058867;
const KNOWN_NEW_MOON_UTC = Date.UTC(2000, 0, 6, 18, 14, 0); // Jan 6, 2000 18:14 UTC

export function getLunarPhase(date: Date = new Date()): LunarPhaseInfo {
  const daysSinceRef = (date.getTime() - KNOWN_NEW_MOON_UTC) / 86_400_000;
  const cycles = daysSinceRef / SYNODIC_MONTH;
  const phaseFraction = ((cycles % 1) + 1) % 1;
  const ageDays = phaseFraction * SYNODIC_MONTH;
  const illuminationPercent = Math.round(((1 - Math.cos(phaseFraction * 2 * Math.PI)) / 2) * 100);

  let nameEn = 'New Moon';
  let nameEs = 'Luna Nueva';
  let phaseIndex: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 = 0;
  if (phaseFraction < 0.03 || phaseFraction >= 0.97) {
    phaseIndex = 0;
    nameEn = 'New Moon';
    nameEs = 'Luna Nueva';
  } else if (phaseFraction < 0.22) {
    phaseIndex = 1;
    nameEn = 'Waxing Crescent';
    nameEs = 'Luna Creciente';
  } else if (phaseFraction < 0.28) {
    phaseIndex = 2;
    nameEn = 'First Quarter';
    nameEs = 'Cuarto Creciente';
  } else if (phaseFraction < 0.47) {
    phaseIndex = 3;
    nameEn = 'Waxing Gibbous';
    nameEs = 'Gibosa Creciente';
  } else if (phaseFraction < 0.53) {
    phaseIndex = 4;
    nameEn = 'Full Moon';
    nameEs = 'Luna Llena';
  } else if (phaseFraction < 0.72) {
    phaseIndex = 5;
    nameEn = 'Waning Gibbous';
    nameEs = 'Gibosa Menguante';
  } else if (phaseFraction < 0.78) {
    phaseIndex = 6;
    nameEn = 'Last Quarter';
    nameEs = 'Cuarto Menguante';
  } else {
    phaseIndex = 7;
    nameEn = 'Waning Crescent';
    nameEs = 'Luna Menguante';
  }

  const daysToFull = ((0.5 - phaseFraction + 1) % 1 || 1) * SYNODIC_MONTH;
  const daysToNew = ((1 - phaseFraction) % 1 || 1) * SYNODIC_MONTH;

  return {
    phaseFraction,
    phaseIndex,
    illuminationPercent,
    ageDays: Math.round(ageDays * 10) / 10,
    nameEn,
    nameEs,
    nextFullMoon: new Date(date.getTime() + daysToFull * 86_400_000),
    nextNewMoon: new Date(date.getTime() + daysToNew * 86_400_000)
  };
}

/**
 * Compute Civil Twilight (Blue Hour) and Golden Hour windows from sunrise/sunset.
 * Uses solar elevation zenith angles: 96° (civil twilight) and 84° (golden hour ~6° above horizon).
 */
function getLocalizedDayPeriodAstro(isPm: boolean, locale: string): string {
  const normLang = (locale || 'en-US').split('-')[0];
  if (!locale || normLang === 'en') {
    return isPm ? 'PM' : 'AM';
  }
  try {
    const ref = new Date(Date.UTC(2026, 0, 1, isPm ? 18 : 9, 0, 0));
    const parts = new Intl.DateTimeFormat(locale, {
      timeZone: 'UTC',
      hour: 'numeric',
      hour12: true
    }).formatToParts(ref);
    const dp = parts.find((p) => p.type === 'dayPeriod')?.value;
    if (dp) {
      return /^[ap]m$/i.test(dp) ? dp.toUpperCase() : dp;
    }
  } catch {
    // Fallback below
  }
  return isPm ? 'PM' : 'AM';
}

export function calculatePhotographyWindows(
  lat: number,
  lng: number,
  offsetMinutes: number,
  date: Date = new Date(),
  locale: string = 'en-US'
): {
  blueHourMorning: string;
  goldenHourMorning: string;
  goldenHourEvening: string;
  blueHourEvening: string;
} {
  const startOfYear = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const dayOfYear = Math.floor((date.getTime() - startOfYear.getTime()) / 86400000) + 1;
  const year = date.getUTCFullYear();
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const gamma = ((2 * Math.PI) / (isLeap ? 366 : 365)) * (dayOfYear - 1);

  const eqtime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const latRad = lat * (Math.PI / 180);
  const solarNoonUtc = 720 - 4 * lng - eqtime;

  const getPairForZenith = (zenithDeg: number): [number | null, number | null] => {
    const zRad = zenithDeg * (Math.PI / 180);
    const cosH =
      (Math.cos(zRad) - Math.sin(latRad) * Math.sin(decl)) /
      (Math.cos(latRad) * Math.cos(decl));
    if (cosH > 1 || cosH < -1) return [null, null];
    const haDeg = Math.acos(cosH) * (180 / Math.PI);
    return [solarNoonUtc - haDeg * 4 + offsetMinutes, solarNoonUtc + haDeg * 4 + offsetMinutes];
  };

  const fmt = (mins: number | null) => {
    if (mins === null) return '--:--';
    const norm = ((Math.round(mins) % 1440) + 1440) % 1440;
    const h = Math.floor(norm / 60);
    const m = norm % 60;
    const period = getLocalizedDayPeriodAstro(h >= 12, locale);
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${pad2(m)} ${period}`;
  };

  const [civilDawn, civilDusk] = getPairForZenith(96);
  const [sunrise, sunset] = getPairForZenith(90.833);
  const [goldEndMorning, goldStartEvening] = getPairForZenith(84);

  return {
    blueHourMorning: `${fmt(civilDawn)} – ${fmt(sunrise)}`,
    goldenHourMorning: `${fmt(sunrise)} – ${fmt(goldEndMorning)}`,
    goldenHourEvening: `${fmt(goldStartEvening)} – ${fmt(sunset)}`,
    blueHourEvening: `${fmt(sunset)} – ${fmt(civilDusk)}`
  };
}

export interface LunarCycleMilestones {
  newMoon: Date;
  firstQuarter: Date;
  fullMoon: Date;
  lastQuarter: Date;
  cycleProgress: number; // 0..1
}

export function getLunarCycleMilestones(date: Date = new Date()): LunarCycleMilestones {
  const daysSinceRef = (date.getTime() - KNOWN_NEW_MOON_UTC) / 86_400_000;
  const cycleIndex = Math.floor(daysSinceRef / SYNODIC_MONTH);
  const cycleStartMs = KNOWN_NEW_MOON_UTC + cycleIndex * SYNODIC_MONTH * 86_400_000;
  const cycleProgress = ((daysSinceRef / SYNODIC_MONTH) % 1 + 1) % 1;

  return {
    newMoon: new Date(cycleStartMs),
    firstQuarter: new Date(cycleStartMs + 0.25 * SYNODIC_MONTH * 86_400_000),
    fullMoon: new Date(cycleStartMs + 0.5 * SYNODIC_MONTH * 86_400_000),
    lastQuarter: new Date(cycleStartMs + 0.75 * SYNODIC_MONTH * 86_400_000),
    cycleProgress
  };
}

export interface LunarDistanceInfo {
  distanceKm: number;
  isSupermoon: boolean;
  isMicromoon: boolean;
  fullMoonMonthIndex: number; // 0..11
}

export function getLunarDistanceInfo(date: Date = new Date()): LunarDistanceInfo {
  const rad = Math.PI / 180;
  const d = (date.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86_400_000;
  // Mean anomaly of Moon (M) and Sun (Ms), mean elongation (D)
  const M = (134.963 + 13.064993 * d) * rad;
  const D = (297.85 + 12.190749 * d) * rad;
  const distanceKm = Math.round(385000 - 20905 * Math.cos(M) - 3699 * Math.cos(2 * D - M));
  const phase = getLunarPhase(date);
  const isSupermoon = distanceKm <= 362000 && phase.illuminationPercent >= 88;
  const isMicromoon = distanceKm >= 403500 && phase.illuminationPercent >= 88;
  return {
    distanceKm,
    isSupermoon,
    isMicromoon,
    fullMoonMonthIndex: phase.nextFullMoon.getUTCMonth()
  };
}

function getMoonAltitudeDeg(latDeg: number, lngDeg: number, utcMs: number): number {
  const rad = Math.PI / 180;
  const d = (utcMs - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86_400_000;

  // Low-precision lunar ecliptic coordinates (Schlyter)
  const L = (218.316 + 13.176396 * d) * rad;
  const M = (134.963 + 13.064993 * d) * rad;
  const F = (93.272 + 13.22935 * d) * rad;

  const lon = L + 6.289 * rad * Math.sin(M);
  const lat = 5.128 * rad * Math.sin(F);
  const eps = (23.4393 - 3.563e-7 * d) * rad;

  const ra = Math.atan2(
    Math.sin(lon) * Math.cos(eps) - Math.tan(lat) * Math.sin(eps),
    Math.cos(lon)
  );
  const dec = Math.asin(
    Math.sin(lat) * Math.cos(eps) + Math.cos(lat) * Math.sin(eps) * Math.sin(lon)
  );

  // Greenwich Mean Sidereal Time
  const gmstDeg = 280.46061837 + 360.98564736629 * d;
  const lstRad = (gmstDeg + lngDeg) * rad;
  const ha = lstRad - ra;
  const phi = latDeg * rad;

  const sinAlt = Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(ha);
  return Math.asin(Math.max(-1, Math.min(1, sinAlt))) / rad;
}

export interface MoonRiseSetInfo {
  moonrise: string;
  moonset: string;
  isMoonUp: boolean;
  darkSkyWindow: string | null;
}

export function calculateMoonTimes(
  lat: number,
  lng: number,
  offsetMinutes: number,
  date: Date = new Date(),
  is24Hour: boolean = false,
  locale: string = 'en-US'
): MoonRiseSetInfo {
  // Local midnight in UTC ms
  const localWallMs = date.getTime() + offsetMinutes * 60_000;
  const localMidnightWall = Math.floor(localWallMs / 86_400_000) * 86_400_000;
  const localMidnightUtc = localMidnightWall - offsetMinutes * 60_000;

  const formatMin = (mins: number): string => {
    const norm = ((Math.round(mins) % 1440) + 1440) % 1440;
    const h = Math.floor(norm / 60);
    const m = norm % 60;
    if (is24Hour) return `${pad2(h)}:${pad2(m)}`;
    const period = getLocalizedDayPeriodAstro(h >= 12, locale);
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${pad2(m)} ${period}`;
  };

  // Apparent lunar horizon (~ +0.125 deg after refraction/parallax)
  const horizon = 0.125;
  let moonriseMin: number | null = null;
  let moonsetMin: number | null = null;

  let prevAlt = getMoonAltitudeDeg(lat, lng, localMidnightUtc) - horizon;
  for (let m = 10; m <= 1440; m += 10) {
    const alt = getMoonAltitudeDeg(lat, lng, localMidnightUtc + m * 60_000) - horizon;
    if (prevAlt <= 0 && alt > 0 && moonriseMin === null) {
      const frac = -prevAlt / (alt - prevAlt);
      moonriseMin = (m - 10) + frac * 10;
    } else if (prevAlt > 0 && alt <= 0 && moonsetMin === null) {
      const frac = prevAlt / (prevAlt - alt);
      moonsetMin = (m - 10) + frac * 10;
    }
    prevAlt = alt;
  }

  const isMoonUp = getMoonAltitudeDeg(lat, lng, date.getTime()) > horizon;

  // Dark sky window: evening/night hours (after 20:00 or before 05:00) when Moon is below horizon or < 15% lit
  const phase = getLunarPhase(date);
  let darkSkyWindow: string | null = null;
  const am430 = formatMin(4 * 60 + 30);
  const pm800 = formatMin(20 * 60);
  if (phase.illuminationPercent < 15) {
    darkSkyWindow = `${pm800} – ${am430}`;
  } else if (moonsetMin !== null && moonsetMin >= 1200) {
    darkSkyWindow = `${formatMin(moonsetMin)} – ${am430}`;
  } else if (moonriseMin !== null && moonriseMin >= 1260) {
    darkSkyWindow = `${pm800} – ${formatMin(moonriseMin)}`;
  } else if (moonsetMin !== null && moonsetMin <= 240) {
    darkSkyWindow = `${formatMin(moonsetMin)} – ${am430}`;
  }

  return {
    moonrise: moonriseMin !== null ? formatMin(moonriseMin) : '--:--',
    moonset: moonsetMin !== null ? formatMin(moonsetMin) : '--:--',
    isMoonUp,
    darkSkyWindow
  };
}
