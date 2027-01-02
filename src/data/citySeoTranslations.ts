import type { LanguageCode } from '../lib/i18n';

export interface CitySeoTranslation {
  sectionAria: (city: string) => string;
  overviewHeading: (city: string, country: string) => string;
  overviewBody: (params: {
    city: string;
    country: string;
    timezone: string;
    offset: string;
    sunrise: string;
    sunset: string;
    dayLength: string;
  }) => string;
  dstCardTitle: string;
  dstActiveBadge: string;
  dstStandardBadge: string;
  dstNoneBadge: string;
  dstNextChange: (dateStr: string, daysLeft: number, isForward: boolean, minutes: number) => string;
  dstNoChangeDesc: (city: string, offset: string) => string;
  capitalsHeading: (city: string) => string;
  colCity: string;
  colLocalTime: string;
  colDifference: string;
  colAction: string;
  compareAction: string;
  unitH: string;
  unitM: string;
  faqHeading: (city: string) => string;
  faq1Q: (city: string) => string;
  faq1A: (city: string, country: string, timezone: string, offset: string) => string;
  faq2Q: (city: string) => string;
  faq2AWithDst: (city: string, isDstActive: boolean, offset: string, nextInfo: string) => string;
  faq2ANoDst: (city: string, offset: string) => string;
  faq3Q: (city: string, ref1: string, ref2: string) => string;
  faq3A: (
    city: string,
    offset: string,
    ref1: string,
    diff1: string,
    ref2: string,
    diff2: string
  ) => string;
  faq4Q: (city: string) => string;
  faq4A: (params: {
    city: string;
    sunrise: string;
    sunset: string;
    coords: string;
    iata: string | null;
  }) => string;
  sameRegionHeading: (region: string) => string;
}

export const CITY_SEO_TRANSLATIONS: Record<LanguageCode, CitySeoTranslation> = {
  en: {
    sectionAria: (city) => `Time zone guide and FAQs for ${city}`,
    overviewHeading: (city, country) => `Time Zone & Daylight Overview in ${city}, ${country}`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `${city}, ${country} operates on the ${timezone} IANA time zone (${offset}). Today, sunrise occurs at ${sunrise} and sunset at ${sunset}, providing ${dayLength} of daylight.`,
    dstCardTitle: 'Daylight Saving Time (DST)',
    dstActiveBadge: 'DST Active',
    dstStandardBadge: 'Standard Time',
    dstNoneBadge: 'No DST',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `Next clock change: ${dateStr} (in ${daysLeft} days) — ${isForward ? 'clocks move forward' : 'clocks move back'} ${minutes} min.`,
    dstNoChangeDesc: (city, offset) =>
      `${city} does not observe Daylight Saving Time and remains on ${offset} year-round.`,
    capitalsHeading: (city) => `Time Difference from ${city} to Major World Capitals`,
    colCity: 'City',
    colLocalTime: 'Local Time',
    colDifference: 'Difference',
    colAction: 'Meeting',
    compareAction: 'Compare',
    unitH: 'h',
    unitM: 'm',
    faqHeading: (city) => `Frequently Asked Questions about Time in ${city}`,
    faq1Q: (city) => `What time zone is ${city} in?`,
    faq1A: (city, country, timezone, offset) =>
      `${city}, ${country} uses the ${timezone} time zone, with a current UTC offset of ${offset}.`,
    faq2Q: (city) => `Does ${city} observe Daylight Saving Time?`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `Yes. ${city} observes Daylight Saving Time and is currently on ${isDstActive ? 'Daylight Saving Time' : 'Standard Time'} (${offset}). ${nextInfo}`,
    faq2ANoDst: (city, offset) =>
      `No. ${city} does not observe Daylight Saving Time and stays on ${offset} throughout the year.`,
    faq3Q: (city, ref1, ref2) => `What is the time difference between ${city}, UTC, ${ref1}, and ${ref2}?`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `${city} is at ${offset} relative to UTC. Compared to ${ref1}, ${city} is ${diff1}; compared to ${ref2}, ${city} is ${diff2}.`,
    faq4Q: (city) => `What are the sunrise, sunset, and geographic coordinates of ${city}?`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `In ${city}, sunrise is at ${sunrise} and sunset is at ${sunset}. Coordinates are ${coords}${iata ? `, and the primary IATA airport code is ${iata}` : ''}.`,
    sameRegionHeading: (region) => `More Cities in ${region}`
  },
  es: {
    sectionAria: (city) => `Guía de zona horaria y preguntas frecuentes de ${city}`,
    overviewHeading: (city, country) => `Resumen horario y solar en ${city}, ${country}`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `${city}, ${country} utiliza la zona horaria IANA ${timezone} (${offset}). Hoy el amanecer es a las ${sunrise} y el atardecer a las ${sunset}, con una duración del día de ${dayLength}.`,
    dstCardTitle: 'Cambio de horario (DST)',
    dstActiveBadge: 'Horario de verano',
    dstStandardBadge: 'Horario estándar',
    dstNoneBadge: 'Sin cambio de hora',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `Próximo cambio: ${dateStr} (en ${daysLeft} días) — el reloj se ${isForward ? 'adelanta' : 'atrasa'} ${minutes} min.`,
    dstNoChangeDesc: (city, offset) =>
      `${city} no aplica horario de verano y mantiene ${offset} durante todo el año.`,
    capitalsHeading: (city) => `Diferencia horaria entre ${city} y capitales del mundo`,
    colCity: 'Ciudad',
    colLocalTime: 'Hora local',
    colDifference: 'Diferencia',
    colAction: 'Reunión',
    compareAction: 'Comparar',
    unitH: 'h',
    unitM: 'm',
    faqHeading: (city) => `Preguntas frecuentes sobre la hora en ${city}`,
    faq1Q: (city) => `¿Qué zona horaria tiene ${city}?`,
    faq1A: (city, country, timezone, offset) =>
      `${city}, ${country} usa la zona horaria ${timezone}, actualmente con un desfase de ${offset}.`,
    faq2Q: (city) => `¿Tiene ${city} horario de verano (DST)?`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `Sí. ${city} aplica horario de verano y actualmente se encuentra en ${isDstActive ? 'horario de verano' : 'horario estándar'} (${offset}). ${nextInfo}`,
    faq2ANoDst: (city, offset) =>
      `No. ${city} no cambia la hora y permanece en ${offset} todo el año.`,
    faq3Q: (city, ref1, ref2) => `¿Cuál es la diferencia horaria de ${city} con UTC, ${ref1} y ${ref2}?`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `${city} tiene un desfase de ${offset} frente a UTC. Respecto a ${ref1} está ${diff1}, y respecto a ${ref2} ${diff2}.`,
    faq4Q: (city) => `¿A qué hora amanece y anochece en ${city} y cuáles son sus coordenadas?`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `En ${city}, el sol sale a las ${sunrise} y se pone a las ${sunset}. Sus coordenadas son ${coords}${iata ? ` y su código de aeropuerto IATA principal es ${iata}` : ''}.`,
    sameRegionHeading: (region) => `Otras ciudades en ${region}`
  },
  pt: {
    sectionAria: (city) => `Guia de fuso horário e perguntas frequentes de ${city}`,
    overviewHeading: (city, country) => `Resumo de fuso horário e luz solar em ${city}, ${country}`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `${city}, ${country} utiliza o fuso horário IANA ${timezone} (${offset}). Hoje o nascer do sol ocorre às ${sunrise} e o pôr do sol às ${sunset}, com ${dayLength} de luz do dia.`,
    dstCardTitle: 'Horário de verão (DST)',
    dstActiveBadge: 'Horário de verão',
    dstStandardBadge: 'Horário padrão',
    dstNoneBadge: 'Sem horário de verão',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `Próxima mudança: ${dateStr} (em ${daysLeft} dias) — o relógio ${isForward ? 'adianta' : 'atrasa'} ${minutes} min.`,
    dstNoChangeDesc: (city, offset) =>
      `${city} não adota horário de verão e permanece em ${offset} durante todo o ano.`,
    capitalsHeading: (city) => `Diferença horária entre ${city} e principais capitais`,
    colCity: 'Cidade',
    colLocalTime: 'Hora local',
    colDifference: 'Diferença',
    colAction: 'Reunião',
    compareAction: 'Comparar',
    unitH: 'h',
    unitM: 'm',
    faqHeading: (city) => `Perguntas frequentes sobre a hora em ${city}`,
    faq1Q: (city) => `Qual é o fuso horário de ${city}?`,
    faq1A: (city, country, timezone, offset) =>
      `${city}, ${country} utiliza o fuso horário ${timezone}, atualmente em ${offset}.`,
    faq2Q: (city) => `${city} adota horário de verão?`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `Sim. ${city} adota horário de verão e está atualmente no ${isDstActive ? 'horário de verão' : 'horário padrão'} (${offset}). ${nextInfo}`,
    faq2ANoDst: (city, offset) =>
      `Não. ${city} não altera o relógio e mantém ${offset} o ano inteiro.`,
    faq3Q: (city, ref1, ref2) => `Qual é a diferença de horário de ${city} para UTC, ${ref1} e ${ref2}?`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `${city} está em ${offset} em relação ao UTC. Em comparação com ${ref1} está ${diff1}; com ${ref2}, ${diff2}.`,
    faq4Q: (city) => `Quais são o nascer/pôr do sol e as coordenadas de ${city}?`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `Em ${city}, o sol nasce às ${sunrise} e se põe às ${sunset}. As coordenadas são ${coords}${iata ? ` e o código IATA principal é ${iata}` : ''}.`,
    sameRegionHeading: (region) => `Mais cidades em ${region}`
  },
  fr: {
    sectionAria: (city) => `Guide des fuseaux horaires et FAQ pour ${city}`,
    overviewHeading: (city, country) => `Fuseau horaire et durée du jour à ${city}, ${country}`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `${city}, ${country} utilise le fuseau horaire IANA ${timezone} (${offset}). Aujourd’hui, le soleil se lève à ${sunrise} et se couche à ${sunset}, soit ${dayLength} de jour.`,
    dstCardTitle: 'Heure d’été (DST)',
    dstActiveBadge: 'Heure d’été',
    dstStandardBadge: 'Heure standard',
    dstNoneBadge: 'Sans changement',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `Prochain changement : ${dateStr} (dans ${daysLeft} jours) — ${isForward ? 'avance' : 'recule'} de ${minutes} min.`,
    dstNoChangeDesc: (city, offset) =>
      `${city} n’applique pas l’heure d’été et reste à ${offset} toute l’année.`,
    capitalsHeading: (city) => `Décalage horaire entre ${city} et les grandes capitales`,
    colCity: 'Ville',
    colLocalTime: 'Heure locale',
    colDifference: 'Décalage',
    colAction: 'Réunion',
    compareAction: 'Comparer',
    unitH: 'h',
    unitM: 'm',
    faqHeading: (city) => `Questions fréquentes sur l’heure à ${city}`,
    faq1Q: (city) => `Quel est le fuseau horaire de ${city} ?`,
    faq1A: (city, country, timezone, offset) =>
      `${city}, ${country} utilise le fuseau horaire ${timezone} (actuellement ${offset}).`,
    faq2Q: (city) => `${city} applique-t-elle l’heure d’été ?`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `Oui. ${city} applique l’heure d’été et est actuellement à ${isDstActive ? 'l’heure d’été' : 'l’heure standard'} (${offset}). ${nextInfo}`,
    faq2ANoDst: (city, offset) =>
      `Non. ${city} ne change pas d’heure et reste à ${offset} toute l’année.`,
    faq3Q: (city, ref1, ref2) => `Quel est le décalage de ${city} avec UTC, ${ref1} et ${ref2} ?`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `${city} est à ${offset} par rapport à UTC. Par rapport à ${ref1} : ${diff1} ; par rapport à ${ref2} : ${diff2}.`,
    faq4Q: (city) => `Quels sont le lever/coucher du soleil et les coordonnées de ${city} ?`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `À ${city}, le soleil se lève à ${sunrise} et se couche à ${sunset}. Coordonnées : ${coords}${iata ? `, code aéroport IATA principal : ${iata}` : ''}.`,
    sameRegionHeading: (region) => `Autres villes en ${region}`
  },
  zh: {
    sectionAria: (city) => `${city}时区指南与常见问题`,
    overviewHeading: (city, country) => `${city}（${country}）时区与日照概览`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `${city}（${country}）使用 ${timezone} IANA 时区（当前 ${offset}）。今日日出时间为 ${sunrise}，日落时间为 ${sunset}，白昼时长为 ${dayLength}。`,
    dstCardTitle: '夏令时 (DST)',
    dstActiveBadge: '夏令时生效中',
    dstStandardBadge: '标准时间',
    dstNoneBadge: '无夏令时',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `下次时间调整：${dateStr}（${daysLeft} 天后）— 时钟将${isForward ? '拨快' : '拨慢'} ${minutes} 分钟。`,
    dstNoChangeDesc: (city, offset) => `${city}不实行夏令时，全年保持 ${offset}。`,
    capitalsHeading: (city) => `${city}与全球主要城市的时差`,
    colCity: '城市',
    colLocalTime: '当地时间',
    colDifference: '时差',
    colAction: '会议',
    compareAction: '对比',
    unitH: '小时',
    unitM: '分',
    faqHeading: (city) => `关于${city}时间的常见问题`,
    faq1Q: (city) => `${city}属于哪个时区？`,
    faq1A: (city, country, timezone, offset) =>
      `${city}（${country}）使用 ${timezone} 时区，当前 UTC 偏移为 ${offset}。`,
    faq2Q: (city) => `${city}是否实行夏令时？`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `是的。${city}实行夏令时，当前处于${isDstActive ? '夏令时' : '标准时间'}（${offset}）。${nextInfo}`,
    faq2ANoDst: (city, offset) => `不实行。${city}全年保持 ${offset}。`,
    faq3Q: (city, ref1, ref2) => `${city}与 UTC、${ref1}和${ref2}的时差是多少？`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `${city}相对 UTC 为 ${offset}。与${ref1}相比为 ${diff1}，与${ref2}相比为 ${diff2}。`,
    faq4Q: (city) => `${city}的日出日落时间与地理坐标是多少？`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `${city}今日日出为 ${sunrise}，日落为 ${sunset}。地理坐标为 ${coords}${iata ? `，主要机场 IATA 代码为 ${iata}` : ''}。`,
    sameRegionHeading: (region) => `${region}的更多城市`
  },
  hi: {
    sectionAria: (city) => `${city} के लिए समय क्षेत्र गाइड और सामान्य प्रश्न`,
    overviewHeading: (city, country) => `${city}, ${country} में समय क्षेत्र और दिन का सारांश`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `${city}, ${country} में ${timezone} IANA समय क्षेत्र (${offset}) उपयोग होता है। आज सूर्योदय ${sunrise} और सूर्यास्त ${sunset} पर है, तथा दिन की लंबाई ${dayLength} है।`,
    dstCardTitle: 'डेलाइट सेविंग टाइम (DST)',
    dstActiveBadge: 'DST सक्रिय',
    dstStandardBadge: 'मानक समय',
    dstNoneBadge: 'DST नहीं',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `अगला बदलाव: ${dateStr} (${daysLeft} दिनों में) — घड़ी ${minutes} मिनट ${isForward ? 'आगे' : 'पीछे'} होगी।`,
    dstNoChangeDesc: (city, offset) =>
      `${city} में डेलाइट सेविंग टाइम लागू नहीं होता और पूरे वर्ष ${offset} रहता है।`,
    capitalsHeading: (city) => `${city} और प्रमुख विश्व राजधानियों के बीच समय अंतर`,
    colCity: 'शहर',
    colLocalTime: 'स्थानीय समय',
    colDifference: 'अंतर',
    colAction: 'मीटिंग',
    compareAction: 'तुलना करें',
    unitH: 'घं',
    unitM: 'मि',
    faqHeading: (city) => `${city} के समय से जुड़े सामान्य प्रश्न`,
    faq1Q: (city) => `${city} किस समय क्षेत्र में है?`,
    faq1A: (city, country, timezone, offset) =>
      `${city}, ${country} में ${timezone} समय क्षेत्र लागू है (वर्तमान में ${offset})।`,
    faq2Q: (city) => `क्या ${city} में डेलाइट सेविंग टाइम लागू होता है?`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `हाँ। ${city} में DST लागू होता है और अभी ${isDstActive ? 'डेलाइट सेविंग टाइम' : 'मानक समय'} (${offset}) चल रहा है। ${nextInfo}`,
    faq2ANoDst: (city, offset) =>
      `नहीं। ${city} में घड़ी नहीं बदली जाती और पूरे वर्ष ${offset} रहता है।`,
    faq3Q: (city, ref1, ref2) => `${city} का UTC, ${ref1} और ${ref2} से समय अंतर क्या है?`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `${city} UTC से ${offset} पर है। ${ref1} की तुलना में ${diff1} और ${ref2} की तुलना में ${diff2}।`,
    faq4Q: (city) => `${city} में सूर्योदय, सूर्यास्त और भौगोलिक निर्देशांक क्या हैं?`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `${city} में सूर्योदय ${sunrise} और सूर्यास्त ${sunset} पर होता है। निर्देशांक ${coords} हैं${iata ? ` और मुख्य IATA हवाई अड्डा कोड ${iata} है` : ''}।`,
    sameRegionHeading: (region) => `${region} के अन्य शहर`
  },
  ar: {
    sectionAria: (city) => `دليل المنطقة الزمنية والأسئلة الشائعة لمدينة ${city}`,
    overviewHeading: (city, country) => `نظرة عامة على التوقيت والشمس في ${city}، ${country}`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `تستخدم ${city}، ${country} المنطقة الزمنية ${timezone} (${offset}). اليوم تشرق الشمس في ${sunrise} وتغرب في ${sunset}، بطول نهار يبلغ ${dayLength}.`,
    dstCardTitle: 'التوقيت الصيفي (DST)',
    dstActiveBadge: 'التوقيت الصيفي نشط',
    dstStandardBadge: 'التوقيت القياسي',
    dstNoneBadge: 'دون توقيت صيفي',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `التغيير القادم: ${dateStr} (بعد ${daysLeft} يوماً) — يتم ${isForward ? 'تقديم' : 'تأخير'} الساعة ${minutes} دقيقة.`,
    dstNoChangeDesc: (city, offset) =>
      `لا تطبق ${city} التوقيت الصيفي وتبقى على ${offset} طوال العام.`,
    capitalsHeading: (city) => `فرق التوقيت بين ${city} وعواصم العالم الكبرى`,
    colCity: 'المدينة',
    colLocalTime: 'الوقت المحلي',
    colDifference: 'الفرق',
    colAction: 'اجتماع',
    compareAction: 'مقارنة',
    unitH: 'س',
    unitM: 'د',
    faqHeading: (city) => `أسئلة شائعة حول الوقت في ${city}`,
    faq1Q: (city) => `ما هي المنطقة الزمنية لمدينة ${city}؟`,
    faq1A: (city, country, timezone, offset) =>
      `تستخدم ${city}، ${country} المنطقة الزمنية ${timezone}، بفارق حالي قدره ${offset} عن UTC.`,
    faq2Q: (city) => `هل تطبق ${city} التوقيت الصيفي؟`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `نعم. تطبق ${city} التوقيت الصيفي وهي حالياً في ${isDstActive ? 'التوقيت الصيفي' : 'التوقيت القياسي'} (${offset}). ${nextInfo}`,
    faq2ANoDst: (city, offset) =>
      `لا. لا يتغير التوقيت في ${city} وتبقى على ${offset} طوال السنة.`,
    faq3Q: (city, ref1, ref2) => `ما فرق التوقيت بين ${city} وUTC و${ref1} و${ref2}؟`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `تقع ${city} عند ${offset} بالنسبة إلى UTC. مقارنة بـ ${ref1}: ${diff1}؛ ومقارنة بـ ${ref2}: ${diff2}.`,
    faq4Q: (city) => `ما مواعيد الشروق والغروب وإحداثيات ${city}؟`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `في ${city}، تشرق الشمس عند ${sunrise} وتغرب عند ${sunset}. الإحداثيات هي ${coords}${iata ? ` ورمز المطار الرئيسي IATA هو ${iata}` : ''}.`,
    sameRegionHeading: (region) => `مدن أخرى في ${region}`
  },
  bn: {
    sectionAria: (city) => `${city}-এর সময় অঞ্চল নির্দেশিকা ও প্রশ্নোত্তর`,
    overviewHeading: (city, country) => `${city}, ${country}-এর সময় অঞ্চল ও সূর্যালোক সারাংশ`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `${city}, ${country} ${timezone} IANA সময় অঞ্চল (${offset}) ব্যবহার করে। আজ সূর্যোদয় ${sunrise} এবং সূর্যাস্ত ${sunset}, দিনের দৈর্ঘ্য ${dayLength}।`,
    dstCardTitle: 'ডেলাইট সেভিং টাইম (DST)',
    dstActiveBadge: 'DST সক্রিয়',
    dstStandardBadge: 'মান সময়',
    dstNoneBadge: 'DST নেই',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `পরবর্তী পরিবর্তন: ${dateStr} (${daysLeft} দিন পর) — ঘড়ি ${minutes} মিনিট ${isForward ? 'এগিয়ে' : 'পিছিয়ে'} যাবে।`,
    dstNoChangeDesc: (city, offset) =>
      `${city}-এ ডেলাইট সেভিং টাইম নেই এবং সারা বছর ${offset} বজায় থাকে।`,
    capitalsHeading: (city) => `${city} থেকে বিশ্বের প্রধান রাজধানীগুলোর সময়ের পার্থক্য`,
    colCity: 'শহর',
    colLocalTime: 'স্থানীয় সময়',
    colDifference: 'পার্থক্য',
    colAction: 'মিটিং',
    compareAction: 'তুলনা',
    unitH: 'ঘ',
    unitM: 'মি',
    faqHeading: (city) => `${city}-এর সময় সম্পর্কে সাধারণ প্রশ্ন`,
    faq1Q: (city) => `${city} কোন সময় অঞ্চলে অবস্থিত?`,
    faq1A: (city, country, timezone, offset) =>
      `${city}, ${country} ${timezone} সময় অঞ্চল ব্যবহার করে (বর্তমানে ${offset})।`,
    faq2Q: (city) => `${city}-এ কি ডেলাইট সেভিং টাইম চালু আছে?`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `হ্যাঁ। ${city}-এ DST চালু আছে এবং বর্তমানে ${isDstActive ? 'ডেলাইট সেভিং টাইম' : 'মান সময়'} (${offset}) চলছে। ${nextInfo}`,
    faq2ANoDst: (city, offset) =>
      `না। ${city}-এ ঘড়ি পরিবর্তন হয় না এবং সারা বছর ${offset} থাকে।`,
    faq3Q: (city, ref1, ref2) => `UTC, ${ref1} এবং ${ref2}-এর সাথে ${city}-এর সময়ের পার্থক্য কত?`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `${city} UTC থেকে ${offset}। ${ref1}-এর তুলনায় ${diff1} এবং ${ref2}-এর তুলনায় ${diff2}।`,
    faq4Q: (city) => `${city}-এর সূর্যোদয়, সূর্যাস্ত এবং ভৌগোলিক স্থানাঙ্ক কী?`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `${city}-এ সূর্যোদয় ${sunrise} এবং সূর্যাস্ত ${sunset}। স্থানাঙ্ক ${coords}${iata ? ` এবং প্রধান IATA বিমানবন্দর কোড ${iata}` : ''}।`,
    sameRegionHeading: (region) => `${region}-এর আরও শহর`
  },
  ru: {
    sectionAria: (city) => `Справочник часового пояса и вопросы о времени в городе ${city}`,
    overviewHeading: (city, country) => `Часовой пояс и световой день: ${city}, ${country}`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `${city}, ${country} использует часовой пояс IANA ${timezone} (${offset}). Сегодня восход солнца в ${sunrise}, закат в ${sunset}, продолжительность дня — ${dayLength}.`,
    dstCardTitle: 'Переход на летнее время (DST)',
    dstActiveBadge: 'Летнее время',
    dstStandardBadge: 'Стандартное время',
    dstNoneBadge: 'Без перехода',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `Ближайший перевод: ${dateStr} (через ${daysLeft} дн.) — часы переводятся на ${minutes} мин ${isForward ? 'вперёд' : 'назад'}.`,
    dstNoChangeDesc: (city, offset) =>
      `В городе ${city} сезонный перевод часов не применяется; круглый год действует ${offset}.`,
    capitalsHeading: (city) => `Разница во времени между городом ${city} и столицами мира`,
    colCity: 'Город',
    colLocalTime: 'Местное время',
    colDifference: 'Разница',
    colAction: 'Встреча',
    compareAction: 'Сравнить',
    unitH: 'ч',
    unitM: 'м',
    faqHeading: (city) => `Частые вопросы о времени в городе ${city}`,
    faq1Q: (city) => `Какой часовой пояс в городе ${city}?`,
    faq1A: (city, country, timezone, offset) =>
      `${city}, ${country} использует часовой пояс ${timezone} (сейчас ${offset}).`,
    faq2Q: (city) => `Переводит ли ${city} часы на летнее время?`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `Да. В городе ${city} действует переход на летнее время; сейчас установлено ${isDstActive ? 'летнее время' : 'стандартное время'} (${offset}). ${nextInfo}`,
    faq2ANoDst: (city, offset) =>
      `Нет. В городе ${city} время не переводится и круглый год остаётся ${offset}.`,
    faq3Q: (city, ref1, ref2) => `Какова разница во времени у города ${city} с UTC, ${ref1} и ${ref2}?`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `Смещение ${city} относительно UTC составляет ${offset}. Относительно ${ref1}: ${diff1}; относительно ${ref2}: ${diff2}.`,
    faq4Q: (city) => `Во сколько восход и закат в городе ${city} и каковы его координаты?`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `В городе ${city} восход в ${sunrise}, закат в ${sunset}. Координаты: ${coords}${iata ? `, основной код аэропорта IATA: ${iata}` : ''}.`,
    sameRegionHeading: (region) => `Другие города региона ${region}`
  },
  ja: {
    sectionAria: (city) => `${city}のタイムゾーンガイドとよくある質問`,
    overviewHeading: (city, country) => `${city}（${country}）のタイムゾーンと日照概要`,
    overviewBody: ({ city, country, timezone, offset, sunrise, sunset, dayLength }) =>
      `${city}（${country}）は IANA タイムゾーン ${timezone}（${offset}）を使用しています。本日の日の出は ${sunrise}、日の入りは ${sunset}、日照時間は ${dayLength} です。`,
    dstCardTitle: 'サマータイム (DST)',
    dstActiveBadge: '夏時間実施中',
    dstStandardBadge: '標準時',
    dstNoneBadge: '夏時間なし',
    dstNextChange: (dateStr, daysLeft, isForward, minutes) =>
      `次回の時刻変更: ${dateStr}（あと ${daysLeft} 日）— 時計を ${minutes} 分${isForward ? '進めます' : '戻します'}。`,
    dstNoChangeDesc: (city, offset) =>
      `${city}ではサマータイムを実施しておらず、年間を通じて ${offset} です。`,
    capitalsHeading: (city) => `${city}と世界の主要都市との時差`,
    colCity: '都市',
    colLocalTime: '現地時間',
    colDifference: '時差',
    colAction: '会議',
    compareAction: '比較',
    unitH: '時間',
    unitM: '分',
    faqHeading: (city) => `${city}の時刻に関するよくある質問`,
    faq1Q: (city) => `${city}のタイムゾーンは何ですか？`,
    faq1A: (city, country, timezone, offset) =>
      `${city}（${country}）のタイムゾーンは ${timezone} で、現在の UTC オフセットは ${offset} です。`,
    faq2Q: (city) => `${city}ではサマータイムを実施していますか？`,
    faq2AWithDst: (city, isDstActive, offset, nextInfo) =>
      `はい。${city}ではサマータイムを実施しており、現在は${isDstActive ? '夏時間' : '標準時'}（${offset}）です。${nextInfo}`,
    faq2ANoDst: (city, offset) =>
      `いいえ。${city}では時刻変更がなく、年間を通して ${offset} です。`,
    faq3Q: (city, ref1, ref2) => `${city}と UTC、${ref1}、${ref2}の時差は？`,
    faq3A: (city, offset, ref1, diff1, ref2, diff2) =>
      `${city}は UTC に対して ${offset} です。${ref1}との時差は ${diff1}、${ref2}との時差は ${diff2} です。`,
    faq4Q: (city) => `${city}の日の出・日の入り時刻と緯度経度は？`,
    faq4A: ({ city, sunrise, sunset, coords, iata }) =>
      `${city}の日の出は ${sunrise}、日の入りは ${sunset} です。座標は ${coords}${iata ? `、主要空港の IATA コードは ${iata}` : ''} です。`,
    sameRegionHeading: (region) => `${region}のその他の都市`
  }
};
