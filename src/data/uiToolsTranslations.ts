import type { LanguageCode } from '../lib/i18n.tsx';
import type { HolidayItem } from '../lib/dateAstronomy';
import type { TimezoneAbbrev } from './timezones';

export interface CommonToolUi {
  am: string;
  pm: string;
  copy: string;
  copied: string;
  now: string;
  start: string;
  pause: string;
  reset: string;
  resume: string;
  units: {
    y: string;
    mo: string;
    w: string;
    d: string;
    h: string;
    m: string;
    s: string;
    min: string;
    km: string;
    mi: string;
    kmh: string;
    plus1d: string;
    minus1d: string;
  };
}

export const COMMON_TOOL_UI: Record<LanguageCode, CommonToolUi> = {
  es: {
    am: 'AM',
    pm: 'PM',
    copy: 'Copiar',
    copied: 'Copiado',
    now: 'Ahora',
    start: 'Iniciar',
    pause: 'Pausar',
    reset: 'Reiniciar',
    resume: 'Reanudar',
    units: { y: 'a', mo: 'm', w: 'sem', d: 'd', h: 'h', m: 'm', s: 's', min: 'min', km: 'km', mi: 'mi', kmh: 'km/h', plus1d: '+1d', minus1d: '-1d' }
  },
  en: {
    am: 'AM',
    pm: 'PM',
    copy: 'Copy',
    copied: 'Copied',
    now: 'Now',
    start: 'Start',
    pause: 'Pause',
    reset: 'Reset',
    resume: 'Resume',
    units: { y: 'y', mo: 'mo', w: 'w', d: 'd', h: 'h', m: 'm', s: 's', min: 'min', km: 'km', mi: 'mi', kmh: 'km/h', plus1d: '+1d', minus1d: '-1d' }
  },
  zh: {
    am: '上午',
    pm: '下午',
    copy: '复制',
    copied: '已复制',
    now: '现在',
    start: '开始',
    pause: '暂停',
    reset: '重置',
    resume: '继续',
    units: { y: '年', mo: '月', w: '周', d: '天', h: '时', m: '分', s: '秒', min: '分钟', km: '公里', mi: '英里', kmh: '公里/时', plus1d: '+1天', minus1d: '-1天' }
  },
  hi: {
    am: 'AM',
    pm: 'PM',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    now: 'अभी',
    start: 'शुरू करें',
    pause: 'रोकें',
    reset: 'रीसेट',
    resume: 'जारी रखें',
    units: { y: 'व', mo: 'म', w: 'स', d: 'दि', h: 'घं', m: 'मि', s: 'से', min: 'मिनट', km: 'किमी', mi: 'मील', kmh: 'किमी/घं', plus1d: '+1दि', minus1d: '-1दि' }
  },
  ar: {
    am: 'ص',
    pm: 'م',
    copy: 'نسخ',
    copied: 'تم النسخ',
    now: 'الآن',
    start: 'بدء',
    pause: 'إيقاف مؤقت',
    reset: 'إعادة ضبط',
    resume: 'استئناف',
    units: { y: 'س', mo: 'ش', w: 'أ', d: 'ي', h: 'س', m: 'د', s: 'ث', min: 'دقيقة', km: 'كم', mi: 'ميل', kmh: 'كم/س', plus1d: '+1ي', minus1d: '-1ي' }
  },
  fr: {
    am: 'AM',
    pm: 'PM',
    copy: 'Copier',
    copied: 'Copié',
    now: 'Maintenant',
    start: 'Démarrer',
    pause: 'Pause',
    reset: 'Réinitialiser',
    resume: 'Reprendre',
    units: { y: 'a', mo: 'm', w: 'sem', d: 'j', h: 'h', m: 'min', s: 's', min: 'min', km: 'km', mi: 'mi', kmh: 'km/h', plus1d: '+1j', minus1d: '-1j' }
  },
  bn: {
    am: 'AM',
    pm: 'PM',
    copy: 'কপি করুন',
    copied: 'কপি হয়েছে',
    now: 'এখন',
    start: 'শুরু করুন',
    pause: 'বিরতি',
    reset: 'রিসেট',
    resume: 'পুনরায় শুরু',
    units: { y: 'ব', mo: 'মা', w: 'স', d: 'দি', h: 'ঘ', m: 'মি', s: 'সে', min: 'মিনিট', km: 'কিমি', mi: 'মাইল', kmh: 'কিমি/ঘ', plus1d: '+1দি', minus1d: '-1দি' }
  },
  pt: {
    am: 'AM',
    pm: 'PM',
    copy: 'Copiar',
    copied: 'Copiado',
    now: 'Agora',
    start: 'Iniciar',
    pause: 'Pausar',
    reset: 'Reiniciar',
    resume: 'Retomar',
    units: { y: 'a', mo: 'm', w: 'sem', d: 'd', h: 'h', m: 'min', s: 's', min: 'min', km: 'km', mi: 'mi', kmh: 'km/h', plus1d: '+1d', minus1d: '-1d' }
  },
  ru: {
    am: 'AM',
    pm: 'PM',
    copy: 'Копировать',
    copied: 'Скопировано',
    now: 'Сейчас',
    start: 'Старт',
    pause: 'Пауза',
    reset: 'Сброс',
    resume: 'Продолжить',
    units: { y: 'г', mo: 'мес', w: 'нед', d: 'д', h: 'ч', m: 'мин', s: 'с', min: 'мин', km: 'км', mi: 'миль', kmh: 'км/ч', plus1d: '+1д', minus1d: '-1д' }
  },
  ja: {
    am: '午前',
    pm: '午後',
    copy: 'コピー',
    copied: 'コピー済み',
    now: '現在',
    start: '開始',
    pause: '一時停止',
    reset: 'リセット',
    resume: '再開',
    units: { y: '年', mo: 'ヶ月', w: '週', d: '日', h: '時間', m: '分', s: '秒', min: '分', km: 'km', mi: 'マイル', kmh: 'km/h', plus1d: '+1日', minus1d: '-1日' }
  }
};

export function localizePeriod(period: string, lang: LanguageCode): string {
  const upper = (period || '').trim().toUpperCase();
  if (upper === 'AM') return COMMON_TOOL_UI[lang].am;
  if (upper === 'PM') return COMMON_TOOL_UI[lang].pm;
  return period;
}

// ── TimeComparator ──
export interface TimeComparatorUi {
  ariaLabel: string;
  title: string;
  subtitle: string;
  selectCityPrompt: string;
  addCityPrompt: string;
  addCity: string;
  shareLink: string;
  linkCopied: string;
  calendar: string;
  downloadIcs: string;
  bestOverlap: string;
  returnToNow: string;
  scrubberAria: string;
  nowTick: string;
  liveNow: string;
  statusLabels: {
    business: string;
    afterHours: string;
    night: string;
    weekend: string;
  };
  removeCityLabel: (city: string) => string;
  timelineAria: (city: string) => string;
  legendWork: string;
  legendExtended: string;
  legendNight: string;
  citiesActive: (count: number, max: number) => string;
  icsMeetingPrefix: string;
  gcalMeetingPrefix: string;
}

export const TIME_COMPARATOR_UI: Record<LanguageCode, TimeComparatorUi> = {
  es: {
    ariaLabel: 'Comparador de Horarios',
    title: 'Planificador y Comparador Horario',
    subtitle: 'Arrastra la línea de tiempo, comparte el enlace exacto o exporta directo a tu calendario.',
    selectCityPrompt: 'Seleccionar ciudad para comparar',
    addCityPrompt: 'Añadir ciudad al comparador',
    addCity: 'Añadir ciudad',
    shareLink: 'Compartir enlace',
    linkCopied: 'Enlace copiado',
    calendar: 'Calendario',
    downloadIcs: 'Descargar archivo .ics',
    bestOverlap: 'Mejor ventana',
    returnToNow: 'Volver a ahora',
    scrubberAria: 'Deslizar diferencia horaria en minutos',
    nowTick: 'Ahora',
    liveNow: 'En vivo · Ahora',
    statusLabels: { business: 'Horario laboral', afterHours: 'Extendido', night: 'Noche', weekend: 'Fin de semana' },
    removeCityLabel: (city) => `Quitar ${city}`,
    timelineAria: (city) => `Línea horaria de 24h para ${city}`,
    legendWork: 'Horario laboral (09–18)',
    legendExtended: 'Horario extendido (07–09, 18–22)',
    legendNight: 'Noche (22–07)',
    citiesActive: (count, max) => `${count} / ${max} ciudades activas`,
    icsMeetingPrefix: 'Reunión Time 941',
    gcalMeetingPrefix: 'Reunión'
  },
  en: {
    ariaLabel: 'Time Comparator',
    title: 'Meeting Planner & Time Scrubber',
    subtitle: 'Drag the timeline, share a live meeting link, or export straight to your calendar.',
    selectCityPrompt: 'Select city to compare',
    addCityPrompt: 'Add city to meeting planner',
    addCity: 'Add city',
    shareLink: 'Share link',
    linkCopied: 'Link copied',
    calendar: 'Calendar',
    downloadIcs: 'Download .ics file',
    bestOverlap: 'Best overlap',
    returnToNow: 'Return to now',
    scrubberAria: 'Scrub time offset in minutes',
    nowTick: 'Now',
    liveNow: 'Live · Now',
    statusLabels: { business: 'Work hours', afterHours: 'Extended', night: 'Night', weekend: 'Weekend' },
    removeCityLabel: (city) => `Remove ${city}`,
    timelineAria: (city) => `24h timeline ${city}`,
    legendWork: 'Work hours (09–18)',
    legendExtended: 'Extended (07–09, 18–22)',
    legendNight: 'Night (22–07)',
    citiesActive: (count, max) => `${count} / ${max} cities active`,
    icsMeetingPrefix: 'Time 941 Meeting',
    gcalMeetingPrefix: 'Meeting'
  },
  zh: {
    ariaLabel: '时间比较器',
    title: '会议计划与时间轴调节器',
    subtitle: '拖动时间轴、分享实时会议链接，或直接导出到您的日历。',
    selectCityPrompt: '选择要比较的城市',
    addCityPrompt: '添加城市到会议计划',
    addCity: '添加城市',
    shareLink: '分享链接',
    linkCopied: '链接已复制',
    calendar: '日历',
    downloadIcs: '下载 .ics 文件',
    bestOverlap: '最佳重叠时段',
    returnToNow: '返回当前时间',
    scrubberAria: '以分钟为单位滑动调整时间偏移',
    nowTick: '现在',
    liveNow: '实时 · 现在',
    statusLabels: { business: '工作时间', afterHours: '延长时段', night: '夜间', weekend: '周末' },
    removeCityLabel: (city) => `移除 ${city}`,
    timelineAria: (city) => `${city} 的 24 小时时间轴`,
    legendWork: '工作时间 (09–18)',
    legendExtended: '延长时段 (07–09, 18–22)',
    legendNight: '夜间 (22–07)',
    citiesActive: (count, max) => `已启用 ${count} / ${max} 个城市`,
    icsMeetingPrefix: 'Time 941 会议',
    gcalMeetingPrefix: '会议'
  },
  hi: {
    ariaLabel: 'समय तुलनाकर्ता',
    title: 'मीटिंग प्लानर और टाइम स्क्रबर',
    subtitle: 'टाइमलाइन खींचें, लाइव मीटिंग लिंक साझा करें या सीधे अपने कैलेंडर में निर्यात करें।',
    selectCityPrompt: 'तुलना के लिए शहर चुनें',
    addCityPrompt: 'मीटिंग प्लानर में शहर जोड़ें',
    addCity: 'शहर जोड़ें',
    shareLink: 'लिंक साझा करें',
    linkCopied: 'लिंक कॉपी हो गया',
    calendar: 'कैलेंडर',
    downloadIcs: '.ics फ़ाइल डाउनलोड करें',
    bestOverlap: 'सर्वश्रेष्ठ ओवरलैप',
    returnToNow: 'अभी पर लौटें',
    scrubberAria: 'मिनटों में समय अंतर स्क्रब करें',
    nowTick: 'अभी',
    liveNow: 'लाइव · अभी',
    statusLabels: { business: 'कार्य समय', afterHours: 'अतिरिक्त समय', night: 'रात', weekend: 'सप्ताहांत' },
    removeCityLabel: (city) => `${city} हटाएँ`,
    timelineAria: (city) => `${city} के लिए 24 घंटे की टाइमलाइन`,
    legendWork: 'कार्य समय (09–18)',
    legendExtended: 'अतिरिक्त (07–09, 18–22)',
    legendNight: 'रात (22–07)',
    citiesActive: (count, max) => `${count} / ${max} सक्रिय शहर`,
    icsMeetingPrefix: 'Time 941 मीटिंग',
    gcalMeetingPrefix: 'मीटिंग'
  },
  ar: {
    ariaLabel: 'مقارن الأوقات',
    title: 'مخطط الاجتماعات وشريط الوقت التفاعلي',
    subtitle: 'اسحب الخط الزمني أو شارك رابط الاجتماع المباشر أو صدّره مباشرة إلى تقويمك.',
    selectCityPrompt: 'اختر مدينة للمقارنة',
    addCityPrompt: 'إضافة مدينة إلى مخطط الاجتماعات',
    addCity: 'إضافة مدينة',
    shareLink: 'مشاركة الرابط',
    linkCopied: 'تم نسخ الرابط',
    calendar: 'التقويم',
    downloadIcs: 'تنزيل ملف .ics',
    bestOverlap: 'أفضل تداخل',
    returnToNow: 'العودة إلى الآن',
    scrubberAria: 'تحريك فارق الوقت بالدقائق',
    nowTick: 'الآن',
    liveNow: 'مباشر · الآن',
    statusLabels: { business: 'ساعات العمل', afterHours: 'وقت ممتد', night: 'ليل', weekend: 'عطلة نهاية الأسبوع' },
    removeCityLabel: (city) => `إزالة ${city}`,
    timelineAria: (city) => `الجدول الزمني على مدار 24 ساعة لـ ${city}`,
    legendWork: 'ساعات العمل (09–18)',
    legendExtended: 'ممتد (07–09، 18–22)',
    legendNight: 'ليل (22–07)',
    citiesActive: (count, max) => `${count} / ${max} مدن نشطة`,
    icsMeetingPrefix: 'اجتماع Time 941',
    gcalMeetingPrefix: 'اجتماع'
  },
  fr: {
    ariaLabel: 'Comparateur d’Horaires',
    title: 'Planificateur de Réunions & Curseur Temporel',
    subtitle: 'Faites glisser la frise, partagez un lien en direct ou exportez directement vers votre calendrier.',
    selectCityPrompt: 'Sélectionner une ville à comparer',
    addCityPrompt: 'Ajouter une ville au planificateur',
    addCity: 'Ajouter une ville',
    shareLink: 'Partager le lien',
    linkCopied: 'Lien copié',
    calendar: 'Calendrier',
    downloadIcs: 'Télécharger le fichier .ics',
    bestOverlap: 'Meilleur créneau',
    returnToNow: 'Revenir à maintenant',
    scrubberAria: 'Ajuster le décalage horaire en minutes',
    nowTick: 'Maintenant',
    liveNow: 'En direct · Maintenant',
    statusLabels: { business: 'Heures de bureau', afterHours: 'Étendu', night: 'Nuit', weekend: 'Week-end' },
    removeCityLabel: (city) => `Retirer ${city}`,
    timelineAria: (city) => `Frise 24h pour ${city}`,
    legendWork: 'Heures de bureau (09–18)',
    legendExtended: 'Horaires étendus (07–09, 18–22)',
    legendNight: 'Nuit (22–07)',
    citiesActive: (count, max) => `${count} / ${max} villes actives`,
    icsMeetingPrefix: 'Réunion Time 941',
    gcalMeetingPrefix: 'Réunion'
  },
  bn: {
    ariaLabel: 'সময় তুলনাকারী',
    title: 'মিটিং প্ল্যানার ও টাইম স্ক্রাবার',
    subtitle: 'টাইমলাইন টেনে আনুন, লাইভ মিটিং লিংক শেয়ার করুন বা সরাসরি ক্যালেন্ডারে এক্সপোর্ট করুন।',
    selectCityPrompt: 'তুলনার জন্য শহর নির্বাচন করুন',
    addCityPrompt: 'মিটিং প্ল্যানারে শহর যোগ করুন',
    addCity: 'শহর যোগ করুন',
    shareLink: 'লিংক শেয়ার করুন',
    linkCopied: 'লিংক কপি হয়েছে',
    calendar: 'ক্যালেন্ডার',
    downloadIcs: '.ics ফাইল ডাউনলোড করুন',
    bestOverlap: 'সেরা ওভারল্যাপ',
    returnToNow: 'এখন-এ ফিরে যান',
    scrubberAria: 'মিনিটে সময়ের ব্যবধান স্ক্রাব করুন',
    nowTick: 'এখন',
    liveNow: 'লাইভ · এখন',
    statusLabels: { business: 'কর্মঘণ্টা', afterHours: 'বর্ধিত সময়', night: 'রাত', weekend: 'সপ্তাহান্ত' },
    removeCityLabel: (city) => `${city} সরান`,
    timelineAria: (city) => `${city}-এর ২৪ ঘণ্টার টাইমলাইন`,
    legendWork: 'কর্মঘণ্টা (09–18)',
    legendExtended: 'বর্ধিত (07–09, 18–22)',
    legendNight: 'রাত (22–07)',
    citiesActive: (count, max) => `${count} / ${max} সক্রিয় শহর`,
    icsMeetingPrefix: 'Time 941 মিটিং',
    gcalMeetingPrefix: 'মিটিং'
  },
  pt: {
    ariaLabel: 'Comparador de Horários',
    title: 'Planejador de Reuniões e Linha do Tempo',
    subtitle: 'Arraste a linha do tempo, compartilhe o link ao vivo ou exporte direto para seu calendário.',
    selectCityPrompt: 'Selecionar cidade para comparar',
    addCityPrompt: 'Adicionar cidade ao planejador',
    addCity: 'Adicionar cidade',
    shareLink: 'Compartilhar link',
    linkCopied: 'Link copiado',
    calendar: 'Calendário',
    downloadIcs: 'Baixar arquivo .ics',
    bestOverlap: 'Melhor janela',
    returnToNow: 'Voltar para agora',
    scrubberAria: 'Deslizar diferença de horário em minutos',
    nowTick: 'Agora',
    liveNow: 'Ao vivo · Agora',
    statusLabels: { business: 'Horário comercial', afterHours: 'Estendido', night: 'Noite', weekend: 'Fim de semana' },
    removeCityLabel: (city) => `Remover ${city}`,
    timelineAria: (city) => `Linha do tempo de 24h de ${city}`,
    legendWork: 'Horário comercial (09–18)',
    legendExtended: 'Estendido (07–09, 18–22)',
    legendNight: 'Noite (22–07)',
    citiesActive: (count, max) => `${count} / ${max} cidades ativas`,
    icsMeetingPrefix: 'Reunião Time 941',
    gcalMeetingPrefix: 'Reunião'
  },
  ru: {
    ariaLabel: 'Сравнение часовых поясов',
    title: 'Планировщик встреч и шкала времени',
    subtitle: 'Перетаскивайте шкалу времени, делитесь живой ссылкой на встречу или экспортируйте в календарь.',
    selectCityPrompt: 'Выберите город для сравнения',
    addCityPrompt: 'Добавить город в планировщик',
    addCity: 'Добавить город',
    shareLink: 'Поделиться ссылкой',
    linkCopied: 'Ссылка скопирована',
    calendar: 'Календарь',
    downloadIcs: 'Скачать файл .ics',
    bestOverlap: 'Лучшее окно',
    returnToNow: 'Вернуться к сейчас',
    scrubberAria: 'Настройка сдвига времени в минутах',
    nowTick: 'Сейчас',
    liveNow: 'Онлайн · Сейчас',
    statusLabels: { business: 'Рабочее время', afterHours: 'Расширенное', night: 'Ночь', weekend: 'Выходной' },
    removeCityLabel: (city) => `Удалить ${city}`,
    timelineAria: (city) => `24-часовая шкала для ${city}`,
    legendWork: 'Рабочее время (09–18)',
    legendExtended: 'Расширенное (07–09, 18–22)',
    legendNight: 'Ночь (22–07)',
    citiesActive: (count, max) => `${count} / ${max} активных городов`,
    icsMeetingPrefix: 'Встреча Time 941',
    gcalMeetingPrefix: 'Встреча'
  },
  ja: {
    ariaLabel: '時差比較ツール',
    title: 'ミーティングプランナー＆タイムスクラバー',
    subtitle: 'タイムラインをドラッグしてライブ会議リンクを共有したり、カレンダーへ直接エクスポートできます。',
    selectCityPrompt: '比較する都市を選択',
    addCityPrompt: 'ミーティングプランナーに都市を追加',
    addCity: '都市を追加',
    shareLink: 'リンクを共有',
    linkCopied: 'リンクをコピーしました',
    calendar: 'カレンダー',
    downloadIcs: '.ics ファイルをダウンロード',
    bestOverlap: '最適な重複時間',
    returnToNow: '現在時刻に戻る',
    scrubberAria: '分単位で時差を調整',
    nowTick: '現在',
    liveNow: 'ライブ · 現在',
    statusLabels: { business: '営業時間', afterHours: '時間外（延長）', night: '夜間', weekend: '週末' },
    removeCityLabel: (city) => `${city} を削除`,
    timelineAria: (city) => `${city} の24時間タイムライン`,
    legendWork: '営業時間 (09–18)',
    legendExtended: '延長時間帯 (07–09, 18–22)',
    legendNight: '夜間 (22–07)',
    citiesActive: (count, max) => `${count} / ${max} 都市が有効`,
    icsMeetingPrefix: 'Time 941 ミーティング',
    gcalMeetingPrefix: 'ミーティング'
  }
};

// ── Timezone Abbreviations Translations (for TzConverter) ──
export interface TranslatedTimezoneEntry {
  name: string;
  sampleCity: string;
  disambiguation?: string;
}

export const TIMEZONE_TRANSLATIONS: Record<string, Record<LanguageCode, TranslatedTimezoneEntry>> = {
  utc: {
    es: { name: 'Tiempo Universal Coordinado', sampleCity: 'Referencia universal' },
    en: { name: 'Coordinated Universal Time', sampleCity: 'Universal Reference' },
    zh: { name: '协调世界时', sampleCity: '全球标准参考' },
    hi: { name: 'समन्वित सार्वभौमिक समय', sampleCity: 'सार्वभौमिक संदर्भ' },
    ar: { name: 'التوقيت العالمي المنسق', sampleCity: 'مرجع عالمي' },
    fr: { name: 'Temps universel coordonné', sampleCity: 'Référence universelle' },
    bn: { name: 'সমন্বিত সর্বজনীন সময়', sampleCity: 'সর্বজনীন রেফারেন্স' },
    pt: { name: 'Tempo Universal Coordenado', sampleCity: 'Referência universal' },
    ru: { name: 'Всемирное координированное время', sampleCity: 'Универсальный эталон' },
    ja: { name: '協定世界時', sampleCity: '世界基準時刻' }
  },
  gmt: {
    es: { name: 'Hora del Meridiano de Greenwich', sampleCity: 'Londres (Invierno)' },
    en: { name: 'Greenwich Mean Time', sampleCity: 'London (Winter)' },
    zh: { name: '格林威治标准时间', sampleCity: '伦敦（冬季）' },
    hi: { name: 'ग्रीनविच मीन टाइम', sampleCity: 'लंदन (सर्दियाँ)' },
    ar: { name: 'توقيت غرينتش', sampleCity: 'لندن (شتاءً)' },
    fr: { name: 'Temps moyen de Greenwich', sampleCity: 'Londres (Hiver)' },
    bn: { name: 'গ্রিনিচ মান সময়', sampleCity: 'লন্ডন (শীতকাল)' },
    pt: { name: 'Horário de Greenwich', sampleCity: 'Londres (Inverno)' },
    ru: { name: 'Среднее время по Гринвичу', sampleCity: 'Лондон (зима)' },
    ja: { name: 'グリニッジ標準時', sampleCity: 'ロンドン（冬期）' }
  },
  est: {
    es: {
      name: 'Hora Estándar del Este (Norteamérica)',
      sampleCity: 'Nueva York / Miami / Toronto',
      disambiguation: 'Usa el horario vivo de Nueva York (cambia a EDT UTC-4 en verano).'
    },
    en: {
      name: 'Eastern Standard Time (North America)',
      sampleCity: 'New York / Miami / Toronto',
      disambiguation: 'Uses live New York offset (switches to EDT UTC-4 in summer).'
    },
    zh: {
      name: '北美东部标准时间',
      sampleCity: '纽约 / 迈阿密 / 多伦多',
      disambiguation: '采用纽约实时偏移（夏季切换为夏令时 EDT UTC-4）。'
    },
    hi: {
      name: 'पूर्वी मानक समय (उत्तरी अमेरिका)',
      sampleCity: 'न्यूयॉर्क / मियामी / टोरंटो',
      disambiguation: 'न्यूयॉर्क के लाइव ऑफसेट का उपयोग करता है (गर्मियों में EDT UTC-4 में बदलता है)।'
    },
    ar: {
      name: 'التوقيت الشرقي القياسي (أمريكا الشمالية)',
      sampleCity: 'نيويورك / ميامي / تورونتو',
      disambiguation: 'يستخدم توقيت نيويورك المباشر (يتحول إلى EDT UTC-4 في الصيف).'
    },
    fr: {
      name: 'Heure normale de l’Est (Amérique du Nord)',
      sampleCity: 'New York / Miami / Toronto',
      disambiguation: 'Utilise le décalage en direct de New York (passe en EDT UTC-4 en été).'
    },
    bn: {
      name: 'পূর্ব মান সময় (উত্তর আমেরিকা)',
      sampleCity: 'নিউ ইয়র্ক / মিয়ামি / টরন্টো',
      disambiguation: 'নিউ ইয়র্কের লাইভ অফসেট ব্যবহার করে (গ্রীষ্মে EDT UTC-4-এ পরিবর্তিত হয়)।'
    },
    pt: {
      name: 'Horário Padrão do Leste (América do Norte)',
      sampleCity: 'Nova York / Miami / Toronto',
      disambiguation: 'Usa o fuso ao vivo de Nova York (muda para EDT UTC-4 no verão).'
    },
    ru: {
      name: 'Восточное стандартное время (Северная Америка)',
      sampleCity: 'Нью-Йорк / Майами / Торонто',
      disambiguation: 'Использует текущее смещение Нью-Йорка (летом переходит на EDT UTC-4).'
    },
    ja: {
      name: '米国東部標準時（北米）',
      sampleCity: 'ニューヨーク / マイアミ / トロント',
      disambiguation: 'ニューヨークの現在の時差を使用します（夏期は EDT UTC-4 に切り替わります）。'
    }
  },
  edt: {
    es: { name: 'Hora de Verano del Este', sampleCity: 'Nueva York (Verano)' },
    en: { name: 'Eastern Daylight Time', sampleCity: 'New York (Summer)' },
    zh: { name: '北美东部夏令时间', sampleCity: '纽约（夏季）' },
    hi: { name: 'पूर्वी डेलाइट समय', sampleCity: 'न्यूयॉर्क (गर्मियाँ)' },
    ar: { name: 'التوقيت الصيفي الشرقي', sampleCity: 'نيويورك (صيفاً)' },
    fr: { name: 'Heure avancée de l’Est', sampleCity: 'New York (Été)' },
    bn: { name: 'পূর্ব দিবালোক সময়', sampleCity: 'নিউ ইয়র্ক (গ্রীষ্মকাল)' },
    pt: { name: 'Horário de Verão do Leste', sampleCity: 'Nova York (Verão)' },
    ru: { name: 'Восточное летнее время', sampleCity: 'Нью-Йорк (лето)' },
    ja: { name: '米国東部夏時間', sampleCity: 'ニューヨーク（夏期）' }
  },
  cst: {
    es: {
      name: 'Hora Estándar Central (Norteamérica)',
      sampleCity: 'Chicago / Dallas / Ciudad de México',
      disambiguation: 'CST también puede referirse a China Standard Time (UTC+8) o Cuba (UTC-5).'
    },
    en: {
      name: 'Central Standard Time (North America)',
      sampleCity: 'Chicago / Dallas / Mexico City',
      disambiguation: 'CST can also mean China Standard Time (UTC+8) or Cuba Standard Time (UTC-5).'
    },
    zh: {
      name: '北美中部标准时间',
      sampleCity: '芝加哥 / 达拉斯 / 墨西哥城',
      disambiguation: 'CST 也可能指中国标准时间 (UTC+8) 或古巴标准时间 (UTC-5)。'
    },
    hi: {
      name: 'केंद्रीय मानक समय (उत्तरी अमेरिका)',
      sampleCity: 'शिकागो / डलास / मेक्सिको सिटी',
      disambiguation: 'CST का अर्थ चाइना स्टैंडर्ड टाइम (UTC+8) या क्यूबा मानक समय (UTC-5) भी हो सकता है।'
    },
    ar: {
      name: 'التوقيت المركزي القياسي (أمريكا الشمالية)',
      sampleCity: 'شيكاغو / دالاس / مدينة مكسيكو',
      disambiguation: 'قد تشير CST أيضاً إلى توقيت الصين القياسي (UTC+8) أو كوبا (UTC-5).'
    },
    fr: {
      name: 'Heure normale du Centre (Amérique du Nord)',
      sampleCity: 'Chicago / Dallas / Mexico',
      disambiguation: 'CST peut aussi désigner l’heure normale de Chine (UTC+8) ou de Cuba (UTC-5).'
    },
    bn: {
      name: 'কেন্দ্রীয় মান সময় (উত্তর আমেরিকা)',
      sampleCity: 'শিকাগো / ডালাস / মেক্সিকো সিটি',
      disambiguation: 'CST বলতে চায়না স্ট্যান্ডার্ড টাইম (UTC+8) বা কিউবা (UTC-5)-ও বোঝাতে পারে।'
    },
    pt: {
      name: 'Horário Padrão Central (América do Norte)',
      sampleCity: 'Chicago / Dallas / Cidade do México',
      disambiguation: 'CST também pode significar Horário Padrão da China (UTC+8) ou de Cuba (UTC-5).'
    },
    ru: {
      name: 'Центральное стандартное время (Северная Америка)',
      sampleCity: 'Чикаго / Даллас / Мехико',
      disambiguation: 'CST также может означать стандартное время Китая (UTC+8) или Кубы (UTC-5).'
    },
    ja: {
      name: '米国中部標準時（北米）',
      sampleCity: 'シカゴ / ダラス / メキシコシティ',
      disambiguation: 'CST は中国標準時 (UTC+8) やキューバ標準時 (UTC-5) を指す場合もあります。'
    }
  },
  mst: {
    es: { name: 'Hora Estándar de la Montaña', sampleCity: 'Denver / Phoenix' },
    en: { name: 'Mountain Standard Time', sampleCity: 'Denver / Phoenix' },
    zh: { name: '北美山地标准时间', sampleCity: '丹佛 / 菲尼克斯' },
    hi: { name: 'माउंटेन मानक समय', sampleCity: 'डेनवर / फीनिक्स' },
    ar: { name: 'التوقيت الجبلي القياسي', sampleCity: 'دنفر / فينيكس' },
    fr: { name: 'Heure normale des Rocheuses', sampleCity: 'Denver / Phoenix' },
    bn: { name: 'মাউন্টেন মান সময়', sampleCity: 'ডেনভার / ফিনিক্স' },
    pt: { name: 'Horário Padrão das Montanhas', sampleCity: 'Denver / Phoenix' },
    ru: { name: 'Горное стандартное время', sampleCity: 'Денвер / Финикс' },
    ja: { name: '米国山岳部標準時', sampleCity: 'デンバー / フェニックス' }
  },
  pst: {
    es: {
      name: 'Hora Estándar del Pacífico',
      sampleCity: 'Los Ángeles / San Francisco / Vancouver',
      disambiguation: 'Usa el horario vivo de Los Ángeles (cambia a PDT UTC-7 en verano).'
    },
    en: {
      name: 'Pacific Standard Time',
      sampleCity: 'Los Angeles / San Francisco / Vancouver',
      disambiguation: 'Uses live Los Angeles offset (switches to PDT UTC-7 in summer).'
    },
    zh: {
      name: '北美太平洋标准时间',
      sampleCity: '洛杉矶 / 旧金山 / 温哥华',
      disambiguation: '采用洛杉矶实时偏移（夏季切换为夏令时 PDT UTC-7）。'
    },
    hi: {
      name: 'प्रशांत मानक समय',
      sampleCity: 'लॉस एंजिल्स / सैन फ्रांसिस्को / वैंकूवर',
      disambiguation: 'लॉस एंजिल्स के लाइव ऑफसेट का उपयोग करता है (गर्मियों में PDT UTC-7 में बदलता है)।'
    },
    ar: {
      name: 'توقيت المحيط الهادئ القياسي',
      sampleCity: 'لوس أنجلوس / سان فرانسيسكو / فانكوفر',
      disambiguation: 'يستخدم توقيت لوس أنجلوس المباشر (يتحول إلى PDT UTC-7 في الصيف).'
    },
    fr: {
      name: 'Heure normale du Pacifique',
      sampleCity: 'Los Angeles / San Francisco / Vancouver',
      disambiguation: 'Utilise le décalage en direct de Los Angeles (passe en PDT UTC-7 en été).'
    },
    bn: {
      name: 'প্যাসিফিক মান সময়',
      sampleCity: 'লস অ্যাঞ্জেলেস / সান ফ্রান্সিসকো / ভ্যাঙ্কুভার',
      disambiguation: 'লস অ্যাঞ্জেলেসের লাইভ অফসেট ব্যবহার করে (গ্রীষ্মে PDT UTC-7-এ পরিবর্তিত হয়)।'
    },
    pt: {
      name: 'Horário Padrão do Pacífico',
      sampleCity: 'Los Angeles / São Francisco / Vancouver',
      disambiguation: 'Usa o fuso ao vivo de Los Angeles (muda para PDT UTC-7 no verão).'
    },
    ru: {
      name: 'Тихоокеанское стандартное время',
      sampleCity: 'Лос-Анджелес / Сан-Франциско / Ванкувер',
      disambiguation: 'Использует текущее смещение Лос-Анджелеса (летом переходит на PDT UTC-7).'
    },
    ja: {
      name: '米国太平洋標準時',
      sampleCity: 'ロサンゼルス / サンフランシスコ / バンクーバー',
      disambiguation: 'ロサンゼルスの現在の時差を使用します（夏期は PDT UTC-7 に切り替わります）。'
    }
  },
  pdt: {
    es: { name: 'Hora de Verano del Pacífico', sampleCity: 'Los Ángeles (Verano)' },
    en: { name: 'Pacific Daylight Time', sampleCity: 'Los Angeles (Summer)' },
    zh: { name: '北美太平洋夏令时间', sampleCity: '洛杉矶（夏季）' },
    hi: { name: 'प्रशांत डेलाइट समय', sampleCity: 'लॉस एंजिल्स (गर्मियाँ)' },
    ar: { name: 'التوقيت الصيفي للمحيط الهادئ', sampleCity: 'لوس أنجلوس (صيفاً)' },
    fr: { name: 'Heure avancée du Pacifique', sampleCity: 'Los Angeles (Été)' },
    bn: { name: 'প্যাসিফিক দিবালোক সময়', sampleCity: 'লস অ্যাঞ্জেলেস (গ্রীষ্মকাল)' },
    pt: { name: 'Horário de Verão do Pacífico', sampleCity: 'Los Angeles (Verão)' },
    ru: { name: 'Тихоокеанское летнее время', sampleCity: 'Лос-Анджелес (лето)' },
    ja: { name: '米国太平洋夏時間', sampleCity: 'ロサンゼルス（夏期）' }
  },
  ast: {
    es: {
      name: 'Hora Estándar del Atlántico (Caribe / RD)',
      sampleCity: 'Santo Domingo / San Juan',
      disambiguation: 'AST también puede referirse a Arabia Standard Time (UTC+3). Aquí es Atlántico UTC-4.'
    },
    en: {
      name: 'Atlantic Standard Time (Caribbean / DR)',
      sampleCity: 'Santo Domingo / San Juan',
      disambiguation: 'AST can also mean Arabia Standard Time (UTC+3). Here it is Atlantic UTC-4.'
    },
    zh: {
      name: '大西洋标准时间（加勒比 / 多米尼加）',
      sampleCity: '圣多明各 / 圣胡安',
      disambiguation: 'AST 也可能指阿拉伯标准时间 (UTC+3)。此处为大西洋时间 UTC-4。'
    },
    hi: {
      name: 'अटलांटिक मानक समय (कैरेबियन / डोमिनिकन गणराज्य)',
      sampleCity: 'सैंटो डोमिंगो / सैन जुआन',
      disambiguation: 'AST का अर्थ अरेबिया मानक समय (UTC+3) भी हो सकता है। यहाँ यह अटलांटिक UTC-4 है।'
    },
    ar: {
      name: 'التوقيت الأطلسي القياسي (الكاريبي / الدومينيكان)',
      sampleCity: 'سانتو دومينغو / سان خوان',
      disambiguation: 'قد تشير AST أيضاً إلى التوقيت العربي القياسي (UTC+3). المقصود هنا الأطلسي UTC-4.'
    },
    fr: {
      name: 'Heure normale de l’Atlantique (Caraïbes / RD)',
      sampleCity: 'Saint-Domingue / San Juan',
      disambiguation: 'AST peut aussi désigner l’heure normale d’Arabie (UTC+3). Ici il s’agit de l’Atlantique UTC-4.'
    },
    bn: {
      name: 'আটলান্টিক মান সময় (ক্যারিবীয় / ডোমিনিকান প্রজাতন্ত্র)',
      sampleCity: 'সান্তো ডোমিঙ্গো / সান জুয়ান',
      disambiguation: 'AST বলতে অ্যারাবিয়া স্ট্যান্ডার্ড টাইম (UTC+3)-ও বোঝাতে পারে। এখানে এটি আটলান্টিক UTC-4।'
    },
    pt: {
      name: 'Horário Padrão do Atlântico (Caribe / RD)',
      sampleCity: 'Santo Domingo / San Juan',
      disambiguation: 'AST também pode significar Horário da Arábia (UTC+3). Aqui corresponde ao Atlântico UTC-4.'
    },
    ru: {
      name: 'Атлантическое стандартное время (Карибы / Доминикана)',
      sampleCity: 'Санто-Доминго / Сан-Хуан',
      disambiguation: 'AST также может означать Аравийское время (UTC+3). Здесь используется Атлантическое UTC-4.'
    },
    ja: {
      name: '大西洋標準時（カリブ海 / ドミニカ共和国）',
      sampleCity: 'サントドミンゴ / サンフアン',
      disambiguation: 'AST はアラビア標準時 (UTC+3) を指す場合もありますが、ここでは大西洋標準時 UTC-4 です。'
    }
  },
  art: {
    es: { name: 'Hora de Argentina', sampleCity: 'Buenos Aires' },
    en: { name: 'Argentina Time', sampleCity: 'Buenos Aires' },
    zh: { name: '阿根廷时间', sampleCity: '布宜诺斯艾利斯' },
    hi: { name: 'अर्जेंटीना समय', sampleCity: 'ब्यूनस आयर्स' },
    ar: { name: 'توقيت الأرجنتين', sampleCity: 'بوينس آيرس' },
    fr: { name: 'Heure d’Argentine', sampleCity: 'Buenos Aires' },
    bn: { name: 'আর্জেন্টিনা সময়', sampleCity: 'বুয়েনস আইরেস' },
    pt: { name: 'Horário da Argentina', sampleCity: 'Buenos Aires' },
    ru: { name: 'Аргентинское время', sampleCity: 'Буэнос-Айрес' },
    ja: { name: 'アルゼンチン時間', sampleCity: 'ブエノスアイレス' }
  },
  brt: {
    es: { name: 'Hora de Brasilia', sampleCity: 'São Paulo / Río de Janeiro' },
    en: { name: 'Brasília Time', sampleCity: 'São Paulo / Rio de Janeiro' },
    zh: { name: '巴西利亚时间', sampleCity: '圣保罗 / 里约热内卢' },
    hi: { name: 'ब्रासीलिया समय', sampleCity: 'साओ पाउलो / रियो डी जनेरियो' },
    ar: { name: 'توقيت برازيليا', sampleCity: 'ساو باولو / ريو دي جانيرو' },
    fr: { name: 'Heure de Brasilia', sampleCity: 'São Paulo / Rio de Janeiro' },
    bn: { name: 'ব্রাসিলিয়া সময়', sampleCity: 'সাঁও পাওলো / রিও ডি জেনিরো' },
    pt: { name: 'Horário de Brasília', sampleCity: 'São Paulo / Rio de Janeiro' },
    ru: { name: 'Время Бразилиа', sampleCity: 'Сан-Паулу / Рио-де-Жанейро' },
    ja: { name: 'ブラジリア時間', sampleCity: 'サンパウロ / リオデジャネイロ' }
  },
  cot: {
    es: { name: 'Hora de Colombia', sampleCity: 'Bogotá / Lima' },
    en: { name: 'Colombia Time', sampleCity: 'Bogotá / Lima' },
    zh: { name: '哥伦比亚时间', sampleCity: '波哥大 / 利马' },
    hi: { name: 'कोलंबिया समय', sampleCity: 'बोगोटा / लीमा' },
    ar: { name: 'توقيت كولومبيا', sampleCity: 'بوغوتا / ليما' },
    fr: { name: 'Heure de Colombie', sampleCity: 'Bogota / Lima' },
    bn: { name: 'কলম্বিয়া সময়', sampleCity: 'বোগোটা / লিমা' },
    pt: { name: 'Horário da Colômbia', sampleCity: 'Bogotá / Lima' },
    ru: { name: 'Колумбийское время', sampleCity: 'Богота / Лима' },
    ja: { name: 'コロンビア時間', sampleCity: 'ボゴタ / リマ' }
  },
  clt: {
    es: { name: 'Hora de Chile', sampleCity: 'Santiago' },
    en: { name: 'Chile Standard Time', sampleCity: 'Santiago' },
    zh: { name: '智利标准时间', sampleCity: '圣地亚哥' },
    hi: { name: 'चिली मानक समय', sampleCity: 'सैंटियागो' },
    ar: { name: 'توقيت تشيلي القياسي', sampleCity: 'سانتياغو' },
    fr: { name: 'Heure normale du Chili', sampleCity: 'Santiago' },
    bn: { name: 'চিলি মান সময়', sampleCity: 'সান্তিয়াগো' },
    pt: { name: 'Horário Padrão do Chile', sampleCity: 'Santiago' },
    ru: { name: 'Чилийское стандартное время', sampleCity: 'Сантьяго' },
    ja: { name: 'チリ標準時', sampleCity: 'サンティアゴ' }
  },
  cet: {
    es: {
      name: 'Hora de Europa Central',
      sampleCity: 'Madrid / París / Berlín / Roma',
      disambiguation: 'Usa el horario vivo de Madrid/París (cambia a CEST UTC+2 en verano).'
    },
    en: {
      name: 'Central European Time',
      sampleCity: 'Madrid / Paris / Berlin / Rome',
      disambiguation: 'Uses live Madrid/Paris offset (switches to CEST UTC+2 in summer).'
    },
    zh: {
      name: '中欧时间',
      sampleCity: '马德里 / 巴黎 / 柏林 / 罗马',
      disambiguation: '采用马德里/巴黎实时偏移（夏季切换为夏令时 CEST UTC+2）。'
    },
    hi: {
      name: 'मध्य यूरोपीय समय',
      sampleCity: 'मैड्रिड / पेरिस / बर्लिन / रोम',
      disambiguation: 'मैड्रिड/पेरिस के लाइव ऑफसेट का उपयोग करता है (गर्मियों में CEST UTC+2 में बदलता है)।'
    },
    ar: {
      name: 'توقيت وسط أوروبا',
      sampleCity: 'مدريد / باريس / برلين / روما',
      disambiguation: 'يستخدم توقيت مدريد/باريس المباشر (يتحول إلى CEST UTC+2 في الصيف).'
    },
    fr: {
      name: 'Heure d’Europe centrale',
      sampleCity: 'Madrid / Paris / Berlin / Rome',
      disambiguation: 'Utilise le décalage en direct de Madrid/Paris (passe en CEST UTC+2 en été).'
    },
    bn: {
      name: 'মধ্য ইউরোপীয় সময়',
      sampleCity: 'মাদ্রিদ / প্যারিস / বার্লিন / রোম',
      disambiguation: 'মাদ্রিদ/প্যারিসের লাইভ অফসেট ব্যবহার করে (গ্রীষ্মে CEST UTC+2-এ পরিবর্তিত হয়)।'
    },
    pt: {
      name: 'Horário da Europa Central',
      sampleCity: 'Madri / Paris / Berlim / Roma',
      disambiguation: 'Usa o fuso ao vivo de Madri/Paris (muda para CEST UTC+2 no verão).'
    },
    ru: {
      name: 'Центральноевропейское время',
      sampleCity: 'Мадрид / Париж / Берлин / Рим',
      disambiguation: 'Использует текущее смещение Мадрида/Парижа (летом переходит на CEST UTC+2).'
    },
    ja: {
      name: '中央ヨーロッパ時間',
      sampleCity: 'マドリード / パリ / ベルリン / ローマ',
      disambiguation: 'マドリード/パリの現在の時差を使用します（夏期は CEST UTC+2 に切り替わります）。'
    }
  },
  cest: {
    es: { name: 'Hora de Verano de Europa Central', sampleCity: 'Madrid / París (Verano)' },
    en: { name: 'Central European Summer Time', sampleCity: 'Madrid / Paris (Summer)' },
    zh: { name: '中欧夏令时间', sampleCity: '马德里 / 巴黎（夏季）' },
    hi: { name: 'मध्य यूरोपीय ग्रीष्मकालीन समय', sampleCity: 'मैड्रिड / पेरिस (गर्मियाँ)' },
    ar: { name: 'توقيت وسط أوروبا الصيفي', sampleCity: 'مدريد / باريس (صيفاً)' },
    fr: { name: 'Heure d’été d’Europe centrale', sampleCity: 'Madrid / Paris (Été)' },
    bn: { name: 'মধ্য ইউরোপীয় গ্রীষ্মকালীন সময়', sampleCity: 'মাদ্রিদ / প্যারিস (গ্রীষ্মকাল)' },
    pt: { name: 'Horário de Verão da Europa Central', sampleCity: 'Madri / Paris (Verão)' },
    ru: { name: 'Центральноевропейское летнее время', sampleCity: 'Мадрид / Париж (лето)' },
    ja: { name: '中央ヨーロッパ夏時間', sampleCity: 'マドリード / パリ（夏期）' }
  },
  bst: {
    es: {
      name: 'Hora de Verano Británica',
      sampleCity: 'Londres (Verano)',
      disambiguation: 'BST también puede ser Bangladesh (UTC+6). Aquí corresponde a Reino Unido UTC+1.'
    },
    en: {
      name: 'British Summer Time',
      sampleCity: 'London (Summer)',
      disambiguation: 'BST can also mean Bangladesh Standard Time (UTC+6). Here it is British Summer Time UTC+1.'
    },
    zh: {
      name: '英国夏令时间',
      sampleCity: '伦敦（夏季）',
      disambiguation: 'BST 也可能指孟加拉国标准时间 (UTC+6)。此处为英国夏令时 UTC+1。'
    },
    hi: {
      name: 'ब्रिटिश ग्रीष्मकालीन समय',
      sampleCity: 'लंदन (गर्मियाँ)',
      disambiguation: 'BST का अर्थ बांग्लादेश मानक समय (UTC+6) भी हो सकता है। यहाँ यह ब्रिटिश समर टाइम UTC+1 है।'
    },
    ar: {
      name: 'التوقيت الصيفي البريطاني',
      sampleCity: 'لندن (صيفاً)',
      disambiguation: 'قد تشير BST أيضاً إلى توقيت بنغلاديش (UTC+6). المقصود هنا التوقيت الصيفي البريطاني UTC+1.'
    },
    fr: {
      name: 'Heure d’été britannique',
      sampleCity: 'Londres (Été)',
      disambiguation: 'BST peut aussi désigner le Bangladesh (UTC+6). Ici il s’agit du Royaume-Uni UTC+1.'
    },
    bn: {
      name: 'ব্রিটিশ গ্রীষ্মকালীন সময়',
      sampleCity: 'লন্ডন (গ্রীষ্মকাল)',
      disambiguation: 'BST বলতে বাংলাদেশ মান সময় (UTC+6)-ও বোঝাতে পারে। এখানে এটি ব্রিটিশ সামার টাইম UTC+1।'
    },
    pt: {
      name: 'Horário de Verão Britânico',
      sampleCity: 'Londres (Verão)',
      disambiguation: 'BST também pode significar Bangladesh (UTC+6). Aqui corresponde ao Reino Unido UTC+1.'
    },
    ru: {
      name: 'Британское летнее время',
      sampleCity: 'Лондон (лето)',
      disambiguation: 'BST также может означать время Бангладеш (UTC+6). Здесь используется британское время UTC+1.'
    },
    ja: {
      name: '英国夏時間',
      sampleCity: 'ロンドン（夏期）',
      disambiguation: 'BST はバングラデシュ標準時 (UTC+6) を指す場合もありますが、ここでは英国夏時間 UTC+1 です。'
    }
  },
  wet: {
    es: { name: 'Hora de Europa Occidental', sampleCity: 'Lisboa / Islas Canarias' },
    en: { name: 'Western European Time', sampleCity: 'Lisbon / Canary Islands' },
    zh: { name: '西欧时间', sampleCity: '里斯本 / 加那利群岛' },
    hi: { name: 'पश्चिमी यूरोपीय समय', sampleCity: 'लिस्बन / कैनरी द्वीप समूह' },
    ar: { name: 'توقيت غرب أوروبا', sampleCity: 'لشبونة / جزر الكناري' },
    fr: { name: 'Heure d’Europe de l’Ouest', sampleCity: 'Lisbonne / Îles Canaries' },
    bn: { name: 'পশ্চিম ইউরোপীয় সময়', sampleCity: 'লিসবন / ক্যানারি দ্বীপপুঞ্জ' },
    pt: { name: 'Horário da Europa Ocidental', sampleCity: 'Lisboa / Ilhas Canárias' },
    ru: { name: 'Западноевропейское время', sampleCity: 'Лиссабон / Канарские острова' },
    ja: { name: '西ヨーロッパ時間', sampleCity: 'リスボン / カナリア諸島' }
  },
  eet: {
    es: { name: 'Hora de Europa Oriental', sampleCity: 'Atenas / Helsinki / Bucarest' },
    en: { name: 'Eastern European Time', sampleCity: 'Athens / Helsinki / Bucharest' },
    zh: { name: '东欧时间', sampleCity: '雅典 / 赫尔辛基 / 布加勒斯特' },
    hi: { name: 'पूर्वी यूरोपीय समय', sampleCity: 'एथेंस / हेलसिंकी / बुखारेस्ट' },
    ar: { name: 'توقيت شرق أوروبا', sampleCity: 'أثينا / هلسنكي / بوخارست' },
    fr: { name: 'Heure d’Europe de l’Est', sampleCity: 'Athènes / Helsinki / Bucarest' },
    bn: { name: 'পূর্ব ইউরোপীয় সময়', sampleCity: 'এথেন্স / হেলসিঙ্কি / বুখারেস্ট' },
    pt: { name: 'Horário da Europa Oriental', sampleCity: 'Atenas / Helsinque / Bucareste' },
    ru: { name: 'Восточноевропейское время', sampleCity: 'Афины / Хельсинки / Бухарест' },
    ja: { name: '東ヨーロッパ時間', sampleCity: 'アテネ / ヘルシンキ / ブカレスト' }
  },
  gst: {
    es: { name: 'Hora Estándar del Golfo', sampleCity: 'Dubái / Abu Dabi' },
    en: { name: 'Gulf Standard Time', sampleCity: 'Dubai / Abu Dhabi' },
    zh: { name: '海湾标准时间', sampleCity: '迪拜 / 阿布扎比' },
    hi: { name: 'खाड़ी मानक समय', sampleCity: 'दुबई / अबू धाबी' },
    ar: { name: 'توقيت الخليج القياسي', sampleCity: 'دبي / أبو ظبي' },
    fr: { name: 'Heure normale du Golfe', sampleCity: 'Dubaï / Abou Dabi' },
    bn: { name: 'গালফ মান সময়', sampleCity: 'দুবাই / আবুধাবি' },
    pt: { name: 'Horário Padrão do Golfo', sampleCity: 'Dubai / Abu Dhabi' },
    ru: { name: 'Стандартное время Персидского залива', sampleCity: 'Дубай / Абу-Даби' },
    ja: { name: '湾岸標準時', sampleCity: 'ドバイ / アブダビ' }
  },
  ist: {
    es: {
      name: 'Hora Estándar de la India',
      sampleCity: 'Nueva Delhi / Bombay / Bengaluru',
      disambiguation: 'IST también puede ser Irlanda (UTC+1) o Israel (UTC+2). Aquí corresponde a India UTC+5:30.'
    },
    en: {
      name: 'India Standard Time',
      sampleCity: 'New Delhi / Mumbai / Bengaluru',
      disambiguation: 'IST can also mean Irish Standard Time (UTC+1) or Israel Standard Time (UTC+2). Here it is India UTC+5:30.'
    },
    zh: {
      name: '印度标准时间',
      sampleCity: '新德里 / 孟买 / 班加罗尔',
      disambiguation: 'IST 也可能指爱尔兰标准时间 (UTC+1) 或以色列标准时间 (UTC+2)。此处为印度时间 UTC+5:30。'
    },
    hi: {
      name: 'भारतीय मानक समय',
      sampleCity: 'नई दिल्ली / मुंबई / बेंगलुरु',
      disambiguation: 'IST का अर्थ आयरिश (UTC+1) या इज़राइल मानक समय (UTC+2) भी हो सकता है। यहाँ यह भारत UTC+5:30 है।'
    },
    ar: {
      name: 'توقيت الهند القياسي',
      sampleCity: 'نيودلهي / مومباي / بنغالور',
      disambiguation: 'قد تشير IST أيضاً إلى أيرلندا (UTC+1) أو إسرائيل (UTC+2). المقصود هنا الهند UTC+5:30.'
    },
    fr: {
      name: 'Heure normale de l’Inde',
      sampleCity: 'New Delhi / Bombay / Bangalore',
      disambiguation: 'IST peut aussi désigner l’Irlande (UTC+1) ou Israël (UTC+2). Ici il s’agit de l’Inde UTC+5:30.'
    },
    bn: {
      name: 'ভারতীয় মান সময়',
      sampleCity: 'নয়াদিল্লি / মুম্বাই / বেঙ্গালুরু',
      disambiguation: 'IST বলতে আয়ারল্যান্ড (UTC+1) বা ইসরায়েল (UTC+2)-ও বোঝাতে পারে। এখানে এটি ভারত UTC+5:30।'
    },
    pt: {
      name: 'Horário Padrão da Índia',
      sampleCity: 'Nova Déli / Mumbai / Bengaluru',
      disambiguation: 'IST também pode significar Irlanda (UTC+1) ou Israel (UTC+2). Aqui corresponde à Índia UTC+5:30.'
    },
    ru: {
      name: 'Индийское стандартное время',
      sampleCity: 'Нью-Дели / Мумбаи / Бангалор',
      disambiguation: 'IST также может означать время Ирландии (UTC+1) или Израиля (UTC+2). Здесь используется Индия UTC+5:30.'
    },
    ja: {
      name: 'インド標準時',
      sampleCity: 'ニューデリー / ムンバイ / ベンガルール',
      disambiguation: 'IST はアイルランド (UTC+1) やイスラエル (UTC+2) を指す場合もありますが、ここではインド UTC+5:30 です。'
    }
  },
  sgt: {
    es: { name: 'Hora de Singapur', sampleCity: 'Singapur / Hong Kong' },
    en: { name: 'Singapore Time', sampleCity: 'Singapore / Hong Kong' },
    zh: { name: '新加坡时间', sampleCity: '新加坡 / 香港' },
    hi: { name: 'सिंगापुर समय', sampleCity: 'सिंगापुर / हांगकांग' },
    ar: { name: 'توقيت سنغافورة', sampleCity: 'سنغافورة / هونغ كونغ' },
    fr: { name: 'Heure de Singapour', sampleCity: 'Singapour / Hong Kong' },
    bn: { name: 'সিঙ্গাপুর সময়', sampleCity: 'সিঙ্গাপুর / হংকং' },
    pt: { name: 'Horário de Singapura', sampleCity: 'Singapura / Hong Kong' },
    ru: { name: 'Сингапурское время', sampleCity: 'Сингапур / Гонконг' },
    ja: { name: 'シンガポール時間', sampleCity: 'シンガポール / 香港' }
  },
  'cst-cn': {
    es: { name: 'Hora Estándar de China', sampleCity: 'Pekín / Shanghái' },
    en: { name: 'China Standard Time', sampleCity: 'Beijing / Shanghai' },
    zh: { name: '中国标准时间', sampleCity: '北京 / 上海' },
    hi: { name: 'चीन मानक समय', sampleCity: 'बीजिंग / शंघाई' },
    ar: { name: 'توقيت الصين القياسي', sampleCity: 'بكين / شنغهاي' },
    fr: { name: 'Heure normale de Chine', sampleCity: 'Pékin / Shanghai' },
    bn: { name: 'চীন মান সময়', sampleCity: 'বেইজিং / সাংহাই' },
    pt: { name: 'Horário Padrão da China', sampleCity: 'Pequim / Xangai' },
    ru: { name: 'Китайское стандартное время', sampleCity: 'Пекин / Шанхай' },
    ja: { name: '中国標準時', sampleCity: '北京 / 上海' }
  },
  jst: {
    es: { name: 'Hora Estándar de Japón', sampleCity: 'Tokio / Osaka' },
    en: { name: 'Japan Standard Time', sampleCity: 'Tokyo / Osaka' },
    zh: { name: '日本标准时间', sampleCity: '东京 / 大阪' },
    hi: { name: 'जापान मानक समय', sampleCity: 'टोक्यो / ओसाका' },
    ar: { name: 'توقيت اليابان القياسي', sampleCity: 'طوكيو / أوساكا' },
    fr: { name: 'Heure normale du Japon', sampleCity: 'Tokyo / Osaka' },
    bn: { name: 'জাপান মান সময়', sampleCity: 'টোকিও / ওসাকা' },
    pt: { name: 'Horário Padrão do Japão', sampleCity: 'Tóquio / Osaka' },
    ru: { name: 'Японское стандартное время', sampleCity: 'Токио / Осака' },
    ja: { name: '日本標準時', sampleCity: '東京 / 大阪' }
  },
  kst: {
    es: { name: 'Hora Estándar de Corea', sampleCity: 'Seúl' },
    en: { name: 'Korea Standard Time', sampleCity: 'Seoul' },
    zh: { name: '韩国标准时间', sampleCity: '首尔' },
    hi: { name: 'कोरिया मानक समय', sampleCity: 'सियोल' },
    ar: { name: 'توقيت كوريا القياسي', sampleCity: 'سيول' },
    fr: { name: 'Heure normale de Corée', sampleCity: 'Séoul' },
    bn: { name: 'কোরিয়া মান সময়', sampleCity: 'সিওল' },
    pt: { name: 'Horário Padrão da Coreia', sampleCity: 'Seul' },
    ru: { name: 'Корейское стандартное время', sampleCity: 'Сеул' },
    ja: { name: '韓国標準時', sampleCity: 'ソウル' }
  },
  aest: {
    es: { name: 'Hora del Este de Australia', sampleCity: 'Sídney / Melbourne' },
    en: { name: 'Australian Eastern Time', sampleCity: 'Sydney / Melbourne' },
    zh: { name: '澳大利亚东部时间', sampleCity: '悉尼 / 墨尔本' },
    hi: { name: 'ऑस्ट्रेलियाई पूर्वी समय', sampleCity: 'सिडनी / मेलबर्न' },
    ar: { name: 'توقيت شرق أستراليا', sampleCity: 'سيدني / ملبورن' },
    fr: { name: 'Heure de l’Est australien', sampleCity: 'Sydney / Melbourne' },
    bn: { name: 'অস্ট্রেলীয় পূর্ব সময়', sampleCity: 'সিডনি / মেলবোর্ন' },
    pt: { name: 'Horário do Leste da Austrália', sampleCity: 'Sydney / Melbourne' },
    ru: { name: 'Восточноавстралийское время', sampleCity: 'Сидней / Мельбурн' },
    ja: { name: 'オーストラリア東部時間', sampleCity: 'シドニー / メルボルン' }
  },
  nzst: {
    es: { name: 'Hora de Nueva Zelanda', sampleCity: 'Auckland / Wellington' },
    en: { name: 'New Zealand Time', sampleCity: 'Auckland / Wellington' },
    zh: { name: '新西兰时间', sampleCity: '奥克兰 / 惠灵顿' },
    hi: { name: 'न्यूज़ीलैंड समय', sampleCity: 'ऑकलैंड / वेलिंगटन' },
    ar: { name: 'توقيت نيوزيلندا', sampleCity: 'أوكلاند / ويلينغتون' },
    fr: { name: 'Heure de Nouvelle-Zélande', sampleCity: 'Auckland / Wellington' },
    bn: { name: 'নিউজিল্যান্ড সময়', sampleCity: 'অকল্যান্ড / ওয়েলিংটন' },
    pt: { name: 'Horário da Nova Zelândia', sampleCity: 'Auckland / Wellington' },
    ru: { name: 'Новозеландское время', sampleCity: 'Окленд / Веллингтон' },
    ja: { name: 'ニュージーランド時間', sampleCity: 'オークランド / ウェリントン' }
  }
};

export function getTranslatedTimezone(tz: TimezoneAbbrev, lang: LanguageCode): TranslatedTimezoneEntry {
  const entry = TIMEZONE_TRANSLATIONS[tz.id]?.[lang];
  if (entry) return entry;
  return {
    name: lang === 'es' ? tz.nameEs : tz.nameEn,
    sampleCity: tz.sampleCity,
    disambiguation: lang === 'es' ? tz.disambiguationEs : tz.disambiguationEn
  };
}

// ── TzConverter ──
export interface TzConverterUi {
  ariaLabel: string;
  eyebrow: string;
  title: (fromAbbr: string, toAbbr: string) => string;
  subtitle: string;
  popularAria: string;
  fromLabel: string;
  fromSelectAria: string;
  toLabel: string;
  toSelectAria: string;
  swapZones: string;
  sameTime: string;
  nextDayParens: string;
  prevDayParens: string;
  plusOneDay: string;
  minusOneDay: string;
  timeLabel: string;
  sliderAria: string;
  dstActiveNotice: (sampleCity: string, dstPairAbbr: string, offsetStr: string) => string;
  tableTitle: (fromAbbr: string, toAbbr: string) => string;
  tableSubtitle: string;
  overlapBadge: string;
  windowCol: string;
  bestForMeetings: string;
}

export const TZ_CONVERTER_UI: Record<LanguageCode, TzConverterUi> = {
  es: {
    ariaLabel: 'Conversor de Siglas Horarias',
    eyebrow: 'Conversor de Husos Horarios',
    title: (from, to) => `${from} a ${to} — Conversor de Hora`,
    subtitle: 'Conversión instantánea entre EST, PST, CST, CET, UTC, GMT, IST y más de 20 siglas globales con detección de horario de verano (DST) y tabla completa de 24 horas.',
    popularAria: 'Conversiones populares',
    fromLabel: 'Desde zona horaria',
    fromSelectAria: 'Zona horaria de origen',
    toLabel: 'A zona horaria',
    toSelectAria: 'Zona horaria de destino',
    swapZones: 'Intercambiar zonas',
    sameTime: 'Misma hora (0h)',
    nextDayParens: ' (día siguiente)',
    prevDayParens: ' (día anterior)',
    plusOneDay: '+1 día',
    minusOneDay: '-1 día',
    timeLabel: 'Hora:',
    sliderAria: 'Desliza para ajustar la hora',
    dstActiveNotice: (city, pair, off) => `El horario de verano está activo ahora en ${city} (${pair}, ${off}).`,
    tableTitle: (from, to) => `Tabla 24 horas: ${from} a ${to}`,
    tableSubtitle: 'Haz clic en cualquier fila para resaltarla. Las filas verdes marcan horario laboral compartido (9:00–18:00).',
    overlapBadge: 'Franja laboral 9–18h',
    windowCol: 'Franja',
    bestForMeetings: 'Ideal reuniones'
  },
  en: {
    ariaLabel: 'Time Zone Abbreviation Converter',
    eyebrow: 'Time Zone Converter',
    title: (from, to) => `${from} to ${to} Converter`,
    subtitle: 'Instant conversion across EST, PST, CST, CET, UTC, GMT, IST and 20+ global abbreviations with live DST awareness and a full 24-hour reference table.',
    popularAria: 'Popular conversions',
    fromLabel: 'From Time Zone',
    fromSelectAria: 'Source time zone',
    toLabel: 'To Time Zone',
    toSelectAria: 'Target time zone',
    swapZones: 'Swap time zones',
    sameTime: 'Same time (0h)',
    nextDayParens: ' (next day)',
    prevDayParens: ' (previous day)',
    plusOneDay: '+1 day',
    minusOneDay: '-1 day',
    timeLabel: 'Time:',
    sliderAria: 'Slide to adjust hour',
    dstActiveNotice: (city, pair, off) => `Daylight Saving Time is currently active in ${city} (${pair}, ${off}).`,
    tableTitle: (from, to) => `24-Hour ${from} to ${to} Chart`,
    tableSubtitle: 'Click any row to highlight it. Green rows indicate shared business hours (9:00–18:00).',
    overlapBadge: '9–18h Overlap',
    windowCol: 'Window',
    bestForMeetings: 'Best for meetings'
  },
  zh: {
    ariaLabel: '时区缩写转换器',
    eyebrow: '时区转换器',
    title: (from, to) => `${from} 转 ${to} 时区转换器`,
    subtitle: '即时转换 EST、PST、CST、CET、UTC、GMT、IST 等 20 多个全球时区缩写，实时识别夏令时 (DST) 并提供完整 24 小时对照表。',
    popularAria: '热门转换',
    fromLabel: '源时区',
    fromSelectAria: '选择源时区',
    toLabel: '目标时区',
    toSelectAria: '选择目标时区',
    swapZones: '互换时区',
    sameTime: '同一时间 (0时)',
    nextDayParens: '（次日）',
    prevDayParens: '（前一天）',
    plusOneDay: '+1 天',
    minusOneDay: '-1 天',
    timeLabel: '时间：',
    sliderAria: '滑动调整小时',
    dstActiveNotice: (city, pair, off) => `${city} 当前正在实行夏令时（${pair}，${off}）。`,
    tableTitle: (from, to) => `${from} 至 ${to} 24小时对照表`,
    tableSubtitle: '点击任意行即可高亮显示。绿色行表示共同工作时间（9:00–18:00）。',
    overlapBadge: '9–18点重叠',
    windowCol: '时段',
    bestForMeetings: '适合会议'
  },
  hi: {
    ariaLabel: 'समय क्षेत्र संक्षिप्त नाम कनवर्टर',
    eyebrow: 'समय क्षेत्र कनवर्टर',
    title: (from, to) => `${from} से ${to} कनवर्टर`,
    subtitle: 'लाइव DST जागरूकता और पूर्ण 24-घंटे की संदर्भ तालिका के साथ EST, PST, CST, CET, UTC, GMT, IST और 20+ वैश्विक समय क्षेत्रों में तुरंत रूपांतरण।',
    popularAria: 'लोकप्रिय रूपांतरण',
    fromLabel: 'मूल समय क्षेत्र',
    fromSelectAria: 'स्रोत समय क्षेत्र',
    toLabel: 'लक्ष्य समय क्षेत्र',
    toSelectAria: 'लक्ष्य समय क्षेत्र चुनें',
    swapZones: 'समय क्षेत्र बदलें',
    sameTime: 'समान समय (0घं)',
    nextDayParens: ' (अगला दिन)',
    prevDayParens: ' (पिछला दिन)',
    plusOneDay: '+1 दिन',
    minusOneDay: '-1 दिन',
    timeLabel: 'समय:',
    sliderAria: 'घंटा समायोजित करने के लिए स्लाइड करें',
    dstActiveNotice: (city, pair, off) => `${city} में वर्तमान में डेलाइट सेविंग टाइम सक्रिय है (${pair}, ${off})।`,
    tableTitle: (from, to) => `24-घंटे ${from} से ${to} चार्ट`,
    tableSubtitle: 'हाइलाइट करने के लिए किसी भी पंक्ति पर क्लिक करें। हरी पंक्तियाँ साझा कार्य समय (9:00–18:00) दर्शाती हैं।',
    overlapBadge: '9–18 बजे ओवरलैप',
    windowCol: 'अवधि',
    bestForMeetings: 'मीटिंग के लिए श्रेष्ठ'
  },
  ar: {
    ariaLabel: 'محول اختصارات المناطق الزمنية',
    eyebrow: 'محول المناطق الزمنية',
    title: (from, to) => `محول ${from} إلى ${to}`,
    subtitle: 'تحويل فوري بين EST و PST و CST و CET و UTC و GMT و IST وأكثر من 20 اختصاراً عالمياً مع دعم التوقيت الصيفي (DST) وجدول كامل على مدار 24 ساعة.',
    popularAria: 'التحويلات الشائعة',
    fromLabel: 'من المنطقة الزمنية',
    fromSelectAria: 'المنطقة الزمنية المصدر',
    toLabel: 'إلى المنطقة الزمنية',
    toSelectAria: 'المنطقة الزمنية الهدف',
    swapZones: 'تبديل المناطق الزمنية',
    sameTime: 'نفس التوقيت (0س)',
    nextDayParens: ' (اليوم التالي)',
    prevDayParens: ' (اليوم السابق)',
    plusOneDay: '+1 يوم',
    minusOneDay: '-1 يوم',
    timeLabel: 'الوقت:',
    sliderAria: 'اسحب لضبط الساعة',
    dstActiveNotice: (city, pair, off) => `التوقيت الصيفي نشط حالياً في ${city} (${pair}، ${off}).`,
    tableTitle: (from, to) => `جدول 24 ساعة: ${from} إلى ${to}`,
    tableSubtitle: 'انقر على أي صف لتمييزه. تشير الصفوف الخضراء إلى ساعات العمل المشتركة (9:00–18:00).',
    overlapBadge: 'تداخل 9–18',
    windowCol: 'الفترة',
    bestForMeetings: 'مثالي للاجتماعات'
  },
  fr: {
    ariaLabel: 'Convertisseur d’Abréviations Horaires',
    eyebrow: 'Convertisseur de Fuseaux Horaires',
    title: (from, to) => `Convertisseur ${from} vers ${to}`,
    subtitle: 'Conversion instantanée entre EST, PST, CST, CET, UTC, GMT, IST et plus de 20 abréviations mondiales avec gestion de l’heure d’été (DST) et tableau complet sur 24 heures.',
    popularAria: 'Conversions populaires',
    fromLabel: 'Fuseau d’origine',
    fromSelectAria: 'Fuseau horaire source',
    toLabel: 'Fuseau de destination',
    toSelectAria: 'Fuseau horaire cible',
    swapZones: 'Inverser les fuseaux',
    sameTime: 'Même heure (0h)',
    nextDayParens: ' (jour suivant)',
    prevDayParens: ' (jour précédent)',
    plusOneDay: '+1 jour',
    minusOneDay: '-1 jour',
    timeLabel: 'Heure :',
    sliderAria: 'Glisser pour ajuster l’heure',
    dstActiveNotice: (city, pair, off) => `L’heure d’été est actuellement active à ${city} (${pair}, ${off}).`,
    tableTitle: (from, to) => `Tableau 24 heures : ${from} vers ${to}`,
    tableSubtitle: 'Cliquez sur une ligne pour la mettre en surbrillance. Les lignes vertes indiquent les heures de bureau communes (9h00–18h00).',
    overlapBadge: 'Plage 9h–18h',
    windowCol: 'Créneau',
    bestForMeetings: 'Idéal réunions'
  },
  bn: {
    ariaLabel: 'সময় অঞ্চলের সংক্ষিপ্ত রূপ কনভার্টার',
    eyebrow: 'টাইম জোন কনভার্টার',
    title: (from, to) => `${from} থেকে ${to} কনভার্টার`,
    subtitle: 'লাইভ DST সচেতনতা এবং সম্পূর্ণ ২৪ ঘণ্টার রেফারেন্স টেবিলসহ EST, PST, CST, CET, UTC, GMT, IST এবং ২০+ বৈশ্বিক সংক্ষিপ্ত রূপের তাৎক্ষণিক রূপান্তর।',
    popularAria: 'জনপ্রিয় রূপান্তর',
    fromLabel: 'উৎস সময় অঞ্চল',
    fromSelectAria: 'উৎস সময় অঞ্চল নির্বাচন করুন',
    toLabel: 'গন্তব্য সময় অঞ্চল',
    toSelectAria: 'গন্তব্য সময় অঞ্চল নির্বাচন করুন',
    swapZones: 'সময় অঞ্চল অদলবদল করুন',
    sameTime: 'একই সময় (0ঘ)',
    nextDayParens: ' (পরদিন)',
    prevDayParens: ' (আগের দিন)',
    plusOneDay: '+1 দিন',
    minusOneDay: '-1 দিন',
    timeLabel: 'সময়:',
    sliderAria: 'ঘণ্টা ঠিক করতে স্লাইড করুন',
    dstActiveNotice: (city, pair, off) => `${city}-এ বর্তমানে ডেলাইট সেভিং টাইম চালু আছে (${pair}, ${off})।`,
    tableTitle: (from, to) => `২৪ ঘণ্টার ${from} থেকে ${to} চার্ট`,
    tableSubtitle: 'হাইলাইট করতে যেকোনো সারিতে ক্লিক করুন। সবুজ সারিগুলো যৌথ অফিস সময় (9:00–18:00) নির্দেশ করে।',
    overlapBadge: '9–18 ওভারল্যাপ',
    windowCol: 'সময়সীমা',
    bestForMeetings: 'মিটিংয়ের জন্য সেরা'
  },
  pt: {
    ariaLabel: 'Conversor de Siglas de Fuso Horário',
    eyebrow: 'Conversor de Fusos Horários',
    title: (from, to) => `Conversor de ${from} para ${to}`,
    subtitle: 'Conversão instantânea entre EST, PST, CST, CET, UTC, GMT, IST e mais de 20 siglas globais com detecção de horário de verão (DST) e tabela completa de 24 horas.',
    popularAria: 'Conversões populares',
    fromLabel: 'Fuso horário de origem',
    fromSelectAria: 'Fuso horário de origem',
    toLabel: 'Fuso horário de destino',
    toSelectAria: 'Fuso horário de destino',
    swapZones: 'Inverter fusos',
    sameTime: 'Mesma hora (0h)',
    nextDayParens: ' (dia seguinte)',
    prevDayParens: ' (dia anterior)',
    plusOneDay: '+1 dia',
    minusOneDay: '-1 dia',
    timeLabel: 'Hora:',
    sliderAria: 'Deslize para ajustar a hora',
    dstActiveNotice: (city, pair, off) => `O horário de verão está ativo agora em ${city} (${pair}, ${off}).`,
    tableTitle: (from, to) => `Tabela 24 horas: ${from} para ${to}`,
    tableSubtitle: 'Clique em qualquer linha para destacar. As linhas verdes indicam horário comercial compartilhado (9:00–18:00).',
    overlapBadge: 'Janela 9–18h',
    windowCol: 'Faixa',
    bestForMeetings: 'Ideal para reuniões'
  },
  ru: {
    ariaLabel: 'Конвертер аббревиатур часовых поясов',
    eyebrow: 'Конвертер часовых поясов',
    title: (from, to) => `Конвертер ${from} в ${to}`,
    subtitle: 'Мгновенная конвертация EST, PST, CST, CET, UTC, GMT, IST и ещё 20+ мировых аббревиатур с учётом летнего времени (DST) и полной 24-часовой таблицей.',
    popularAria: 'Популярные направления',
    fromLabel: 'Из часового пояса',
    fromSelectAria: 'Исходный часовой пояс',
    toLabel: 'В часовой пояс',
    toSelectAria: 'Целевой часовой пояс',
    swapZones: 'Поменять пояса местами',
    sameTime: 'Одинаковое время (0ч)',
    nextDayParens: ' (след. день)',
    prevDayParens: ' (пред. день)',
    plusOneDay: '+1 день',
    minusOneDay: '-1 день',
    timeLabel: 'Время:',
    sliderAria: 'Передвиньте ползунок для настройки часа',
    dstActiveNotice: (city, pair, off) => `В ${city} сейчас действует летнее время (${pair}, ${off}).`,
    tableTitle: (from, to) => `24-часовая таблица: ${from} → ${to}`,
    tableSubtitle: 'Нажмите на любую строку, чтобы выделить её. Зелёные строки показывают общее рабочее время (9:00–18:00).',
    overlapBadge: 'Пересечение 9–18',
    windowCol: 'Интервал',
    bestForMeetings: 'Лучше для встреч'
  },
  ja: {
    ariaLabel: 'タイムゾーン略称コンバーター',
    eyebrow: 'タイムゾーン変換',
    title: (from, to) => `${from} から ${to} への時差変換`,
    subtitle: 'EST、PST、CST、CET、UTC、GMT、IST など20以上の世界の略称を夏時間（DST）対応で瞬時に変換し、24時間対照表を表示します。',
    popularAria: '人気の変換ペア',
    fromLabel: '変換元のタイムゾーン',
    fromSelectAria: '変換元のタイムゾーンを選択',
    toLabel: '変換先のタイムゾーン',
    toSelectAria: '変換先のタイムゾーンを選択',
    swapZones: 'タイムゾーンを入れ替える',
    sameTime: '同じ時刻 (0時間)',
    nextDayParens: '（翌日）',
    prevDayParens: '（前日）',
    plusOneDay: '+1日',
    minusOneDay: '-1日',
    timeLabel: '時刻:',
    sliderAria: 'スライダーで時刻を調整',
    dstActiveNotice: (city, pair, off) => `${city}では現在サマータイムが適用されています（${pair}、${off}）。`,
    tableTitle: (from, to) => `24時間チャート：${from} → ${to}`,
    tableSubtitle: '行をクリックするとハイライトされます。緑の行は共通の営業時間（9:00–18:00）です。',
    overlapBadge: '9–18時 重複',
    windowCol: '時間帯',
    bestForMeetings: '会議に最適'
  }
};

// ── CityDifference ──
export interface CityDiffUi {
  ariaLabel: string;
  eyebrow: string;
  sameTimeSummary: (nameA: string, nameB: string) => string;
  aheadSummary: (nameA: string, nameB: string, dur: string) => string;
  behindSummary: (nameA: string, nameB: string, dur: string) => string;
  originLabel: string;
  selectFirstAria: string;
  destLabel: string;
  selectSecondAria: string;
  swapCities: string;
  openInPlanner: string;
  timeDiffLabel: string;
  distanceLabel: string;
  estFlightLabel: string;
  flightSub: string;
  sharedWorkLabel: string;
  perDaySuffix: string;
  overlapSub: string;
  tableTitle: (nameA: string, nameB: string) => string;
  tableSubtitle: string;
  overlapBadge: (hours: number, hUnit: string) => string;
  statusCol: string;
  businessOverlap: string;
}

export const CITY_DIFF_UI: Record<LanguageCode, CityDiffUi> = {
  es: {
    ariaLabel: 'Diferencia Horaria entre Ciudades',
    eyebrow: 'Diferencia Horaria Ciudad ↔ Ciudad',
    sameTimeSummary: (a, b) => `${b} tiene la misma hora que ${a}`,
    aheadSummary: (a, b, dur) => `${b} va ${dur} por delante de ${a}`,
    behindSummary: (a, b, dur) => `${b} va ${dur} por detrás de ${a}`,
    originLabel: 'Ciudad A',
    selectFirstAria: 'Seleccionar primera ciudad',
    destLabel: 'Ciudad B',
    selectSecondAria: 'Seleccionar segunda ciudad',
    swapCities: 'Intercambiar ciudades',
    openInPlanner: 'Abrir en Planificador de Reuniones',
    timeDiffLabel: 'Diferencia Horaria',
    distanceLabel: 'Distancia Geodésica',
    estFlightLabel: 'Vuelo Directo Est.',
    flightSub: 'Crucero comercial (~840 km/h)',
    sharedWorkLabel: 'Horario Laboral Común',
    perDaySuffix: 'día',
    overlapSub: 'Cruce entre 9:00 y 18:00',
    tableTitle: (a, b) => `Tabla 24 horas: ${a} y ${b}`,
    tableSubtitle: 'La hora actual está en azul. Las horas laborales compartidas (9:00–18:00) en verde.',
    overlapBadge: (hours, hUnit) => `${hours}${hUnit} en común`,
    statusCol: 'Estado',
    businessOverlap: 'Horario laboral'
  },
  en: {
    ariaLabel: 'City to City Time Difference',
    eyebrow: 'City-to-City Difference',
    sameTimeSummary: (a, b) => `${b} is in the same time zone as ${a}`,
    aheadSummary: (a, b, dur) => `${b} is ${dur} ahead of ${a}`,
    behindSummary: (a, b, dur) => `${b} is ${dur} behind ${a}`,
    originLabel: 'Origin City',
    selectFirstAria: 'Select first city',
    destLabel: 'Destination City',
    selectSecondAria: 'Select second city',
    swapCities: 'Swap cities',
    openInPlanner: 'Open in Meeting Planner',
    timeDiffLabel: 'Time Difference',
    distanceLabel: 'Great-Circle Distance',
    estFlightLabel: 'Est. Direct Flight',
    flightSub: 'Commercial cruise (~840 km/h)',
    sharedWorkLabel: 'Shared Work Hours',
    perDaySuffix: 'day',
    overlapSub: 'Overlap between 9:00 and 18:00',
    tableTitle: (a, b) => `24-Hour Comparison: ${a} & ${b}`,
    tableSubtitle: 'Current hour is highlighted in blue. Shared business hours (9:00–18:00) in green.',
    overlapBadge: (hours, hUnit) => `${hours}${hUnit} overlap`,
    statusCol: 'Status',
    businessOverlap: 'Business overlap'
  },
  zh: {
    ariaLabel: '城市间时差对比',
    eyebrow: '城市 ↔ 城市时差',
    sameTimeSummary: (a, b) => `${b} 与 ${a} 处于同一时区`,
    aheadSummary: (a, b, dur) => `${b} 比 ${a} 快 ${dur}`,
    behindSummary: (a, b, dur) => `${b} 比 ${a} 慢 ${dur}`,
    originLabel: '出发城市',
    selectFirstAria: '选择第一个城市',
    destLabel: '目标城市',
    selectSecondAria: '选择第二个城市',
    swapCities: '互换城市',
    openInPlanner: '在会议计划中打开',
    timeDiffLabel: '时差',
    distanceLabel: '大圆距离',
    estFlightLabel: '预计直飞时间',
    flightSub: '民航巡航 (~840 公里/时)',
    sharedWorkLabel: '共同工作时间',
    perDaySuffix: '天',
    overlapSub: '9:00 至 18:00 之间的重叠',
    tableTitle: (a, b) => `24 小时对比：${a} 与 ${b}`,
    tableSubtitle: '当前小时以蓝色高亮显示，共同工作时间（9:00–18:00）以绿色显示。',
    overlapBadge: (hours, hUnit) => `重叠 ${hours}${hUnit}`,
    statusCol: '状态',
    businessOverlap: '工作重叠'
  },
  hi: {
    ariaLabel: 'शहर से शहर समय अंतर',
    eyebrow: 'शहर-दर-शहर समय अंतर',
    sameTimeSummary: (a, b) => `${b} और ${a} एक ही समय क्षेत्र में हैं`,
    aheadSummary: (a, b, dur) => `${b}, ${a} से ${dur} आगे है`,
    behindSummary: (a, b, dur) => `${b}, ${a} से ${dur} पीछे है`,
    originLabel: 'प्रारंभिक शहर',
    selectFirstAria: 'पहला शहर चुनें',
    destLabel: 'गंतव्य शहर',
    selectSecondAria: 'दूसरा शहर चुनें',
    swapCities: 'शहर बदलें',
    openInPlanner: 'मीटिंग प्लानर में खोलें',
    timeDiffLabel: 'समय का अंतर',
    distanceLabel: 'महान-वृत्त दूरी',
    estFlightLabel: 'अनुमानित सीधी उड़ान',
    flightSub: 'वाणिज्यिक क्रूज़ (~840 किमी/घं)',
    sharedWorkLabel: 'साझा कार्य घंटे',
    perDaySuffix: 'दिन',
    overlapSub: '9:00 और 18:00 के बीच ओवरलैप',
    tableTitle: (a, b) => `24-घंटे की तुलना: ${a} और ${b}`,
    tableSubtitle: 'वर्तमान घंटा नीले रंग में और साझा कार्य समय (9:00–18:00) हरे रंग में दिखाया गया है।',
    overlapBadge: (hours, hUnit) => `${hours}${hUnit} ओवरलैप`,
    statusCol: 'स्थिति',
    businessOverlap: 'कार्य समय मिलान'
  },
  ar: {
    ariaLabel: 'فارق التوقيت بين المدن',
    eyebrow: 'فارق التوقيت بين مدينتين',
    sameTimeSummary: (a, b) => `${b} في نفس المنطقة الزمنية مع ${a}`,
    aheadSummary: (a, b, dur) => `${b} متقدمة على ${a} بمقدار ${dur}`,
    behindSummary: (a, b, dur) => `${b} متأخرة عن ${a} بمقدار ${dur}`,
    originLabel: 'مدينة الانطلاق',
    selectFirstAria: 'اختر المدينة الأولى',
    destLabel: 'مدينة الوجهة',
    selectSecondAria: 'اختر المدينة الثانية',
    swapCities: 'تبديل المدن',
    openInPlanner: 'فتح في مخطط الاجتماعات',
    timeDiffLabel: 'فارق التوقيت',
    distanceLabel: 'المسافة الجيوديسية',
    estFlightLabel: 'مدة الطيران المباشر المقدّرة',
    flightSub: 'سرعة طيران تجارية (~840 كم/س)',
    sharedWorkLabel: 'ساعات العمل المشتركة',
    perDaySuffix: 'يوم',
    overlapSub: 'التداخل بين 9:00 و 18:00',
    tableTitle: (a, b) => `مقارنة 24 ساعة: ${a} و ${b}`,
    tableSubtitle: 'الساعة الحالية مميزة بالأزرق، وساعات العمل المشتركة (9:00–18:00) بالأخضر.',
    overlapBadge: (hours, hUnit) => `تداخل ${hours}${hUnit}`,
    statusCol: 'الحالة',
    businessOverlap: 'ساعات العمل'
  },
  fr: {
    ariaLabel: 'Décalage Horaire entre Villes',
    eyebrow: 'Comparaison Ville ↔ Ville',
    sameTimeSummary: (a, b) => `${b} est dans le même fuseau horaire que ${a}`,
    aheadSummary: (a, b, dur) => `${b} a ${dur} d’avance sur ${a}`,
    behindSummary: (a, b, dur) => `${b} a ${dur} de retard sur ${a}`,
    originLabel: 'Ville d’origine',
    selectFirstAria: 'Sélectionner la première ville',
    destLabel: 'Ville de destination',
    selectSecondAria: 'Sélectionner la deuxième ville',
    swapCities: 'Intervertir les villes',
    openInPlanner: 'Ouvrir dans le Planificateur de Réunions',
    timeDiffLabel: 'Décalage horaire',
    distanceLabel: 'Distance orthodromique',
    estFlightLabel: 'Vol direct est.',
    flightSub: 'Croisière commerciale (~840 km/h)',
    sharedWorkLabel: 'Heures de travail communes',
    perDaySuffix: 'jour',
    overlapSub: 'Chevauchement entre 9h00 et 18h00',
    tableTitle: (a, b) => `Comparaison 24 heures : ${a} et ${b}`,
    tableSubtitle: 'L’heure actuelle est surlignée en bleu. Les heures ouvrables communes (9h00–18h00) sont en vert.',
    overlapBadge: (hours, hUnit) => `${hours}${hUnit} en commun`,
    statusCol: 'Statut',
    businessOverlap: 'Heures de bureau'
  },
  bn: {
    ariaLabel: 'শহর থেকে শহরের সময়ের পার্থক্য',
    eyebrow: 'শহর ↔ শহরের সময়ের ব্যবধান',
    sameTimeSummary: (a, b) => `${b} এবং ${a} একই সময় অঞ্চলে অবস্থিত`,
    aheadSummary: (a, b, dur) => `${b}, ${a}-এর চেয়ে ${dur} এগিয়ে`,
    behindSummary: (a, b, dur) => `${b}, ${a}-এর চেয়ে ${dur} পিছিয়ে`,
    originLabel: 'উৎস শহর',
    selectFirstAria: 'প্রথম শহর নির্বাচন করুন',
    destLabel: 'গন্তব্য শহর',
    selectSecondAria: 'দ্বিতীয় শহর নির্বাচন করুন',
    swapCities: 'শহর অদলবদল করুন',
    openInPlanner: 'মিটিং প্ল্যানারে খুলুন',
    timeDiffLabel: 'সময়ের পার্থক্য',
    distanceLabel: 'সরলরৈখিক দূরত্ব',
    estFlightLabel: 'আনুমানিক সরাসরি ফ্লাইট',
    flightSub: 'বাণিজ্যিক গতি (~840 কিমি/ঘ)',
    sharedWorkLabel: 'যৌথ কর্মঘণ্টা',
    perDaySuffix: 'দিন',
    overlapSub: '9:00 থেকে 18:00-এর মধ্যে মিল',
    tableTitle: (a, b) => `২৪ ঘণ্টার তুলনা: ${a} ও ${b}`,
    tableSubtitle: 'বর্তমান ঘণ্টা নীল রঙে এবং যৌথ কর্মঘণ্টা (9:00–18:00) সবুজ রঙে চিহ্নিত।',
    overlapBadge: (hours, hUnit) => `${hours}${hUnit} মিল`,
    statusCol: 'অবস্থা',
    businessOverlap: 'অফিস সময়'
  },
  pt: {
    ariaLabel: 'Diferença de Horário entre Cidades',
    eyebrow: 'Diferença Cidade ↔ Cidade',
    sameTimeSummary: (a, b) => `${b} está no mesmo fuso horário que ${a}`,
    aheadSummary: (a, b, dur) => `${b} está ${dur} à frente de ${a}`,
    behindSummary: (a, b, dur) => `${b} está ${dur} atrás de ${a}`,
    originLabel: 'Cidade de origem',
    selectFirstAria: 'Selecionar primeira cidade',
    destLabel: 'Cidade de destino',
    selectSecondAria: 'Selecionar segunda cidade',
    swapCities: 'Inverter cidades',
    openInPlanner: 'Abrir no Planejador de Reuniões',
    timeDiffLabel: 'Diferença horária',
    distanceLabel: 'Distância geodésica',
    estFlightLabel: 'Voo direto est.',
    flightSub: 'Cruzeiro comercial (~840 km/h)',
    sharedWorkLabel: 'Horário comercial comum',
    perDaySuffix: 'dia',
    overlapSub: 'Sobreposição entre 9:00 e 18:00',
    tableTitle: (a, b) => `Comparação 24 horas: ${a} e ${b}`,
    tableSubtitle: 'A hora atual está em azul. O horário comercial compartilhado (9:00–18:00) está em verde.',
    overlapBadge: (hours, hUnit) => `${hours}${hUnit} em comum`,
    statusCol: 'Status',
    businessOverlap: 'Horário comercial'
  },
  ru: {
    ariaLabel: 'Разница во времени между городами',
    eyebrow: 'Разница времени: Город ↔ Город',
    sameTimeSummary: (a, b) => `${b} находится в том же часовом поясе, что и ${a}`,
    aheadSummary: (a, b, dur) => `${b} опережает ${a} на ${dur}`,
    behindSummary: (a, b, dur) => `${b} отстаёт от ${a} на ${dur}`,
    originLabel: 'Город отправления',
    selectFirstAria: 'Выбрать первый город',
    destLabel: 'Город назначения',
    selectSecondAria: 'Выбрать второй город',
    swapCities: 'Поменять города местами',
    openInPlanner: 'Открыть в планировщике встреч',
    timeDiffLabel: 'Разница во времени',
    distanceLabel: 'Расстояние по дуге',
    estFlightLabel: 'Расч. прямой перелёт',
    flightSub: 'Крейсерская скорость (~840 км/ч)',
    sharedWorkLabel: 'Общие рабочие часы',
    perDaySuffix: 'день',
    overlapSub: 'Пересечение с 9:00 до 18:00',
    tableTitle: (a, b) => `24-часовое сравнение: ${a} и ${b}`,
    tableSubtitle: 'Текущий час выделен синим, общие рабочие часы (9:00–18:00) — зелёным.',
    overlapBadge: (hours, hUnit) => `${hours}${hUnit} пересечение`,
    statusCol: 'Статус',
    businessOverlap: 'Рабочие часы'
  },
  ja: {
    ariaLabel: '都市間の時差計算',
    eyebrow: '都市 ↔ 都市の時差',
    sameTimeSummary: (a, b) => `${b}は${a}と同じタイムゾーンです`,
    aheadSummary: (a, b, dur) => `${b}は${a}より ${dur} 進んでいます`,
    behindSummary: (a, b, dur) => `${b}は${a}より ${dur} 遅れています`,
    originLabel: '基準都市',
    selectFirstAria: '1つ目の都市を選択',
    destLabel: '比較都市',
    selectSecondAria: '2つ目の都市を選択',
    swapCities: '都市を入れ替える',
    openInPlanner: 'ミーティングプランナーで開く',
    timeDiffLabel: '時差',
    distanceLabel: '大圏距離',
    estFlightLabel: '直行便の推定時間',
    flightSub: '民間機巡航速度 (~840 km/h)',
    sharedWorkLabel: '共通の営業時間',
    perDaySuffix: '日',
    overlapSub: '9:00〜18:00の重複時間',
    tableTitle: (a, b) => `24時間比較：${a} と ${b}`,
    tableSubtitle: '現在時刻は青、共通の営業時間（9:00–18:00）は緑で表示されます。',
    overlapBadge: (hours, hUnit) => `${hours}${hUnit}重複`,
    statusCol: 'ステータス',
    businessOverlap: '営業時間重複'
  }
};

// ── DstTracker ──
export interface DstTrackerUi {
  ariaLabel: string;
  eyebrow: string;
  title: (cityName: string) => string;
  subtitle: string;
  selectLabel: string;
  dstActiveBadge: string;
  standardTimeBadge: string;
  noDstBadge: string;
  springForward: (mins: number, minUnit: string) => string;
  fallBack: (mins: number, minUnit: string) => string;
  countdownUnits: { days: string; hours: string; min: string; sec: string };
  noDstHeading: (cityName: string, countryName: string) => string;
  noDstBody: (offsetStr: string) => string;
  usEuGapTitle: string;
  usEuGapBody: (usDate: string, euDate: string, gapDays: number) => string;
  upcomingTitle: string;
  colCityRegion: string;
  colCurrentOffset: string;
  colNextChange: string;
  colAdjustment: string;
  noneFixed: string;
  fixedBadge: string;
}

export const DST_TRACKER_UI: Record<LanguageCode, DstTrackerUi> = {
  es: {
    ariaLabel: 'Detector de Cambio de Hora (DST)',
    eyebrow: 'Detector de Cambio de Hora (DST)',
    title: (city) => `Cambio de hora en ${city}`,
    subtitle: 'Descubre al instante si un país cambia la hora, la fecha exacta en que se adelanta o atrasa el reloj y la cuenta regresiva en vivo.',
    selectLabel: 'Seleccionar ciudad o país',
    dstActiveBadge: 'Horario de Verano Activo',
    standardTimeBadge: 'Horario Estándar (Invierno)',
    noDstBadge: 'Sin cambio de hora',
    springForward: (mins, u) => `Los relojes se adelantan +${mins} ${u}`,
    fallBack: (mins, u) => `Los relojes se atrasan -${mins} ${u}`,
    countdownUnits: { days: 'Días', hours: 'Horas', min: 'Min', sec: 'Seg' },
    noDstHeading: (city, country) => `${city} (${country}) no aplica cambio de hora`,
    noDstBody: (off) => `El reloj se mantiene fijo en ${off} durante todo el año. Ten en cuenta que la diferencia horaria con países que sí usan DST (como EE. UU. o Europa) cambia dos veces al año.`,
    usEuGapTitle: 'Alerta de desfase EE. UU. vs. Europa:',
    usEuGapBody: (usD, euD, days) => `EE. UU. cambia la hora el ${usD} y Europa el ${euD} (${days} días de diferencia). Durante esas semanas, las reuniones entre América y Europa se desplazan 1 hora.`,
    upcomingTitle: 'Próximos cambios de hora en el mundo',
    colCityRegion: 'Ciudad / Región',
    colCurrentOffset: 'UTC Actual',
    colNextChange: 'Próximo cambio',
    colAdjustment: 'Ajuste',
    noneFixed: 'Sin cambio (fijo)',
    fixedBadge: 'Fijo'
  },
  en: {
    ariaLabel: 'Daylight Saving Time Tracker',
    eyebrow: 'DST & Clock Change Detector',
    title: (city) => `Daylight Saving Time in ${city}`,
    subtitle: 'Find out instantly whether a country observes Daylight Saving Time, when clocks move forward or back, and track the exact live countdown.',
    selectLabel: 'Select City or Country',
    dstActiveBadge: 'DST Active (Summer)',
    standardTimeBadge: 'Standard Time (Winter)',
    noDstBadge: 'No DST (Fixed Year-Round)',
    springForward: (mins, u) => `Clocks spring forward +${mins} ${u}`,
    fallBack: (mins, u) => `Clocks fall back -${mins} ${u}`,
    countdownUnits: { days: 'Days', hours: 'Hours', min: 'Min', sec: 'Sec' },
    noDstHeading: (city, country) => `${city} (${country}) does not observe Daylight Saving Time`,
    noDstBody: (off) => `Clocks remain fixed at ${off} all year round. Note that time differences with countries that use DST (like the US or Europe) still shift twice a year.`,
    usEuGapTitle: 'US vs. Europe DST Gap Alert:',
    usEuGapBody: (usD, euD, days) => `The US changes clocks on ${usD} while Europe changes on ${euD} (${days} days apart). During those weeks, New York ↔ Madrid/London meetings shift by 1 hour.`,
    upcomingTitle: 'Upcoming Global Clock Changes',
    colCityRegion: 'City / Region',
    colCurrentOffset: 'Current Offset',
    colNextChange: 'Next Change',
    colAdjustment: 'Adjustment',
    noneFixed: 'None (fixed)',
    fixedBadge: 'Fixed'
  },
  zh: {
    ariaLabel: '夏令时 (DST) 追踪器',
    eyebrow: 'DST 与时钟切换检测器',
    title: (city) => `${city} 的夏令时状态`,
    subtitle: '即时查询国家或地区是否实行夏令时 (DST)、调表拨快或拨慢的确切日期及实时倒计时。',
    selectLabel: '选择城市或国家',
    dstActiveBadge: '夏令时生效中',
    standardTimeBadge: '标准时间（冬季）',
    noDstBadge: '无夏令时（全年固定）',
    springForward: (mins, u) => `时钟将拨快 +${mins} ${u}`,
    fallBack: (mins, u) => `时钟将拨慢 -${mins} ${u}`,
    countdownUnits: { days: '天', hours: '小时', min: '分', sec: '秒' },
    noDstHeading: (city, country) => `${city}（${country}）不实行夏令时`,
    noDstBody: (off) => `该地区全年保持 ${off} 固定偏移。请注意，与实行夏令时的国家或地区（如美国或欧洲）之间的时差每年仍会变化两次。`,
    usEuGapTitle: '美国与欧洲 DST 错峰提醒：',
    usEuGapBody: (usD, euD, days) => `美国将于 ${usD} 调表，而欧洲将于 ${euD} 调表（相差 ${days} 天）。在此期间，美洲与欧洲之间的会议时间将临时偏移 1 小时。`,
    upcomingTitle: '全球即将到来的调表时间',
    colCityRegion: '城市 / 地区',
    colCurrentOffset: '当前偏移',
    colNextChange: '下次调整',
    colAdjustment: '调整幅度',
    noneFixed: '无调整（固定）',
    fixedBadge: '固定'
  },
  hi: {
    ariaLabel: 'डेलाइट सेविंग टाइम (DST) ट्रैकर',
    eyebrow: 'DST और घड़ी परिवर्तन डिटेक्टर',
    title: (city) => `${city} में डेलाइट सेविंग टाइम`,
    subtitle: 'तुरंत जानें कि कोई देश DST का पालन करता है या नहीं, घड़ियाँ कब आगे या पीछे होती हैं, और सटीक लाइव उलटी गिनती देखें।',
    selectLabel: 'शहर या देश चुनें',
    dstActiveBadge: 'DST सक्रिय (ग्रीष्म)',
    standardTimeBadge: 'मानक समय (शीत)',
    noDstBadge: 'कोई DST नहीं (साल भर स्थिर)',
    springForward: (mins, u) => `घड़ियाँ +${mins} ${u} आगे बढ़ेंगी`,
    fallBack: (mins, u) => `घड़ियाँ -${mins} ${u} पीछे होंगी`,
    countdownUnits: { days: 'दिन', hours: 'घंटे', min: 'मि', sec: 'से' },
    noDstHeading: (city, country) => `${city} (${country}) डेलाइट सेविंग टाइम लागू नहीं करता`,
    noDstBody: (off) => `पूरे वर्ष समय ${off} पर स्थिर रहता है। ध्यान दें कि DST का उपयोग करने वाले देशों (जैसे अमेरिका या यूरोप) के साथ समय अंतर साल में दो बार बदलता है।`,
    usEuGapTitle: 'अमेरिका बनाम यूरोप DST अंतर चेतावनी:',
    usEuGapBody: (usD, euD, days) => `अमेरिका ${usD} को घड़ी बदलता है जबकि यूरोप ${euD} को बदलता है (${days} दिनों का अंतर)। इन हफ्तों में अमेरिका ↔ यूरोप मीटिंग 1 घंटा खिसक जाती हैं।`,
    upcomingTitle: 'आगामी वैश्विक घड़ी परिवर्तन',
    colCityRegion: 'शहर / क्षेत्र',
    colCurrentOffset: 'वर्तमान ऑफसेट',
    colNextChange: 'अगला बदलाव',
    colAdjustment: 'समायोजन',
    noneFixed: 'कोई नहीं (स्थिर)',
    fixedBadge: 'स्थिर'
  },
  ar: {
    ariaLabel: 'متتبع التوقيت الصيفي (DST)',
    eyebrow: 'كاشف التوقيت الصيفي وتغيير الساعة',
    title: (city) => `التوقيت الصيفي في ${city}`,
    subtitle: 'اكتشف فوراً ما إذا كانت الدولة تطبق التوقيت الصيفي (DST)، وموعد تقديم الساعة أو تأخيرها مع عدّ تنازلي مباشر.',
    selectLabel: 'اختر مدينة أو دولة',
    dstActiveBadge: 'التوقيت الصيفي نشط',
    standardTimeBadge: 'التوقيت القياسي (الشتوي)',
    noDstBadge: 'بدون توقيت صيفي (ثابت طوال العام)',
    springForward: (mins, u) => `تُقدَّم الساعة +${mins} ${u}`,
    fallBack: (mins, u) => `تُؤخَّر الساعة -${mins} ${u}`,
    countdownUnits: { days: 'أيام', hours: 'ساعات', min: 'د', sec: 'ث' },
    noDstHeading: (city, country) => `${city} (${country}) لا تطبق التوقيت الصيفي`,
    noDstBody: (off) => `تبقى الساعة ثابتة على ${off} طوال العام. يُلاحظ أن فارق التوقيت مع الدول التي تستخدم DST (مثل الولايات المتحدة وأوروبا) يتغير مرتين سنوياً.`,
    usEuGapTitle: 'تنبيه فجوة التوقيت الصيفي بين أمريكا وأوروبا:',
    usEuGapBody: (usD, euD, days) => `تغيّر الولايات المتحدة الساعة في ${usD} بينما تغيّرها أوروبا في ${euD} (بفارق ${days} يوماً). خلال هذه الأسابيع يتزحزح فارق الاجتماعات بمقدار ساعة واحدة.`,
    upcomingTitle: 'التغييرات العالمية القادمة للساعة',
    colCityRegion: 'المدينة / المنطقة',
    colCurrentOffset: 'الإزاحة الحالية',
    colNextChange: 'التغيير القادم',
    colAdjustment: 'التعديل',
    noneFixed: 'لا يوجد (ثابت)',
    fixedBadge: 'ثابت'
  },
  fr: {
    ariaLabel: 'Suivi de l’Heure d’Été (DST)',
    eyebrow: 'Détecteur de Changement d’Heure (DST)',
    title: (city) => `Changement d’heure à ${city}`,
    subtitle: 'Vérifiez instantanément si un pays applique l’heure d’été, la date exacte du passage à l’heure d’été ou d’hiver et le compte à rebours en direct.',
    selectLabel: 'Sélectionner une ville ou un pays',
    dstActiveBadge: 'Heure d’été active',
    standardTimeBadge: 'Heure standard (Hiver)',
    noDstBadge: 'Pas de DST (Fixe toute l’année)',
    springForward: (mins, u) => `Les horloges avancent de +${mins} ${u}`,
    fallBack: (mins, u) => `Les horloges reculent de -${mins} ${u}`,
    countdownUnits: { days: 'Jours', hours: 'Heures', min: 'Min', sec: 'Sec' },
    noDstHeading: (city, country) => `${city} (${country}) n’applique pas l’heure d’été`,
    noDstBody: (off) => `L’heure reste fixe à ${off} toute l’année. Notez que le décalage avec les pays pratiquant le DST (comme les États-Unis ou l’Europe) varie tout de même deux fois par an.`,
    usEuGapTitle: 'Alerte décalage DST États-Unis vs Europe :',
    usEuGapBody: (usD, euD, days) => `Les États-Unis changent d’heure le ${usD} et l’Europe le ${euD} (${days} jours d’écart). Durant ces semaines, les réunions Amérique ↔ Europe se décalent d’une heure.`,
    upcomingTitle: 'Prochains changements d’heure dans le monde',
    colCityRegion: 'Ville / Région',
    colCurrentOffset: 'Décalage actuel',
    colNextChange: 'Prochain changement',
    colAdjustment: 'Ajustement',
    noneFixed: 'Aucun (fixe)',
    fixedBadge: 'Fixe'
  },
  bn: {
    ariaLabel: 'ডেলাইট সেভিং টাইম (DST) ট্র্যাকার',
    eyebrow: 'DST ও ঘড়ি পরিবর্তন ডিটেক্টর',
    title: (city) => `${city}-এ ডেলাইট সেভিং টাইম`,
    subtitle: 'কোনো দেশে DST প্রযোজ্য কি না, ঘড়ি কখন এগিয়ে বা পিছিয়ে দেওয়া হয় এবং সরাসরি কাউন্টডাউন তাৎক্ষণিকভাবে জানুন।',
    selectLabel: 'শহর বা দেশ নির্বাচন করুন',
    dstActiveBadge: 'DST সক্রিয় (গ্রীষ্ম)',
    standardTimeBadge: 'মান সময় (শীত)',
    noDstBadge: 'DST নেই (সারা বছর স্থির)',
    springForward: (mins, u) => `ঘড়ি +${mins} ${u} এগিয়ে যাবে`,
    fallBack: (mins, u) => `ঘড়ি -${mins} ${u} পিছিয়ে যাবে`,
    countdownUnits: { days: 'দিন', hours: 'ঘণ্টা', min: 'মি', sec: 'সে' },
    noDstHeading: (city, country) => `${city} (${country}) ডেলাইট সেভিং টাইম অনুসরণ করে না`,
    noDstBody: (off) => `সারা বছর সময় ${off}-এ স্থির থাকে। তবে DST ব্যবহারকারী দেশগুলোর (যেমন যুক্তরাষ্ট্র বা ইউরোপ) সাথে সময়ের পার্থক্য বছরে দুবার পরিবর্তিত হয়।`,
    usEuGapTitle: 'যুক্তরাষ্ট্র বনাম ইউরোপ DST ব্যবধান সতর্কতা:',
    usEuGapBody: (usD, euD, days) => `যুক্তরাষ্ট্র ${usD} তারিখে ঘড়ি বদলায় এবং ইউরোপ ${euD} তারিখে বদলায় (${days} দিনের ব্যবধান)। এই সপ্তাহগুলোতে দুই অঞ্চলের মিটিং ১ ঘণ্টা সরে যায়।`,
    upcomingTitle: 'আসন্ন বৈশ্বিক ঘড়ি পরিবর্তন',
    colCityRegion: 'শহর / অঞ্চল',
    colCurrentOffset: 'বর্তমান অফসেট',
    colNextChange: 'পরবর্তী পরিবর্তন',
    colAdjustment: 'সমন্বয়',
    noneFixed: 'নেই (স্থির)',
    fixedBadge: 'স্থির'
  },
  pt: {
    ariaLabel: 'Rastreador de Horário de Verão (DST)',
    eyebrow: 'Detector de Mudança de Hora (DST)',
    title: (city) => `Horário de Verão em ${city}`,
    subtitle: 'Descubra na hora se um país adota horário de verão, quando os relógios avançam ou atrasam e acompanhe a contagem regressiva ao vivo.',
    selectLabel: 'Selecionar cidade ou país',
    dstActiveBadge: 'Horário de Verão Ativo',
    standardTimeBadge: 'Horário Padrão (Inverno)',
    noDstBadge: 'Sem DST (Fixo o ano todo)',
    springForward: (mins, u) => `Os relógios avançam +${mins} ${u}`,
    fallBack: (mins, u) => `Os relógios atrasam -${mins} ${u}`,
    countdownUnits: { days: 'Dias', hours: 'Horas', min: 'Min', sec: 'Seg' },
    noDstHeading: (city, country) => `${city} (${country}) não adota horário de verão`,
    noDstBody: (off) => `O relógio permanece fixo em ${off} durante todo o ano. Note que a diferença com países que usam DST (como EUA ou Europa) ainda muda duas vezes por ano.`,
    usEuGapTitle: 'Alerta de defasagem EUA vs. Europa:',
    usEuGapBody: (usD, euD, days) => `Os EUA mudam o relógio em ${usD} e a Europa em ${euD} (${days} dias de diferença). Nessas semanas, reuniões entre América e Europa deslocam-se em 1 hora.`,
    upcomingTitle: 'Próximas mudanças de horário no mundo',
    colCityRegion: 'Cidade / Região',
    colCurrentOffset: 'UTC Atual',
    colNextChange: 'Próxima mudança',
    colAdjustment: 'Ajuste',
    noneFixed: 'Sem mudança (fixo)',
    fixedBadge: 'Fixo'
  },
  ru: {
    ariaLabel: 'Трекер летнего времени (DST)',
    eyebrow: 'Детектор перевода часов (DST)',
    title: (city) => `Летнее время в городе ${city}`,
    subtitle: 'Узнайте мгновенно, действует ли в стране летнее время, когда переводят часы вперёд или назад, и следите за точным обратным отсчётом.',
    selectLabel: 'Выберите город или страну',
    dstActiveBadge: 'Летнее время активно',
    standardTimeBadge: 'Стандартное время (Зима)',
    noDstBadge: 'Без DST (круглый год)',
    springForward: (mins, u) => `Часы переводятся вперёд на +${mins} ${u}`,
    fallBack: (mins, u) => `Часы переводятся назад на -${mins} ${u}`,
    countdownUnits: { days: 'Дни', hours: 'Часы', min: 'Мин', sec: 'Сек' },
    noDstHeading: (city, country) => `${city} (${country}) не переходит на летнее время`,
    noDstBody: (off) => `Часы остаются фиксированными на ${off} круглый год. Однако разница во времени со странами, использующими DST (США, Европа), меняется дважды в год.`,
    usEuGapTitle: 'Предупреждение о разрыве DST США и Европы:',
    usEuGapBody: (usD, euD, days) => `США переводят часы ${usD}, а Европа — ${euD} (разница ${days} дн.). В эти недели встречи между Америкой и Европой сдвигаются на 1 час.`,
    upcomingTitle: 'Предстоящие переводы часов в мире',
    colCityRegion: 'Город / Регион',
    colCurrentOffset: 'Текущее смещение',
    colNextChange: 'Следующий перевод',
    colAdjustment: 'Сдвиг',
    noneFixed: 'Нет (фиксир.)',
    fixedBadge: 'Фикс.'
  },
  ja: {
    ariaLabel: 'サマータイム (DST) トラッカー',
    eyebrow: 'サマータイム・時計切り替え検出',
    title: (city) => `${city} のサマータイム (DST)`,
    subtitle: '国・地域ごとのサマータイム有無、時計を進める・戻す正確な日時、リアルタイムのカウントダウンを即座に確認できます。',
    selectLabel: '都市または国を選択',
    dstActiveBadge: 'DST 適用中（夏時間）',
    standardTimeBadge: '標準時（冬時間）',
    noDstBadge: 'DST なし（通年固定）',
    springForward: (mins, u) => `時計が +${mins} ${u} 進みます`,
    fallBack: (mins, u) => `時計が -${mins} ${u} 戻ります`,
    countdownUnits: { days: '日', hours: '時間', min: '分', sec: '秒' },
    noDstHeading: (city, country) => `${city}（${country}）ではサマータイムを実施していません`,
    noDstBody: (off) => `年間を通して ${off} に固定されています。ただし、米国や欧州など DST を採用している地域との時差は年2回変動します。`,
    usEuGapTitle: '米国・欧州間の DST ズレ注意報：',
    usEuGapBody: (usD, euD, days) => `米国は ${usD} に、欧州は ${euD} に時計を切り替えます（${days} 日差）。この期間中、米欧間の会議時刻が1時間ずれます。`,
    upcomingTitle: '世界の今後の時計切り替え予定',
    colCityRegion: '都市 / 地域',
    colCurrentOffset: '現在の時差',
    colNextChange: '次回の切り替え',
    colAdjustment: '調整幅',
    noneFixed: 'なし（固定）',
    fixedBadge: '固定'
  }
};

// ── UnixConverter ──
export interface UnixConverterUi {
  ariaLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  currentEpochLabel: string;
  copyEpoch: string;
  unixInputLabel: string;
  useMs: string;
  humanDateLabel: string;
  relativePrefix: string;
  invalidEpoch: string;
  yourLocalTime: string;
  millisecondsLabel: string;
  discordTitle: string;
  discordSubtitle: string;
  copyCodeAria: (code: string) => string;
  unitLabels: {
    seconds: string;
    milliseconds: string;
    microseconds: string;
    nanoseconds: string;
  };
  discordLabels: {
    R: string;
    F: string;
    f: string;
    t: string;
    D: string;
    slack: string;
  };
}

export const UNIX_CONVERTER_UI: Record<LanguageCode, UnixConverterUi> = {
  es: {
    ariaLabel: 'Conversor de Unix Timestamp',
    eyebrow: 'Herramienta para Desarrolladores',
    title: 'Conversor Unix Timestamp / Epoch & ISO-8601',
    subtitle: 'Reloj Epoch en vivo con detección automática de segundos, milisegundos, microsegundos, ISO-8601, RFC 2822 y generador de etiquetas para Discord y Slack.',
    currentEpochLabel: 'Timestamp Unix Actual (Segundos)',
    copyEpoch: 'Copiar Epoch',
    unixInputLabel: 'Timestamp Unix (Auto-detección)',
    useMs: 'Usar ms',
    humanDateLabel: 'Fecha y Hora (Local)',
    relativePrefix: 'Relativo:',
    invalidEpoch: 'Introduce un timestamp Unix numérico válido',
    yourLocalTime: 'Tu Hora Local',
    millisecondsLabel: 'Milisegundos',
    discordTitle: 'Etiquetas Dinámicas para Discord y Slack',
    discordSubtitle: 'Pega estos códigos en Discord o Slack: cada persona verá automáticamente la fecha y hora en su propia zona horaria.',
    copyCodeAria: (code) => `Copiar ${code}`,
    unitLabels: {
      seconds: 'Segundos (10 dígitos)',
      milliseconds: 'Milisegundos (13 dígitos)',
      microseconds: 'Microsegundos (16 dígitos)',
      nanoseconds: 'Nanosegundos (19 dígitos)'
    },
    discordLabels: {
      R: 'Relativo',
      F: 'Fecha y hora completa',
      f: 'Fecha y hora corta',
      t: 'Hora corta',
      D: 'Fecha larga',
      slack: 'Formato Slack'
    }
  },
  en: {
    ariaLabel: 'Unix Timestamp Converter',
    eyebrow: 'Developer Precision Tool',
    title: 'Unix Timestamp & Epoch Converter',
    subtitle: 'Live Epoch clock with automatic detection for seconds, milliseconds, microseconds, ISO-8601, RFC 2822, and Discord/Slack dynamic timestamp tags.',
    currentEpochLabel: 'Current Unix Epoch Time (Seconds)',
    copyEpoch: 'Copy Epoch',
    unixInputLabel: 'Unix Timestamp (Auto-detect)',
    useMs: 'Use ms',
    humanDateLabel: 'Human Date & Time (Local)',
    relativePrefix: 'Relative:',
    invalidEpoch: 'Enter a valid numeric Unix timestamp',
    yourLocalTime: 'Your Local Time',
    millisecondsLabel: 'Milliseconds',
    discordTitle: 'Discord & Slack Dynamic Timestamps',
    discordSubtitle: 'Paste these snippets into Discord or Slack — every reader automatically sees the time in their own local timezone.',
    copyCodeAria: (code) => `Copy ${code}`,
    unitLabels: {
      seconds: 'Seconds (10 digits)',
      milliseconds: 'Milliseconds (13 digits)',
      microseconds: 'Microseconds (16 digits)',
      nanoseconds: 'Nanoseconds (19 digits)'
    },
    discordLabels: {
      R: 'Relative',
      F: 'Full Date & Time',
      f: 'Short Date & Time',
      t: 'Short Time',
      D: 'Long Date',
      slack: 'Slack Markup'
    }
  },
  zh: {
    ariaLabel: 'Unix 时间戳转换器',
    eyebrow: '开发者精度工具',
    title: 'Unix 时间戳与 Epoch 转换器',
    subtitle: '实时 Epoch 时钟，自动识别秒、毫秒、微秒、ISO-8601、RFC 2822，并生成 Discord/Slack 动态时间戳标签。',
    currentEpochLabel: '当前 Unix Epoch 时间（秒）',
    copyEpoch: '复制 Epoch',
    unixInputLabel: 'Unix 时间戳（自动识别）',
    useMs: '使用毫秒',
    humanDateLabel: '日期与时间（本地）',
    relativePrefix: '相对时间：',
    invalidEpoch: '请输入有效的数字型 Unix 时间戳',
    yourLocalTime: '您的本地时间',
    millisecondsLabel: '毫秒',
    discordTitle: 'Discord 与 Slack 动态时间戳',
    discordSubtitle: '将这些代码粘贴到 Discord 或 Slack 中，每位读者都会自动看到其本地时区的时间。',
    copyCodeAria: (code) => `复制 ${code}`,
    unitLabels: {
      seconds: '秒（10 位）',
      milliseconds: '毫秒（13 位）',
      microseconds: '微秒（16 位）',
      nanoseconds: '纳秒（19 位）'
    },
    discordLabels: {
      R: '相对时间',
      F: '完整日期和时间',
      f: '简短日期和时间',
      t: '简短时间',
      D: '长日期',
      slack: 'Slack 标记'
    }
  },
  hi: {
    ariaLabel: 'Unix टाइमस्टैम्प कनवर्टर',
    eyebrow: 'डेवलपर सटीकता उपकरण',
    title: 'Unix टाइमस्टैम्प और Epoch कनवर्टर',
    subtitle: 'सेकंड, मिलीसेकंड, माइक्रोसेकंड, ISO-8601, RFC 2822 और Discord/Slack डायनामिक टाइमस्टैम्प टैग की स्वचालित पहचान के साथ लाइव Epoch घड़ी।',
    currentEpochLabel: 'वर्तमान Unix Epoch समय (सेकंड)',
    copyEpoch: 'Epoch कॉपी करें',
    unixInputLabel: 'Unix टाइमस्टैम्प (स्वतः पहचान)',
    useMs: 'ms उपयोग करें',
    humanDateLabel: 'दिनांक और समय (स्थानीय)',
    relativePrefix: 'सापेक्ष:',
    invalidEpoch: 'एक मान्य संख्यात्मक Unix टाइमस्टैम्प दर्ज करें',
    yourLocalTime: 'आपका स्थानीय समय',
    millisecondsLabel: 'मिलीसेकंड',
    discordTitle: 'Discord और Slack डायनामिक टाइमस्टैम्प',
    discordSubtitle: 'इन्हें Discord या Slack में पेस्ट करें — हर पाठक को अपने स्थानीय समय क्षेत्र में समय दिखाई देगा।',
    copyCodeAria: (code) => `${code} कॉपी करें`,
    unitLabels: {
      seconds: 'सेकंड (10 अंक)',
      milliseconds: 'मिलीसेकंड (13 अंक)',
      microseconds: 'माइक्रोसेकंड (16 अंक)',
      nanoseconds: 'नैनोसेकंड (19 अंक)'
    },
    discordLabels: {
      R: 'सापेक्ष',
      F: 'पूरा दिनांक और समय',
      f: 'संक्षिप्त दिनांक और समय',
      t: 'संक्षिप्त समय',
      D: 'लंबा दिनांक',
      slack: 'Slack मार्कअप'
    }
  },
  ar: {
    ariaLabel: 'محول الطابع الزمني Unix',
    eyebrow: 'أداة دقيقة للمطورين',
    title: 'محول Unix Timestamp و Epoch',
    subtitle: 'ساعة Epoch مباشرة مع الكشف التلقائي للثواني والميلي ثانية والميكروثانية و ISO-8601 و RFC 2822 ووسوم التوقيت الديناميكية لـ Discord و Slack.',
    currentEpochLabel: 'وقت Unix Epoch الحالي (بالثواني)',
    copyEpoch: 'نسخ Epoch',
    unixInputLabel: 'طابع Unix الزمني (كشف تلقائي)',
    useMs: 'استخدام ms',
    humanDateLabel: 'التاريخ والوقت (المحلي)',
    relativePrefix: 'نسبياً:',
    invalidEpoch: 'أدخل طابع Unix رقمياً صالحاً',
    yourLocalTime: 'توقيتك المحلي',
    millisecondsLabel: 'الميلي ثانية',
    discordTitle: 'الطوابع الزمنية الديناميكية لـ Discord و Slack',
    discordSubtitle: 'الصق هذه الأكواد في Discord أو Slack — سيرى كل قارئ الوقت تلقائياً وفق منطقته الزمنية.',
    copyCodeAria: (code) => `نسخ ${code}`,
    unitLabels: {
      seconds: 'ثوانٍ (10 أرقام)',
      milliseconds: 'ميلي ثانية (13 رقماً)',
      microseconds: 'ميكروثانية (16 رقماً)',
      nanoseconds: 'نانوثانية (19 رقماً)'
    },
    discordLabels: {
      R: 'نسبي',
      F: 'التاريخ والوقت الكامل',
      f: 'التاريخ والوقت المختصر',
      t: 'الوقت المختصر',
      D: 'التاريخ الطويل',
      slack: 'تنسيق Slack'
    }
  },
  fr: {
    ariaLabel: 'Convertisseur de Timestamp Unix',
    eyebrow: 'Outil de Précision Développeur',
    title: 'Convertisseur Timestamp Unix & Epoch',
    subtitle: 'Horloge Epoch en direct avec détection automatique des secondes, millisecondes, microsecondes, ISO-8601, RFC 2822 et balises dynamiques Discord/Slack.',
    currentEpochLabel: 'Temps Epoch Unix Actuel (Secondes)',
    copyEpoch: 'Copier l’Epoch',
    unixInputLabel: 'Timestamp Unix (Détection auto)',
    useMs: 'Utiliser ms',
    humanDateLabel: 'Date et heure (Local)',
    relativePrefix: 'Relatif :',
    invalidEpoch: 'Entrez un timestamp Unix numérique valide',
    yourLocalTime: 'Votre Heure Locale',
    millisecondsLabel: 'Millisecondes',
    discordTitle: 'Horodatages Dynamiques Discord & Slack',
    discordSubtitle: 'Collez ces extraits dans Discord ou Slack — chaque lecteur verra automatiquement l’heure dans son propre fuseau.',
    copyCodeAria: (code) => `Copier ${code}`,
    unitLabels: {
      seconds: 'Secondes (10 chiffres)',
      milliseconds: 'Millisecondes (13 chiffres)',
      microseconds: 'Microsecondes (16 chiffres)',
      nanoseconds: 'Nanosecondes (19 chiffres)'
    },
    discordLabels: {
      R: 'Relatif',
      F: 'Date et heure complètes',
      f: 'Date et heure courtes',
      t: 'Heure courte',
      D: 'Date longue',
      slack: 'Balise Slack'
    }
  },
  bn: {
    ariaLabel: 'Unix টাইমস্ট্যাম্প কনভার্টার',
    eyebrow: 'ডেভেলপার প্রিসিশন টুল',
    title: 'Unix টাইমস্ট্যাম্প ও Epoch কনভার্টার',
    subtitle: 'সেকেন্ড, মিলিসেকেন্ড, মাইক্রোসেকেন্ড, ISO-8601, RFC 2822 স্বয়ংক্রিয় শনাক্তকরণ এবং Discord/Slack ডাইনামিক টাইমস্ট্যাম্প ট্যাগসহ লাইভ Epoch ঘড়ি।',
    currentEpochLabel: 'বর্তমান Unix Epoch সময় (সেকেন্ড)',
    copyEpoch: 'Epoch কপি করুন',
    unixInputLabel: 'Unix টাইমস্ট্যাম্প (স্বয়ংক্রিয় শনাক্ত)',
    useMs: 'ms ব্যবহার করুন',
    humanDateLabel: 'তারিখ ও সময় (স্থানীয়)',
    relativePrefix: 'আপেক্ষিক:',
    invalidEpoch: 'একটি বৈধ সংখ্যাসূচক Unix টাইমস্ট্যাম্প লিখুন',
    yourLocalTime: 'আপনার স্থানীয় সময়',
    millisecondsLabel: 'মিলিসেকেন্ড',
    discordTitle: 'Discord ও Slack ডাইনামিক টাইমস্ট্যাম্প',
    discordSubtitle: 'Discord বা Slack-এ এই কোডগুলো পেস্ট করুন — প্রত্যেকে স্বয়ংক্রিয়ভাবে নিজের স্থানীয় সময় অঞ্চলে সময় দেখবে।',
    copyCodeAria: (code) => `${code} কপি করুন`,
    unitLabels: {
      seconds: 'সেকেন্ড (10 অঙ্ক)',
      milliseconds: 'মিলিসেকেন্ড (13 অঙ্ক)',
      microseconds: 'মাইক্রোসেকেন্ড (16 অঙ্ক)',
      nanoseconds: 'ন্যানোসেকেন্ড (19 অঙ্ক)'
    },
    discordLabels: {
      R: 'আপেক্ষিক',
      F: 'পূর্ণ তারিখ ও সময়',
      f: 'সংক্ষিপ্ত তারিখ ও সময়',
      t: 'সংক্ষিপ্ত সময়',
      D: 'দীর্ঘ তারিখ',
      slack: 'Slack মার্কআপ'
    }
  },
  pt: {
    ariaLabel: 'Conversor de Timestamp Unix',
    eyebrow: 'Ferramenta de Precisão para Devs',
    title: 'Conversor Unix Timestamp & Epoch',
    subtitle: 'Relógio Epoch ao vivo com detecção automática de segundos, milissegundos, microssegundos, ISO-8601, RFC 2822 e tags dinâmicas para Discord e Slack.',
    currentEpochLabel: 'Unix Epoch Atual (Segundos)',
    copyEpoch: 'Copiar Epoch',
    unixInputLabel: 'Timestamp Unix (Detecção auto)',
    useMs: 'Usar ms',
    humanDateLabel: 'Data e Hora (Local)',
    relativePrefix: 'Relativo:',
    invalidEpoch: 'Digite um timestamp Unix numérico válido',
    yourLocalTime: 'Sua Hora Local',
    millisecondsLabel: 'Milissegundos',
    discordTitle: 'Timestamps Dinâmicos para Discord e Slack',
    discordSubtitle: 'Cole estes trechos no Discord ou Slack — cada leitor verá automaticamente o horário em seu próprio fuso.',
    copyCodeAria: (code) => `Copiar ${code}`,
    unitLabels: {
      seconds: 'Segundos (10 dígitos)',
      milliseconds: 'Milissegundos (13 dígitos)',
      microseconds: 'Microssegundos (16 dígitos)',
      nanoseconds: 'Nanossegundos (19 dígitos)'
    },
    discordLabels: {
      R: 'Relativo',
      F: 'Data e hora completas',
      f: 'Data e hora curtas',
      t: 'Hora curta',
      D: 'Data longa',
      slack: 'Formato Slack'
    }
  },
  ru: {
    ariaLabel: 'Конвертер Unix Timestamp',
    eyebrow: 'Точный инструмент для разработчиков',
    title: 'Конвертер Unix Timestamp и Epoch',
    subtitle: 'Живые часы Epoch с автоопределением секунд, миллисекунд, микросекунд, ISO-8601, RFC 2822 и генератором динамических меток для Discord и Slack.',
    currentEpochLabel: 'Текущий Unix Epoch (Секунды)',
    copyEpoch: 'Копировать Epoch',
    unixInputLabel: 'Unix Timestamp (Автоопределение)',
    useMs: 'Исп. мс',
    humanDateLabel: 'Дата и время (Местное)',
    relativePrefix: 'Относительно:',
    invalidEpoch: 'Введите корректную числовую метку Unix',
    yourLocalTime: 'Ваше местное время',
    millisecondsLabel: 'Миллисекунды',
    discordTitle: 'Динамические метки для Discord и Slack',
    discordSubtitle: 'Вставьте эти коды в Discord или Slack — каждый читатель увидит время в своём часовом поясе.',
    copyCodeAria: (code) => `Копировать ${code}`,
    unitLabels: {
      seconds: 'Секунды (10 цифр)',
      milliseconds: 'Миллисекунды (13 цифр)',
      microseconds: 'Микросекунды (16 цифр)',
      nanoseconds: 'Наносекунды (19 цифр)'
    },
    discordLabels: {
      R: 'Относительно',
      F: 'Полная дата и время',
      f: 'Краткая дата и время',
      t: 'Краткое время',
      D: 'Длинная дата',
      slack: 'Разметка Slack'
    }
  },
  ja: {
    ariaLabel: 'Unix タイムスタンプ変換ツール',
    eyebrow: '開発者向け高精度ツール',
    title: 'Unix タイムスタンプ ＆ Epoch 変換',
    subtitle: '秒・ミリ秒・マイクロ秒の自動判別、ISO-8601、RFC 2822、Discord / Slack 用動的タイムスタンプタグに対応したライブ Epoch クロック。',
    currentEpochLabel: '現在の Unix Epoch 時刻（秒）',
    copyEpoch: 'Epoch をコピー',
    unixInputLabel: 'Unix タイムスタンプ（自動判別）',
    useMs: 'ミリ秒を使用',
    humanDateLabel: '日時（ローカル時刻）',
    relativePrefix: '相対時間:',
    invalidEpoch: '有効な数値の Unix タイムスタンプを入力してください',
    yourLocalTime: 'ローカル時刻',
    millisecondsLabel: 'ミリ秒',
    discordTitle: 'Discord ＆ Slack 動的タイムスタンプ',
    discordSubtitle: 'Discord や Slack に貼り付けると、閲覧者それぞれの現地タイムゾーンで自動的に時刻が表示されます。',
    copyCodeAria: (code) => `${code} をコピー`,
    unitLabels: {
      seconds: '秒（10桁）',
      milliseconds: 'ミリ秒（13桁）',
      microseconds: 'マイクロ秒（16桁）',
      nanoseconds: 'ナノ秒（19桁）'
    },
    discordLabels: {
      R: '相対時間',
      F: '完全な日時',
      f: '短い日時',
      t: '短い時刻',
      D: '長い日付',
      slack: 'Slack マークアップ'
    }
  }
};

// ── Public Holiday Names across all 10 languages ──
export const HOLIDAY_NAME_TRANSLATIONS: Record<string, Record<LanguageCode, string>> = {
  "New Year's Day": {
    es: 'Año Nuevo',
    en: "New Year's Day",
    zh: '元旦',
    hi: 'नववर्ष दिवस',
    ar: 'رأس السنة الميلادية',
    fr: "Jour de l'An",
    bn: 'নববর্ষ',
    pt: 'Ano Novo',
    ru: 'Новый год',
    ja: '元日'
  },
  'Epiphany (Three Kings Day)': {
    es: 'Día de los Santos Reyes',
    en: 'Epiphany (Three Kings Day)',
    zh: '主显节（三王节）',
    hi: 'एपिफेनी (तीन राजाओं का दिन)',
    ar: 'عيد الغطاس (ملوك الشرق)',
    fr: 'Épiphanie (Rois Mages)',
    bn: 'এপিফ্যানি (তিন রাজার দিন)',
    pt: 'Epifania (Dia de Reis)',
    ru: 'Богоявление (День трёх королей)',
    ja: '公現祭（三王の日）'
  },
  'Our Lady of Altagracia': {
    es: 'Día de la Altagracia',
    en: 'Our Lady of Altagracia',
    zh: '阿尔塔格拉西亚圣母日',
    hi: 'अल्टाग्रासिया की हमारी देवी दिवस',
    ar: 'عيد سيدة ألتا غراسيا',
    fr: "Notre-Dame d'Altagracia",
    bn: 'আওয়ার লেডি অফ আলতাগ্রাসিয়া',
    pt: 'Nossa Senhora da Altagracia',
    ru: 'День Богоматери Альтаграсии',
    ja: 'アルタグラシアの聖母の日'
  },
  "Duarte's Day": {
    es: 'Día de Duarte',
    en: "Duarte's Day",
    zh: '杜阿尔特诞辰日',
    hi: 'दुआर्ते दिवस',
    ar: 'يوم دوارتي',
    fr: 'Jour de Duarte',
    bn: 'দুয়ার্তে দিবস',
    pt: 'Dia de Duarte',
    ru: 'День Дуарте',
    ja: 'ドゥアルテの日'
  },
  'Independence Day': {
    es: 'Día de la Independencia',
    en: 'Independence Day',
    zh: '独立日',
    hi: 'स्वतंत्रता दिवस',
    ar: 'عيد الاستقلال',
    fr: "Jour de l'Indépendance",
    bn: 'স্বাধীনতা দিবস',
    pt: 'Dia da Independência',
    ru: 'День независимости',
    ja: '独立記念日'
  },
  'Good Friday': {
    es: 'Viernes Santo',
    en: 'Good Friday',
    zh: '耶稣受难日',
    hi: 'गुड फ्राइडे',
    ar: 'الجمعة العظيمة',
    fr: 'Vendredi saint',
    bn: 'গুড ফ্রাইডে',
    pt: 'Sexta-feira Santa',
    ru: 'Страстная пятница',
    ja: '聖金曜日'
  },
  'Labor Day': {
    es: 'Día del Trabajo',
    en: 'Labor Day',
    zh: '劳动节',
    hi: 'श्रमिक दिवस',
    ar: 'عيد العمال',
    fr: 'Fête du Travail',
    bn: 'শ্রম দিবস',
    pt: 'Dia do Trabalho',
    ru: 'День труда',
    ja: 'メーデー（労働の日）'
  },
  'Corpus Christi': {
    es: 'Corpus Christi',
    en: 'Corpus Christi',
    zh: '基督圣体节',
    hi: 'कॉर्पस क्रिस्टी',
    ar: 'عيد القربان المقدس',
    fr: 'Fête-Dieu (Corpus Christi)',
    bn: 'কর্পাস ক্রিস্টি',
    pt: 'Corpus Christi',
    ru: 'Праздник Тела и Крови Христовых',
    ja: '聖体祭'
  },
  'Restoration Day': {
    es: 'Día de la Restauración',
    en: 'Restoration Day',
    zh: '复国纪念日',
    hi: 'पुनर्स्थापना दिवस',
    ar: 'يوم الاستعادة',
    fr: 'Jour de la Restauration',
    bn: 'পুনরুদ্ধার দিবস',
    pt: 'Dia da Restauração',
    ru: 'День реставрации',
    ja: '独立回復記念日'
  },
  'Our Lady of Las Mercedes': {
    es: 'Día de las Mercedes',
    en: 'Our Lady of Las Mercedes',
    zh: '慈悲圣母日',
    hi: 'लास मर्सेडीज की हमारी देवी दिवस',
    ar: 'عيد سيدة لاس مرسيدس',
    fr: 'Notre-Dame de Las Mercedes',
    bn: 'আওয়ার লেডি অফ লাস মার্সেদেস',
    pt: 'Nossa Senhora das Mercês',
    ru: 'День Богоматери Лас-Мерседес',
    ja: 'ラス・メルセデスの聖母の日'
  },
  'Constitution Day': {
    es: 'Día de la Constitución',
    en: 'Constitution Day',
    zh: '宪法日',
    hi: 'संविधान दिवस',
    ar: 'يوم الدستور',
    fr: 'Jour de la Constitution',
    bn: 'সংবিধান দিবস',
    pt: 'Dia da Constituição',
    ru: 'День Конституции',
    ja: '憲法記念日'
  },
  'Christmas Day': {
    es: 'Día de Navidad',
    en: 'Christmas Day',
    zh: '圣诞节',
    hi: 'क्रिसमस दिवस',
    ar: 'عيد الميلاد',
    fr: 'Noël',
    bn: 'বড়দিন',
    pt: 'Natal',
    ru: 'Рождество',
    ja: 'クリスマス'
  },
  'Martin Luther King Jr. Day': {
    es: 'Día de Martin Luther King Jr.',
    en: 'Martin Luther King Jr. Day',
    zh: '马丁·路德·金纪念日',
    hi: 'मार्टिन लूथर किंग जूनियर दिवस',
    ar: 'يوم مارتن لوثر كينغ جونيور',
    fr: 'Jour de Martin Luther King Jr.',
    bn: 'মার্টিন লুথার কিং জুনিয়র দিবস',
    pt: 'Dia de Martin Luther King Jr.',
    ru: 'День Мартина Лютера Кинга',
    ja: 'マーティン・ルーサー・キング・ジュニアの日'
  },
  "Presidents' Day": {
    es: 'Día de los Presidentes',
    en: "Presidents' Day",
    zh: '总统日',
    hi: 'राष्ट्रपति दिवस',
    ar: 'يوم الرؤساء',
    fr: 'Jour des Présidents',
    bn: 'প্রেসিডেন্টস ডে',
    pt: 'Dia dos Presidentes',
    ru: 'День президентов',
    ja: 'プレジデンツ・デー'
  },
  'Memorial Day': {
    es: 'Día de los Caídos',
    en: 'Memorial Day',
    zh: '阵亡将士纪念日',
    hi: 'मेमोरियल डे',
    ar: 'يوم الذكرى',
    fr: 'Memorial Day (Jour du Souvenir)',
    bn: 'মেমোরিয়াল ডে',
    pt: 'Memorial Day',
    ru: 'День поминовения',
    ja: 'メモリアル・デー（戦没将兵追悼記念日）'
  },
  'Juneteenth': {
    es: 'Juneteenth',
    en: 'Juneteenth',
    zh: '六月节 (Juneteenth)',
    hi: 'जूनटींथ',
    ar: 'جونتينث (يوم التحرر)',
    fr: 'Juneteenth',
    bn: 'জুনটিন্থ',
    pt: 'Juneteenth',
    ru: 'День освобождения рабов (Juneteenth)',
    ja: 'ジューンティーンス'
  },
  'Columbus / Indigenous Peoples Day': {
    es: 'Día de Colón / Pueblos Indígenas',
    en: 'Columbus / Indigenous Peoples Day',
    zh: '哥伦布日 / 原住民日',
    hi: 'कोलंबस / स्वदेशी जन दिवस',
    ar: 'يوم كولومبوس / الشعوب الأصلية',
    fr: 'Jour de Christophe Colomb / Peuples autochtones',
    bn: 'কলম্বাস / আদিবাসী দিবস',
    pt: 'Dia de Colombo / Povos Indígenas',
    ru: 'День Колумба / День коренных народов',
    ja: 'コロンブス・デー / 先住民の日'
  },
  'Veterans Day': {
    es: 'Día de los Veteranos',
    en: 'Veterans Day',
    zh: '退伍军人节',
    hi: 'वेटरन्स डे',
    ar: 'يوم المحاربين القدامى',
    fr: 'Jour des Anciens Combattants',
    bn: 'ভেটেরান্স ডে',
    pt: 'Dia dos Veteranos',
    ru: 'День ветеранов',
    ja: '復員軍人の日'
  },
  'Thanksgiving Day': {
    es: 'Día de Acción de Gracias',
    en: 'Thanksgiving Day',
    zh: '感恩节',
    hi: 'थैंक्सगिविंग दिवस',
    ar: 'عيد الشكر',
    fr: 'Action de grâce (Thanksgiving)',
    bn: 'থ্যাংকসগিভিং ডে',
    pt: 'Dia de Ação de Graças',
    ru: 'День благодарения',
    ja: '感謝祭'
  },
  'Epiphany': {
    es: 'Epifanía del Señor (Reyes)',
    en: 'Epiphany',
    zh: '主显节',
    hi: 'एपिफेनी',
    ar: 'عيد الغطاس',
    fr: 'Épiphanie',
    bn: 'এপিফ্যানি',
    pt: 'Epifania',
    ru: 'Богоявление',
    ja: '公現祭'
  },
  'Assumption of Mary': {
    es: 'Asunción de la Virgen',
    en: 'Assumption of Mary',
    zh: '圣母升天节',
    hi: 'मेरी का स्वर्गारोहण',
    ar: 'عيد انتقال العذراء',
    fr: 'Assomption',
    bn: 'মেরির স্বর্গারোহণ',
    pt: 'Assunção de Nossa Senhora',
    ru: 'Успение Богородицы',
    ja: '聖母被昇天'
  },
  'National Day of Spain': {
    es: 'Fiesta Nacional de España',
    en: 'National Day of Spain',
    zh: '西班牙国庆节',
    hi: 'स्पेन का राष्ट्रीय दिवस',
    ar: 'اليوم الوطني لإسبانيا',
    fr: "Fête nationale d'Espagne",
    bn: 'স্পেনের জাতীয় দিবস',
    pt: 'Dia Nacional da Espanha',
    ru: 'Национальный день Испании',
    ja: 'スペイン建国記念日'
  },
  "All Saints' Day": {
    es: 'Todos los Santos',
    en: "All Saints' Day",
    zh: '诸圣节',
    hi: 'ऑल सेंट्स डे',
    ar: 'عيد جميع القديسين',
    fr: 'Toussaint',
    bn: 'অল সেন্টস ডে',
    pt: 'Dia de Todos os Santos',
    ru: 'День всех святых',
    ja: '諸聖人の日'
  },
  'Immaculate Conception': {
    es: 'Inmaculada Concepción',
    en: 'Immaculate Conception',
    zh: '圣母无染原罪节',
    hi: 'निष्कलंक गर्भाधान दिवस',
    ar: 'عيد الحبل بلا دنس',
    fr: 'Immaculée Conception',
    bn: 'নিষ্কলঙ্ক গর্ভধারণ দিবস',
    pt: 'Imaculada Conceição',
    ru: 'Непорочное зачатие',
    ja: '無原罪の御宿りの祝日'
  },
  "Benito Juárez's Birthday": {
    es: 'Natalicio de Benito Juárez',
    en: "Benito Juárez's Birthday",
    zh: '贝尼托·华雷斯诞辰纪念日',
    hi: 'बेनिटो जुआरेज़ जयंती',
    ar: 'ذكرى ميلاد بينيتو خواريز',
    fr: 'Anniversaire de Benito Juárez',
    bn: 'বেনিতো হুয়ারেজের জন্মবার্ষিকী',
    pt: 'Natalício de Benito Juárez',
    ru: 'День рождения Бенито Хуареса',
    ja: 'ベニート・フアレス生誕記念日'
  },
  'Revolution Day': {
    es: 'Día de la Revolución',
    en: 'Revolution Day',
    zh: '革命纪念日',
    hi: 'क्रांति दिवस',
    ar: 'يوم الثورة',
    fr: 'Jour de la Révolution',
    bn: 'বিপ্লব দিবস',
    pt: 'Dia da Revolução',
    ru: 'День революции',
    ja: '革命記念日'
  },
  'Battle of Boyacá': {
    es: 'Batalla de Boyacá',
    en: 'Battle of Boyacá',
    zh: '博亚卡战役纪念日',
    hi: 'बोयाका की लड़ाई दिवस',
    ar: 'ذكرى معركة بوياكا',
    fr: 'Bataille de Boyacá',
    bn: 'বয়াকার যুদ্ধ দিবস',
    pt: 'Batalha de Boyacá',
    ru: 'День битвы при Бояке',
    ja: 'ボヤカの戦い記念日'
  },
  'Day of Remembrance': {
    es: 'Día de la Memoria',
    en: 'Day of Remembrance',
    zh: '纪念日',
    hi: 'स्मृति दिवस',
    ar: 'يوم الذكرى',
    fr: 'Journée de la Mémoire',
    bn: 'স্মরণ দিবস',
    pt: 'Dia da Memória',
    ru: 'День памяти',
    ja: '追憶の日'
  },
  'Malvinas Veterans Day': {
    es: 'Día del Veterano y de los Caídos',
    en: 'Malvinas Veterans Day',
    zh: '马尔维纳斯群岛退伍军人日',
    hi: 'माल्विनास वेटरन्स दिवस',
    ar: 'يوم قدامى المحاربين في مالفيناس',
    fr: 'Journée des vétérans des Malouines',
    bn: 'মালভিনাস ভেটেরান্স দিবস',
    pt: 'Dia dos Veteranos das Malvinas',
    ru: 'День ветеранов Мальвинских островов',
    ja: 'マルビナス退役軍人の日'
  },
  'May Revolution Day': {
    es: 'Revolución de Mayo',
    en: 'May Revolution Day',
    zh: '五月革命纪念日',
    hi: 'मई क्रांति दिवस',
    ar: 'يوم ثورة مايو',
    fr: 'Révolution de Mai',
    bn: 'মে বিপ্লব দিবস',
    pt: 'Revolução de Maio',
    ru: 'День Майской революции',
    ja: '五月革命記念日'
  },
  'Flag Day': {
    es: 'Día de la Bandera',
    en: 'Flag Day',
    zh: '国旗日',
    hi: 'झंडा दिवस',
    ar: 'يوم العلم',
    fr: 'Jour du Drapeau',
    bn: 'পতাকা দিবস',
    pt: 'Dia da Bandeira',
    ru: 'День флага',
    ja: '旗の日'
  },
  'Easter Monday': {
    es: 'Lunes de Pascua',
    en: 'Easter Monday',
    zh: '复活节星期一',
    hi: 'ईस्टर सोमवार',
    ar: 'إثنين الفصح',
    fr: 'Lundi de Pâques',
    bn: 'ইস্টার সোমবার',
    pt: 'Segunda-feira de Páscoa',
    ru: 'Светлый понедельник',
    ja: 'イースターマンデー'
  },
  'Early May Bank Holiday': {
    es: 'Festivo de Mayo',
    en: 'Early May Bank Holiday',
    zh: '五月初银行假日',
    hi: 'मई प्रारंभिक बैंक अवकाश',
    ar: 'عطلة بداية مايو الرسمية',
    fr: 'Jour férié de début mai',
    bn: 'মে মাসের শুরুর ব্যাংক হলিডে',
    pt: 'Feriado Bancário de Início de Maio',
    ru: 'Ранний майский банковский выходной',
    ja: '5月初旬バンクホリデー'
  },
  'Spring Bank Holiday': {
    es: 'Festivo de Primavera',
    en: 'Spring Bank Holiday',
    zh: '春季银行假日',
    hi: 'वसंत बैंक अवकाश',
    ar: 'عطلة الربيع الرسمية',
    fr: 'Jour férié de printemps',
    bn: 'বসন্ত ব্যাংক হলিডে',
    pt: 'Feriado Bancário de Primavera',
    ru: 'Весенний банковский выходной',
    ja: 'スプリング・バンク・ホリデー'
  },
  'Summer Bank Holiday': {
    es: 'Festivo de Verano',
    en: 'Summer Bank Holiday',
    zh: '夏季银行假日',
    hi: 'ग्रीष्मकालीन बैंक अवकाश',
    ar: 'عطلة الصيف الرسمية',
    fr: "Jour férié d'été",
    bn: 'গ্রীষ্মকালীন ব্যাংক হলিডে',
    pt: 'Feriado Bancário de Verão',
    ru: 'Летний банковский выходной',
    ja: 'サマー・バンク・ホリデー'
  },
  'Boxing Day': {
    es: 'Boxing Day',
    en: 'Boxing Day',
    zh: '节礼日 (Boxing Day)',
    hi: 'बॉक्सिंग डे',
    ar: 'يوم الصناديق (بوكسينغ داي)',
    fr: 'Lendemain de Noël (Boxing Day)',
    bn: 'বক্সিং ডে',
    pt: 'Boxing Day',
    ru: 'День подарков (Boxing Day)',
    ja: 'ボクシング・デー'
  },
  'Canada Day': {
    es: 'Día de Canadá',
    en: 'Canada Day',
    zh: '加拿大日',
    hi: 'कनाडा दिवस',
    ar: 'عيد كندا',
    fr: 'Fête du Canada',
    bn: 'কানাডা দিবস',
    pt: 'Dia do Canadá',
    ru: 'День Канады',
    ja: 'カナダ・デー'
  },
  'Labour Day': {
    es: 'Día del Trabajo',
    en: 'Labour Day',
    zh: '劳动节',
    hi: 'श्रम दिवस',
    ar: 'عيد العمال',
    fr: 'Fête du Travail',
    bn: 'শ্রম দিবস',
    pt: 'Dia do Trabalho',
    ru: 'День труда',
    ja: 'レーバー・デー（労働の日）'
  },
  'Thanksgiving': {
    es: 'Acción de Gracias',
    en: 'Thanksgiving',
    zh: '感恩节',
    hi: 'थैंक्सगिविंग',
    ar: 'عيد الشكر',
    fr: 'Action de grâce',
    bn: 'থ্যাংকসগিভিং',
    pt: 'Ação de Graças',
    ru: 'День благодарения',
    ja: '感謝祭'
  },
  'Remembrance Day': {
    es: 'Día del Recuerdo',
    en: 'Remembrance Day',
    zh: '阵亡将士纪念日',
    hi: 'स्मरण दिवस',
    ar: 'يوم الذكرى (ريميمبرانس)',
    fr: 'Jour du Souvenir',
    bn: 'স্মরণ দিবস',
    pt: 'Dia da Memória',
    ru: 'День памяти павших',
    ja: 'リメンバランス・デー'
  }
};

export function getTranslatedHolidayName(
  holiday: Pick<HolidayItem, 'nameEn' | 'nameEs'>,
  lang: LanguageCode
): string {
  if (lang === 'es') return holiday.nameEs;
  return HOLIDAY_NAME_TRANSLATIONS[holiday.nameEn]?.[lang] ?? holiday.nameEn;
}

// ── DateCalculator ──
export interface DateCalculatorUi {
  ariaLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  tabDuration: string;
  tabAddSub: string;
  tabBusiness: string;
  startDate: string;
  endDate: string;
  includeEndDatePlus1: string;
  daysUnit: string;
  ymdLabel: string;
  weeksLabel: string;
  totalHoursLabel: string;
  weekdayBreakdown: string;
  weekdaysShort: [string, string, string, string, string, string, string];
  presetSchengen90: string;
  presetOneYear: string;
  startingDate: string;
  addOrSubDays: string;
  addAria: string;
  subAria: string;
  onlyBusinessLabel: string;
  resultingDate: string;
  icsTargetSummary: (op: 'add' | 'sub', days: number) => string;
  icsDescription: string;
  addToCalendar: string;
  countryHolidays: string;
  from: string;
  to: string;
  includeEndDate: string;
  workingDays: string;
  totalCalendarDays: string;
  weekendDaysExcluded: string;
  publicHolidaysExcluded: string;
  holidaysInRangeTitle: string;
  colDate: string;
  colHoliday: string;
}

export const DATE_CALCULATOR_UI: Record<LanguageCode, DateCalculatorUi> = {
  es: {
    ariaLabel: 'Calculadora de Fechas y Días Hábiles',
    eyebrow: 'Inteligencia de Fechas',
    title: 'Calculadora de Fechas y Días Hábiles',
    subtitle: 'Calcula al instante días entre fechas, suma o resta días (con presets de +15, +30, +90 visa Schengen y exportación .ics) y descuenta fines de semana y feriados oficiales.',
    tabDuration: 'Duración entre fechas',
    tabAddSub: 'Sumar / Restar días',
    tabBusiness: 'Días hábiles',
    startDate: 'Fecha inicial',
    endDate: 'Fecha final',
    includeEndDatePlus1: 'Incluir día final (+1 día)',
    daysUnit: 'días',
    ymdLabel: 'Años · Meses · Días',
    weeksLabel: 'Semanas',
    totalHoursLabel: 'Horas totales',
    weekdayBreakdown: 'Desglose por día de la semana',
    weekdaysShort: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    presetSchengen90: '+90d (Visa Schengen)',
    presetOneYear: '+1 año',
    startingDate: 'Fecha base',
    addOrSubDays: 'Sumar o restar días',
    addAria: 'Sumar días',
    subAria: 'Restar días',
    onlyBusinessLabel: 'Contar solo días hábiles',
    resultingDate: 'Fecha resultante',
    icsTargetSummary: (op, days) => `Fecha objetivo (${op === 'add' ? '+' : '-'}${days} días)`,
    icsDescription: 'Generado con la Calculadora de Fechas de Time 941',
    addToCalendar: 'Añadir a Calendario (.ics)',
    countryHolidays: 'Feriados del país',
    from: 'Desde',
    to: 'Hasta',
    includeEndDate: 'Incluir día final',
    workingDays: 'días hábiles',
    totalCalendarDays: 'Días naturales',
    weekendDaysExcluded: 'Fines de semana descontados',
    publicHolidaysExcluded: 'Feriados descontados',
    holidaysInRangeTitle: 'Feriados oficiales dentro del rango',
    colDate: 'Fecha',
    colHoliday: 'Festivo'
  },
  en: {
    ariaLabel: 'Date & Business Days Calculator',
    eyebrow: 'Date Intelligence',
    title: 'Date Duration, Add Days & Business Days',
    subtitle: 'Instant day counts between dates, add or subtract calendar/business days (with Schengen 90-day preset & .ics export), and exclude official public holidays.',
    tabDuration: 'Duration Between Dates',
    tabAddSub: 'Add / Subtract Days',
    tabBusiness: 'Business Days',
    startDate: 'Start Date',
    endDate: 'End Date',
    includeEndDatePlus1: 'Include end date (+1 day)',
    daysUnit: 'days',
    ymdLabel: 'Years · Months · Days',
    weeksLabel: 'Weeks',
    totalHoursLabel: 'Total Hours',
    weekdayBreakdown: 'Weekday Breakdown',
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    presetSchengen90: '+90d (Schengen)',
    presetOneYear: '+1 year',
    startingDate: 'Starting Date',
    addOrSubDays: 'Add or Subtract Days',
    addAria: 'Add days',
    subAria: 'Subtract days',
    onlyBusinessLabel: 'Count business days only',
    resultingDate: 'Resulting Date',
    icsTargetSummary: (op, days) => `Target date (${op === 'add' ? '+' : '-'}${days} days)`,
    icsDescription: 'Generated by Time 941 Date Calculator',
    addToCalendar: 'Add to Calendar (.ics)',
    countryHolidays: 'Country Holidays',
    from: 'From',
    to: 'To',
    includeEndDate: 'Include end date',
    workingDays: 'working days',
    totalCalendarDays: 'Total Calendar Days',
    weekendDaysExcluded: 'Weekend Days Excluded',
    publicHolidaysExcluded: 'Public Holidays Excluded',
    holidaysInRangeTitle: 'Public Holidays in This Range',
    colDate: 'Date',
    colHoliday: 'Holiday'
  },
  zh: {
    ariaLabel: '日期与工作日计算器',
    eyebrow: '日期智能工具',
    title: '日期间隔、天数加减与工作日计算器',
    subtitle: '即时计算日期间隔天数、加减日历日或工作日（内置申根 90 天预设与 .ics 导出），并自动排除周末和官方节假日。',
    tabDuration: '日历间隔',
    tabAddSub: '加减天数',
    tabBusiness: '工作日',
    startDate: '开始日期',
    endDate: '结束日期',
    includeEndDatePlus1: '包含结束日期（+1 天）',
    daysUnit: '天',
    ymdLabel: '年 · 月 · 日',
    weeksLabel: '周数',
    totalHoursLabel: '总小时数',
    weekdayBreakdown: '星期分布统计',
    weekdaysShort: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
    presetSchengen90: '+90天 (申根)',
    presetOneYear: '+1年',
    startingDate: '起始日期',
    addOrSubDays: '增加或减少天数',
    addAria: '增加天数',
    subAria: '减少天数',
    onlyBusinessLabel: '仅计算工作日',
    resultingDate: '结果日期',
    icsTargetSummary: (op, days) => `目标日期 (${op === 'add' ? '+' : '-'}${days} 天)`,
    icsDescription: '由 Time 941 日期计算器生成',
    addToCalendar: '添加到日历 (.ics)',
    countryHolidays: '国家/地区节假日',
    from: '从',
    to: '至',
    includeEndDate: '包含结束日期',
    workingDays: '个工作日',
    totalCalendarDays: '日历总天数',
    weekendDaysExcluded: '已排除周末天数',
    publicHolidaysExcluded: '已排除法定节假日',
    holidaysInRangeTitle: '该时间段内的法定节假日',
    colDate: '日期',
    colHoliday: '节假日'
  },
  hi: {
    ariaLabel: 'दिनांक और कार्यदिवस कैलकुलेटर',
    eyebrow: 'दिनांक इंटेलिजेंस',
    title: 'तिथि अवधि, दिन जोड़ना और कार्यदिवस कैलकुलेटर',
    subtitle: 'तिथियों के बीच तुरंत दिन गिनें, कैलेंडर/कार्यदिवस जोड़ें या घटाएँ (शेंगेन 90-दिन प्रीसेट और .ics निर्यात के साथ), और सार्वजनिक छुट्टियाँ घटाएँ।',
    tabDuration: 'तिथियों के बीच अवधि',
    tabAddSub: 'दिन जोड़ें / घटाएँ',
    tabBusiness: 'कार्यदिवस',
    startDate: 'प्रारंभ तिथि',
    endDate: 'अंतिम तिथि',
    includeEndDatePlus1: 'अंतिम तिथि शामिल करें (+1 दिन)',
    daysUnit: 'दिन',
    ymdLabel: 'वर्ष · महीने · दिन',
    weeksLabel: 'सप्ताह',
    totalHoursLabel: 'कुल घंटे',
    weekdayBreakdown: 'सप्ताह के दिनों का विवरण',
    weekdaysShort: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    presetSchengen90: '+90दि (शेंगेन)',
    presetOneYear: '+1 वर्ष',
    startingDate: 'आरंभिक तिथि',
    addOrSubDays: 'दिन जोड़ें या घटाएँ',
    addAria: 'दिन जोड़ें',
    subAria: 'दिन घटाएँ',
    onlyBusinessLabel: 'केवल कार्यदिवस गिनें',
    resultingDate: 'परिणामी तिथि',
    icsTargetSummary: (op, days) => `लक्ष्य तिथि (${op === 'add' ? '+' : '-'}${days} दिन)`,
    icsDescription: 'Time 941 दिनांक कैलकुलेटर द्वारा निर्मित',
    addToCalendar: 'कैलेंडर में जोड़ें (.ics)',
    countryHolidays: 'देश की छुट्टियाँ',
    from: 'से',
    to: 'तक',
    includeEndDate: 'अंतिम तिथि शामिल करें',
    workingDays: 'कार्यदिवस',
    totalCalendarDays: 'कुल कैलेंडर दिन',
    weekendDaysExcluded: 'सप्ताहांत के दिन घटाए गए',
    publicHolidaysExcluded: 'सार्वजनिक छुट्टियाँ घटाई गईं',
    holidaysInRangeTitle: 'इस अवधि में सार्वजनिक छुट्टियाँ',
    colDate: 'तिथि',
    colHoliday: 'छुट्टी'
  },
  ar: {
    ariaLabel: 'حاسبة التواريخ وأيام العمل',
    eyebrow: 'ذكاء التواريخ',
    title: 'حاسبة المدة وإضافة الأيام وأيام العمل',
    subtitle: 'احسب الأيام بين التواريخ فوراً، وأضف أو اطرح أياماً تقويمية أو أيام عمل (مع إعداد شنغن 90 يوماً وتصدير .ics)، واستثنِ العطلات الرسمية.',
    tabDuration: 'المدة بين تاريخين',
    tabAddSub: 'إضافة / طرح أيام',
    tabBusiness: 'أيام العمل',
    startDate: 'تاريخ البدء',
    endDate: 'تاريخ الانتهاء',
    includeEndDatePlus1: 'تضمين تاريخ الانتهاء (+1 يوم)',
    daysUnit: 'أيام',
    ymdLabel: 'سنوات · أشهر · أيام',
    weeksLabel: 'أسابيع',
    totalHoursLabel: 'إجمالي الساعات',
    weekdayBreakdown: 'توزيع أيام الأسبوع',
    weekdaysShort: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    presetSchengen90: '+90ي (شنغن)',
    presetOneYear: '+1 سنة',
    startingDate: 'تاريخ البداية',
    addOrSubDays: 'إضافة أو طرح أيام',
    addAria: 'إضافة أيام',
    subAria: 'طرح أيام',
    onlyBusinessLabel: 'احتساب أيام العمل فقط',
    resultingDate: 'التاريخ الناتج',
    icsTargetSummary: (op, days) => `التاريخ المستهدف (${op === 'add' ? '+' : '-'}${days} يوماً)`,
    icsDescription: 'تم الإنشاء بواسطة حاسبة التواريخ في Time 941',
    addToCalendar: 'إضافة إلى التقويم (.ics)',
    countryHolidays: 'عطلات الدولة',
    from: 'من',
    to: 'إلى',
    includeEndDate: 'تضمين تاريخ الانتهاء',
    workingDays: 'أيام عمل',
    totalCalendarDays: 'إجمالي الأيام التقويمية',
    weekendDaysExcluded: 'أيام عطلة نهاية الأسبوع المستثناة',
    publicHolidaysExcluded: 'العطلات الرسمية المستثناة',
    holidaysInRangeTitle: 'العطلات الرسمية ضمن هذا النطاق',
    colDate: 'التاريخ',
    colHoliday: 'العطلة'
  },
  fr: {
    ariaLabel: 'Calculateur de Dates et Jours Ouvrés',
    eyebrow: 'Intelligence des Dates',
    title: 'Calculateur de Durée, Ajout de Jours & Jours Ouvrés',
    subtitle: 'Comptez instantanément les jours entre deux dates, ajoutez ou soustrayez des jours calendaires ou ouvrés (avec préréglage Schengen 90j et export .ics) et excluez les jours fériés.',
    tabDuration: 'Durée entre dates',
    tabAddSub: 'Ajouter / Soustraire',
    tabBusiness: 'Jours ouvrés',
    startDate: 'Date de début',
    endDate: 'Date de fin',
    includeEndDatePlus1: 'Inclure la date de fin (+1 jour)',
    daysUnit: 'jours',
    ymdLabel: 'Années · Mois · Jours',
    weeksLabel: 'Semaines',
    totalHoursLabel: 'Heures totales',
    weekdayBreakdown: 'Répartition par jour de la semaine',
    weekdaysShort: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
    presetSchengen90: '+90j (Schengen)',
    presetOneYear: '+1 an',
    startingDate: 'Date de départ',
    addOrSubDays: 'Ajouter ou soustraire des jours',
    addAria: 'Ajouter des jours',
    subAria: 'Soustraire des jours',
    onlyBusinessLabel: 'Compter uniquement les jours ouvrés',
    resultingDate: 'Date résultante',
    icsTargetSummary: (op, days) => `Date cible (${op === 'add' ? '+' : '-'}${days} jours)`,
    icsDescription: 'Généré par le Calculateur de Dates Time 941',
    addToCalendar: 'Ajouter au calendrier (.ics)',
    countryHolidays: 'Jours fériés du pays',
    from: 'Du',
    to: 'Au',
    includeEndDate: 'Inclure la date de fin',
    workingDays: 'jours ouvrés',
    totalCalendarDays: 'Jours calendaires totaux',
    weekendDaysExcluded: 'Week-ends exclus',
    publicHolidaysExcluded: 'Jours fériés exclus',
    holidaysInRangeTitle: 'Jours fériés sur cette période',
    colDate: 'Date',
    colHoliday: 'Jour férié'
  },
  bn: {
    ariaLabel: 'তারিখ ও কর্মদিবস ক্যালকুলেটর',
    eyebrow: 'তারিখ বুদ্ধিমত্তা',
    title: 'তারিখের ব্যবধান, দিন যোগ-বিয়োগ ও কর্মদিবস ক্যালকুলেটর',
    subtitle: 'দুটি তারিখের মধ্যবর্তী দিন গণনা করুন, ক্যালেন্ডার বা কর্মদিবস যোগ-বিয়োগ করুন (শেনজেন ৯০ দিনের প্রিসেট ও .ics এক্সপোর্টসহ) এবং সরকারি ছুটি বাদ দিন।',
    tabDuration: 'তারিখের ব্যবধান',
    tabAddSub: 'দিন যোগ / বিয়োগ',
    tabBusiness: 'কর্মদিবস',
    startDate: 'শুরুর তারিখ',
    endDate: 'শেষ তারিখ',
    includeEndDatePlus1: 'শেষ তারিখ অন্তর্ভুক্ত করুন (+1 দিন)',
    daysUnit: 'দিন',
    ymdLabel: 'বছর · মাস · দিন',
    weeksLabel: 'সপ্তাহ',
    totalHoursLabel: 'মোট ঘণ্টা',
    weekdayBreakdown: 'সপ্তাহের বারের হিসাব',
    weekdaysShort: ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'],
    presetSchengen90: '+90দি (শেনজেন)',
    presetOneYear: '+1 বছর',
    startingDate: 'শুরুর তারিখ',
    addOrSubDays: 'দিন যোগ বা বিয়োগ করুন',
    addAria: 'দিন যোগ করুন',
    subAria: 'দিন বিয়োগ করুন',
    onlyBusinessLabel: 'শুধু কর্মদিবস গণনা করুন',
    resultingDate: 'ফলাফল তারিখ',
    icsTargetSummary: (op, days) => `লক্ষ্য তারিখ (${op === 'add' ? '+' : '-'}${days} দিন)`,
    icsDescription: 'Time 941 তারিখ ক্যালকুলেটর দ্বারা তৈরি',
    addToCalendar: 'ক্যালেন্ডারে যোগ করুন (.ics)',
    countryHolidays: 'দেশের সরকারি ছুটি',
    from: 'থেকে',
    to: 'পর্যন্ত',
    includeEndDate: 'শেষ তারিখ অন্তর্ভুক্ত করুন',
    workingDays: 'কর্মদিবস',
    totalCalendarDays: 'মোট ক্যালেন্ডার দিন',
    weekendDaysExcluded: 'বাদ দেওয়া সাপ্তাহিক ছুটি',
    publicHolidaysExcluded: 'বাদ দেওয়া সরকারি ছুটি',
    holidaysInRangeTitle: 'এই সময়ের সরকারি ছুটিসমূহ',
    colDate: 'তারিখ',
    colHoliday: 'ছুটির দিন'
  },
  pt: {
    ariaLabel: 'Calculadora de Datas e Dias Úteis',
    eyebrow: 'Inteligência de Datas',
    title: 'Calculadora de Datas, Dias e Dias Úteis',
    subtitle: 'Conte dias entre datas instantaneamente, some ou subtraia dias corridos ou úteis (com predefinição Schengen de 90 dias e exportação .ics) e exclua feriados oficiais.',
    tabDuration: 'Duração entre datas',
    tabAddSub: 'Somar / Subtrair dias',
    tabBusiness: 'Dias úteis',
    startDate: 'Data inicial',
    endDate: 'Data final',
    includeEndDatePlus1: 'Incluir data final (+1 dia)',
    daysUnit: 'dias',
    ymdLabel: 'Anos · Meses · Dias',
    weeksLabel: 'Semanas',
    totalHoursLabel: 'Horas totais',
    weekdayBreakdown: 'Detalhamento por dia da semana',
    weekdaysShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    presetSchengen90: '+90d (Schengen)',
    presetOneYear: '+1 ano',
    startingDate: 'Data inicial',
    addOrSubDays: 'Somar ou subtrair dias',
    addAria: 'Somar dias',
    subAria: 'Subtrair dias',
    onlyBusinessLabel: 'Contar apenas dias úteis',
    resultingDate: 'Data resultante',
    icsTargetSummary: (op, days) => `Data prevista (${op === 'add' ? '+' : '-'}${days} dias)`,
    icsDescription: 'Gerado pela Calculadora de Datas Time 941',
    addToCalendar: 'Adicionar ao Calendário (.ics)',
    countryHolidays: 'Feriados do país',
    from: 'De',
    to: 'Até',
    includeEndDate: 'Incluir data final',
    workingDays: 'dias úteis',
    totalCalendarDays: 'Dias corridos',
    weekendDaysExcluded: 'Fins de semana excluídos',
    publicHolidaysExcluded: 'Feriados excluídos',
    holidaysInRangeTitle: 'Feriados oficiais neste intervalo',
    colDate: 'Data',
    colHoliday: 'Feriado'
  },
  ru: {
    ariaLabel: 'Калькулятор дат и рабочих дней',
    eyebrow: 'Аналитика дат',
    title: 'Калькулятор дат, прибавления дней и рабочих дней',
    subtitle: 'Мгновенный подсчёт дней между датами, сложение и вычитание календарных или рабочих дней (пресет +90д Шенген и экспорт .ics) с учётом праздников.',
    tabDuration: 'Интервал между датами',
    tabAddSub: 'Прибавить / Вычесть дни',
    tabBusiness: 'Рабочие дни',
    startDate: 'Начальная дата',
    endDate: 'Конечная дата',
    includeEndDatePlus1: 'Включая конечную дату (+1 день)',
    daysUnit: 'дн.',
    ymdLabel: 'Годы · Месяцы · Дни',
    weeksLabel: 'Недели',
    totalHoursLabel: 'Всего часов',
    weekdayBreakdown: 'Разбивка по дням недели',
    weekdaysShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    presetSchengen90: '+90д (Шенген)',
    presetOneYear: '+1 год',
    startingDate: 'Исходная дата',
    addOrSubDays: 'Прибавить или вычесть дни',
    addAria: 'Прибавить дни',
    subAria: 'Вычесть дни',
    onlyBusinessLabel: 'Считать только рабочие дни',
    resultingDate: 'Итоговая дата',
    icsTargetSummary: (op, days) => `Целевая дата (${op === 'add' ? '+' : '-'}${days} дн.)`,
    icsDescription: 'Создано калькулятором дат Time 941',
    addToCalendar: 'Добавить в календарь (.ics)',
    countryHolidays: 'Праздники страны',
    from: 'С',
    to: 'По',
    includeEndDate: 'Включая конечную дату',
    workingDays: 'рабочих дней',
    totalCalendarDays: 'Всего календарных дней',
    weekendDaysExcluded: 'Исключено выходных',
    publicHolidaysExcluded: 'Исключено праздников',
    holidaysInRangeTitle: 'Официальные праздники в этом диапазоне',
    colDate: 'Дата',
    colHoliday: 'Праздник'
  },
  ja: {
    ariaLabel: '日数・営業日計算ツール',
    eyebrow: '日付インテリジェンス',
    title: '日数計算・日付加減・営業日カレンダー',
    subtitle: '2つの日付間の日数計算、暦日・営業日の加減算（シェンゲン90日プリセット＆.icsエクスポート対応）、公式祝日の除外を即座に計算します。',
    tabDuration: '日付間の期間',
    tabAddSub: '日数の加算・減算',
    tabBusiness: '営業日計算',
    startDate: '開始日',
    endDate: '終了日',
    includeEndDatePlus1: '終了日を含める（+1日）',
    daysUnit: '日',
    ymdLabel: '年 · ヶ月 · 日',
    weeksLabel: '週数',
    totalHoursLabel: '合計時間',
    weekdayBreakdown: '曜日別内訳',
    weekdaysShort: ['日', '月', '火', '水', '木', '金', '土'],
    presetSchengen90: '+90日 (シェンゲン)',
    presetOneYear: '+1年',
    startingDate: '基準日',
    addOrSubDays: '日数を加算または減算',
    addAria: '日数を加算',
    subAria: '日数を減算',
    onlyBusinessLabel: '営業日のみカウント',
    resultingDate: '計算結果の日付',
    icsTargetSummary: (op, days) => `予定日 (${op === 'add' ? '+' : '-'}${days}日)`,
    icsDescription: 'Time 941 日付計算ツールで作成',
    addToCalendar: 'カレンダーに追加 (.ics)',
    countryHolidays: '国の祝日',
    from: '開始',
    to: '終了',
    includeEndDate: '終了日を含める',
    workingDays: '営業日',
    totalCalendarDays: '総暦日数',
    weekendDaysExcluded: '除外された週末日数',
    publicHolidaysExcluded: '除外された祝日',
    holidaysInRangeTitle: '期間内の公式祝日',
    colDate: '日付',
    colHoliday: '祝日名'
  }
};

// ── CalendarHolidays ──
export interface CalendarHolidaysUi {
  ariaLabel: string;
  eyebrow: string;
  title: (year: number, country: string) => string;
  subtitle: string;
  selectCountryAria: string;
  selectYearAria: string;
  selectMonthAria: string;
  monthly: string;
  annual: string;
  print: string;
  isoWeekHeader: string;
  dayHeaders: Array<{ short: string; compact: string }>;
  icsDescription: (country: string, year: number) => string;
  holidaysTableTitle: (country: string, year: number) => string;
  holidaysTableSubtitle: (count: number) => string;
  colDate: string;
  colDay: string;
  colHoliday: string;
  colNote: string;
  longWeekend: string;
}

export const CALENDAR_HOLIDAYS_UI: Record<LanguageCode, CalendarHolidaysUi> = {
  es: {
    ariaLabel: 'Calendario y Feriados Oficiales',
    eyebrow: 'Calendario ISO y Feriados Oficiales',
    title: (year, country) => `Calendario ${year} y Feriados — ${country}`,
    subtitle: 'Calendario mensual y anual con número de semana ISO, feriados oficiales, puentes largos resaltados, descarga .ics del año completo y vista lista para imprimir.',
    selectCountryAria: 'Seleccionar país',
    selectYearAria: 'Seleccionar año',
    selectMonthAria: 'Seleccionar mes',
    monthly: 'Mensual',
    annual: 'Anual',
    print: 'Imprimir',
    isoWeekHeader: 'Sem',
    dayHeaders: [
      { short: 'Lun', compact: 'Lu' },
      { short: 'Mar', compact: 'Ma' },
      { short: 'Mié', compact: 'Mi' },
      { short: 'Jue', compact: 'Ju' },
      { short: 'Vie', compact: 'Vi' },
      { short: 'Sáb', compact: 'Sá' },
      { short: 'Dom', compact: 'Do' }
    ],
    icsDescription: (country, year) => `Feriado oficial en ${country} (${year})`,
    holidaysTableTitle: (country, year) => `Feriados Oficiales en ${country} (${year})`,
    holidaysTableSubtitle: (count) => `${count} feriados · Puentes largos (Lun/Vie) resaltados`,
    colDate: 'Fecha',
    colDay: 'Día',
    colHoliday: 'Festivo',
    colNote: 'Nota',
    longWeekend: 'Puente largo'
  },
  en: {
    ariaLabel: 'Calendar & Public Holidays',
    eyebrow: 'ISO Calendar & Public Holidays',
    title: (year, country) => `${year} Calendar & Holidays — ${country}`,
    subtitle: 'Monthly and annual calendar with ISO week numbers, official public holidays, long-weekend highlights, 1-click .ics export, and print-ready layout.',
    selectCountryAria: 'Select country',
    selectYearAria: 'Select year',
    selectMonthAria: 'Select month',
    monthly: 'Monthly',
    annual: 'Annual',
    print: 'Print',
    isoWeekHeader: 'W',
    dayHeaders: [
      { short: 'Mon', compact: 'Mo' },
      { short: 'Tue', compact: 'Tu' },
      { short: 'Wed', compact: 'We' },
      { short: 'Thu', compact: 'Th' },
      { short: 'Fri', compact: 'Fr' },
      { short: 'Sat', compact: 'Sa' },
      { short: 'Sun', compact: 'Su' }
    ],
    icsDescription: (country, year) => `${country} Public Holiday (${year})`,
    holidaysTableTitle: (country, year) => `Official Public Holidays in ${country} (${year})`,
    holidaysTableSubtitle: (count) => `${count} holidays · Long weekends (Mon/Fri) highlighted`,
    colDate: 'Date',
    colDay: 'Day',
    colHoliday: 'Holiday',
    colNote: 'Note',
    longWeekend: 'Long weekend'
  },
  zh: {
    ariaLabel: '日历与法定节假日',
    eyebrow: 'ISO 日历与法定节假日',
    title: (year, country) => `${year} 年日历与节假日 — ${country}`,
    subtitle: '支持月视图和年视图的 ISO 周数日历、官方节假日、长周末高亮、一键导出全年 .ics 文件及打印排版。',
    selectCountryAria: '选择国家或地区',
    selectYearAria: '选择年份',
    selectMonthAria: '选择月份',
    monthly: '月视图',
    annual: '年视图',
    print: '打印',
    isoWeekHeader: '周',
    dayHeaders: [
      { short: '周一', compact: '一' },
      { short: '周二', compact: '二' },
      { short: '周三', compact: '三' },
      { short: '周四', compact: '四' },
      { short: '周五', compact: '五' },
      { short: '周六', compact: '六' },
      { short: '周日', compact: '日' }
    ],
    icsDescription: (country, year) => `${country} 法定节假日 (${year})`,
    holidaysTableTitle: (country, year) => `${country} ${year} 年官方节假日`,
    holidaysTableSubtitle: (count) => `共 ${count} 个节假日 · 周一/周五长周末已高亮`,
    colDate: '日期',
    colDay: '星期',
    colHoliday: '节假日',
    colNote: '备注',
    longWeekend: '长周末'
  },
  hi: {
    ariaLabel: 'कैलेंडर और सार्वजनिक छुट्टियाँ',
    eyebrow: 'ISO कैलेंडर और सार्वजनिक छुट्टियाँ',
    title: (year, country) => `${year} कैलेंडर और छुट्टियाँ — ${country}`,
    subtitle: 'ISO सप्ताह संख्या, आधिकारिक सार्वजनिक छुट्टियाँ, लॉन्ग-वीकेंड हाइलाइट्स, 1-क्लिक .ics निर्यात और प्रिंट-रेडी लेआउट के साथ मासिक और वार्षिक कैलेंडर।',
    selectCountryAria: 'देश चुनें',
    selectYearAria: 'वर्ष चुनें',
    selectMonthAria: 'महीना चुनें',
    monthly: 'मासिक',
    annual: 'वार्षिक',
    print: 'प्रिंट',
    isoWeekHeader: 'स',
    dayHeaders: [
      { short: 'सोम', compact: 'सो' },
      { short: 'मंगल', compact: 'मं' },
      { short: 'बुध', compact: 'बु' },
      { short: 'गुरु', compact: 'गु' },
      { short: 'शुक्र', compact: 'शु' },
      { short: 'शनि', compact: 'श' },
      { short: 'रवि', compact: 'र' }
    ],
    icsDescription: (country, year) => `${country} सार्वजनिक अवकाश (${year})`,
    holidaysTableTitle: (country, year) => `${country} में आधिकारिक सार्वजनिक छुट्टियाँ (${year})`,
    holidaysTableSubtitle: (count) => `${count} छुट्टियाँ · लॉन्ग वीकेंड (सोम/शुक्र) हाइलाइट किए गए`,
    colDate: 'तिथि',
    colDay: 'दिन',
    colHoliday: 'छुट्टी',
    colNote: 'नोट',
    longWeekend: 'लॉन्ग वीकेंड'
  },
  ar: {
    ariaLabel: 'التقويم والعطلات الرسمية',
    eyebrow: 'تقويم ISO والعطلات الرسمية',
    title: (year, country) => `تقويم ${year} والعطلات — ${country}`,
    subtitle: 'تقويم شهري وسنوي مع أرقام أسابيع ISO والعطلات الرسمية وتمييز عطلات نهاية الأسبوع الطويلة وتصدير .ics بنقرة واحدة وتنسيق جاهز للطباعة.',
    selectCountryAria: 'اختر الدولة',
    selectYearAria: 'اختر السنة',
    selectMonthAria: 'اختر الشهر',
    monthly: 'شهري',
    annual: 'سنوي',
    print: 'طباعة',
    isoWeekHeader: 'أ',
    dayHeaders: [
      { short: 'إثنين', compact: 'إث' },
      { short: 'ثلاثاء', compact: 'ثل' },
      { short: 'أربعاء', compact: 'أر' },
      { short: 'خميس', compact: 'خم' },
      { short: 'جمعة', compact: 'جم' },
      { short: 'سبت', compact: 'سب' },
      { short: 'أحد', compact: 'أح' }
    ],
    icsDescription: (country, year) => `عطلة رسمية في ${country} (${year})`,
    holidaysTableTitle: (country, year) => `العطلات الرسمية في ${country} (${year})`,
    holidaysTableSubtitle: (count) => `${count} عطلة · عطلات نهاية الأسبوع الطويلة (الإثنين/الجمعة) مميزة`,
    colDate: 'التاريخ',
    colDay: 'اليوم',
    colHoliday: 'العطلة',
    colNote: 'ملاحظة',
    longWeekend: 'عطلة طويلة'
  },
  fr: {
    ariaLabel: 'Calendrier & Jours Fériés',
    eyebrow: 'Calendrier ISO & Jours Fériés',
    title: (year, country) => `Calendrier ${year} & Jours fériés — ${country}`,
    subtitle: 'Calendrier mensuel et annuel avec numéros de semaine ISO, jours fériés officiels, week-ends prolongés mis en avant, export .ics en 1 clic et mise en page imprimable.',
    selectCountryAria: 'Sélectionner un pays',
    selectYearAria: 'Sélectionner une année',
    selectMonthAria: 'Sélectionner un mois',
    monthly: 'Mensuel',
    annual: 'Annuel',
    print: 'Imprimer',
    isoWeekHeader: 'S',
    dayHeaders: [
      { short: 'Lun', compact: 'Lu' },
      { short: 'Mar', compact: 'Ma' },
      { short: 'Mer', compact: 'Me' },
      { short: 'Jeu', compact: 'Je' },
      { short: 'Ven', compact: 'Ve' },
      { short: 'Sam', compact: 'Sa' },
      { short: 'Dim', compact: 'Di' }
    ],
    icsDescription: (country, year) => `Jour férié — ${country} (${year})`,
    holidaysTableTitle: (country, year) => `Jours fériés officiels en ${country} (${year})`,
    holidaysTableSubtitle: (count) => `${count} jours fériés · Week-ends prolongés (Lun/Ven) surlignés`,
    colDate: 'Date',
    colDay: 'Jour',
    colHoliday: 'Jour férié',
    colNote: 'Note',
    longWeekend: 'Week-end prolongé'
  },
  bn: {
    ariaLabel: 'ক্যালেন্ডার ও সরকারি ছুটি',
    eyebrow: 'ISO ক্যালেন্ডার ও সরকারি ছুটি',
    title: (year, country) => `${year} ক্যালেন্ডার ও ছুটির তালিকা — ${country}`,
    subtitle: 'ISO সপ্তাহের নম্বর, সরকারি ছুটির দিন, দীর্ঘ সপ্তাহান্ত হাইলাইট, এক-ক্লিক .ics এক্সপোর্ট এবং প্রিন্ট-উপযোগী মাসিক ও বার্ষিক ক্যালেন্ডার।',
    selectCountryAria: 'দেশ নির্বাচন করুন',
    selectYearAria: 'বছর নির্বাচন করুন',
    selectMonthAria: 'মাস নির্বাচন করুন',
    monthly: 'মাসিক',
    annual: 'বার্ষিক',
    print: 'প্রিন্ট',
    isoWeekHeader: 'স',
    dayHeaders: [
      { short: 'সোম', compact: 'সো' },
      { short: 'মঙ্গল', compact: 'মং' },
      { short: 'বুধ', compact: 'বু' },
      { short: 'বৃহঃ', compact: 'বৃ' },
      { short: 'শুক্র', compact: 'শু' },
      { short: 'শনি', compact: 'শ' },
      { short: 'রবি', compact: 'র' }
    ],
    icsDescription: (country, year) => `${country} সরকারি ছুটি (${year})`,
    holidaysTableTitle: (country, year) => `${country}-এর সরকারি ছুটি (${year})`,
    holidaysTableSubtitle: (count) => `${count}টি ছুটি · দীর্ঘ সপ্তাহান্ত (সোম/শুক্র) চিহ্নিত`,
    colDate: 'তারিখ',
    colDay: 'বার',
    colHoliday: 'ছুটির দিন',
    colNote: 'টীকা',
    longWeekend: 'দীর্ঘ সপ্তাহান্ত'
  },
  pt: {
    ariaLabel: 'Calendário e Feriados Oficiais',
    eyebrow: 'Calendário ISO e Feriados Oficiais',
    title: (year, country) => `Calendário ${year} e Feriados — ${country}`,
    subtitle: 'Calendário mensal e anual com número de semana ISO, feriados oficiais, feriadões destacados, exportação .ics em 1 clique e visualização pronta para impressão.',
    selectCountryAria: 'Selecionar país',
    selectYearAria: 'Selecionar ano',
    selectMonthAria: 'Selecionar mês',
    monthly: 'Mensal',
    annual: 'Anual',
    print: 'Imprimir',
    isoWeekHeader: 'Sem',
    dayHeaders: [
      { short: 'Seg', compact: 'Se' },
      { short: 'Ter', compact: 'Te' },
      { short: 'Qua', compact: 'Qa' },
      { short: 'Qui', compact: 'Qi' },
      { short: 'Sex', compact: 'Sx' },
      { short: 'Sáb', compact: 'Sá' },
      { short: 'Dom', compact: 'Do' }
    ],
    icsDescription: (country, year) => `Feriado oficial — ${country} (${year})`,
    holidaysTableTitle: (country, year) => `Feriados Oficiais em ${country} (${year})`,
    holidaysTableSubtitle: (count) => `${count} feriados · Feriadões (Seg/Sex) destacados`,
    colDate: 'Data',
    colDay: 'Dia',
    colHoliday: 'Feriado',
    colNote: 'Nota',
    longWeekend: 'Feriadão'
  },
  ru: {
    ariaLabel: 'Календарь и государственные праздники',
    eyebrow: 'Календарь ISO и праздники',
    title: (year, country) => `Календарь ${year} и праздники — ${country}`,
    subtitle: 'Месячный и годовой календарь с номерами недель ISO, государственными праздниками, длинными выходными, экспортом в .ics в 1 клик и версией для печати.',
    selectCountryAria: 'Выбрать страну',
    selectYearAria: 'Выбрать год',
    selectMonthAria: 'Выбрать месяц',
    monthly: 'Месяц',
    annual: 'Год',
    print: 'Печать',
    isoWeekHeader: 'Нед',
    dayHeaders: [
      { short: 'Пн', compact: 'Пн' },
      { short: 'Вт', compact: 'Вт' },
      { short: 'Ср', compact: 'Ср' },
      { short: 'Чт', compact: 'Чт' },
      { short: 'Пт', compact: 'Пт' },
      { short: 'Сб', compact: 'Сб' },
      { short: 'Вс', compact: 'Вс' }
    ],
    icsDescription: (country, year) => `Государственный праздник (${country}, ${year})`,
    holidaysTableTitle: (country, year) => `Официальные праздники: ${country} (${year})`,
    holidaysTableSubtitle: (count) => `Праздников: ${count} · Длинные выходные (Пн/Пт) выделены`,
    colDate: 'Дата',
    colDay: 'День',
    colHoliday: 'Праздник',
    colNote: 'Примечание',
    longWeekend: 'Длинные выходные'
  },
  ja: {
    ariaLabel: 'カレンダー＆祝日一覧',
    eyebrow: 'ISO カレンダー＆公式祝日',
    title: (year, country) => `${year}年 カレンダー＆祝日 — ${country}`,
    subtitle: 'ISO週番号付きの月間・年間カレンダー、公式祝日、連休ハイライト、1クリックでの年間 .ics 出力、印刷向けレイアウトに対応。',
    selectCountryAria: '国を選択',
    selectYearAria: '年を選択',
    selectMonthAria: '月を選択',
    monthly: '月間',
    annual: '年間',
    print: '印刷',
    isoWeekHeader: '週',
    dayHeaders: [
      { short: '月', compact: '月' },
      { short: '火', compact: '火' },
      { short: '水', compact: '水' },
      { short: '木', compact: '木' },
      { short: '金', compact: '金' },
      { short: '土', compact: '土' },
      { short: '日', compact: '日' }
    ],
    icsDescription: (country, year) => `${country} の公式祝日 (${year}年)`,
    holidaysTableTitle: (country, year) => `${country} の公式祝日（${year}年）`,
    holidaysTableSubtitle: (count) => `祝日 ${count} 日 · 三連休（月・金）をハイライト表示`,
    colDate: '日付',
    colDay: '曜日',
    colHoliday: '祝日名',
    colNote: '備考',
    longWeekend: '連休'
  }
};

// ── AgeCalculator ──
export interface AgeCalculatorUi {
  ariaLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  dobLabel: string;
  bornOnWeekday: (weekday: string) => string;
  yrs: string;
  mo: string;
  d: string;
  secondsLived: string;
  invalidBirthDate: string;
  nextBirthday: string;
  daysUnit: string;
  turningOn: (age: number, dateStr: string) => string;
  totalDaysLived: string;
  weeksUnit: string;
  totalHoursLived: string;
  continuousTime: string;
  milestonesTitle: string;
  reached: string;
  upcoming: string;
  copyMilestone: string;
  milestone10k: (formattedNum: string) => string;
  milestoneNextDays: (formattedNum: string) => string;
  milestone1bSec: string;
  milestone15k: (formattedNum: string) => string;
  shareMilestoneText: (label: string, dateStr: string) => string;
}

export const AGE_CALCULATOR_UI: Record<LanguageCode, AgeCalculatorUi> = {
  es: {
    ariaLabel: 'Calculadora de Edad Exacta',
    eyebrow: 'Precisión Cronológica',
    title: 'Calculadora de Edad Exacta e Hitos',
    subtitle: 'Contador de edad exacta al segundo, cuenta regresiva para tu próximo cumpleaños, total de días vividos e hitos compartibles como tu día 10,000 o tus 1,000 millones de segundos.',
    dobLabel: 'Fecha de nacimiento',
    bornOnWeekday: (w) => `Naciste un ${w}`,
    yrs: 'años',
    mo: 'm',
    d: 'd',
    secondsLived: 'segundos vividos',
    invalidBirthDate: 'Selecciona una fecha de nacimiento válida en el pasado.',
    nextBirthday: 'Próximo cumpleaños',
    daysUnit: 'días',
    turningOn: (age, dt) => `Cumples ${age} el ${dt}`,
    totalDaysLived: 'Total de días vividos',
    weeksUnit: 'semanas',
    totalHoursLived: 'Horas vividas',
    continuousTime: 'Tiempo cronológico continuo',
    milestonesTitle: 'Hitos Cronológicos Compartibles',
    reached: 'Cumplido',
    upcoming: 'Próximo',
    copyMilestone: 'Copiar hito',
    milestone10k: (n) => `${n} días de vida`,
    milestoneNextDays: (n) => `Hito de ${n} días`,
    milestone1bSec: '1,000 millones de segundos',
    milestone15k: (n) => `${n} días de vida`,
    shareMilestoneText: (lbl, dt) => `${lbl}: ${dt} — calculado en Time 941`
  },
  en: {
    ariaLabel: 'Exact Age Calculator',
    eyebrow: 'Chronological Precision',
    title: 'Exact Age & Life Milestones Calculator',
    subtitle: 'Live age counter down to the second, next birthday countdown, total days lived, and shareable milestones like your 10,000th day or 1 billionth second.',
    dobLabel: 'Date of Birth',
    bornOnWeekday: (w) => `Born on a ${w}`,
    yrs: 'yrs',
    mo: 'mo',
    d: 'd',
    secondsLived: 'seconds lived',
    invalidBirthDate: 'Select a valid birth date in the past.',
    nextBirthday: 'Next Birthday',
    daysUnit: 'days',
    turningOn: (age, dt) => `Turning ${age} on ${dt}`,
    totalDaysLived: 'Total Days Lived',
    weeksUnit: 'weeks',
    totalHoursLived: 'Total Hours Lived',
    continuousTime: 'Continuous chronological time',
    milestonesTitle: 'Shareable Life Milestones',
    reached: 'Reached',
    upcoming: 'Upcoming',
    copyMilestone: 'Copy milestone',
    milestone10k: (n) => `${n} Days Alive`,
    milestoneNextDays: (n) => `${n} Days Milestone`,
    milestone1bSec: '1 Billion Seconds Old',
    milestone15k: (n) => `${n} Days Alive`,
    shareMilestoneText: (lbl, dt) => `${lbl}: ${dt} — calculated on Time 941`
  },
  zh: {
    ariaLabel: '精确年龄计算器',
    eyebrow: '精确时间计时',
    title: '精确年龄与人生里程碑计算器',
    subtitle: '精确到秒的实时年龄计数器、下次生日倒计时、已度过总天数，以及可分享的人生第 10,000 天或第 10 亿秒里程碑。',
    dobLabel: '出生日期',
    bornOnWeekday: (w) => `出生在${w}`,
    yrs: '岁',
    mo: '个月',
    d: '天',
    secondsLived: '已度过秒数',
    invalidBirthDate: '请选择过去的有效出生日期。',
    nextBirthday: '下次生日',
    daysUnit: '天',
    turningOn: (age, dt) => `${dt} 满 ${age} 岁`,
    totalDaysLived: '已度过总天数',
    weeksUnit: '周',
    totalHoursLived: '已度过总小时数',
    continuousTime: '连续精确时间流逝',
    milestonesTitle: '可分享的人生里程碑',
    reached: '已达成',
    upcoming: '即将到来',
    copyMilestone: '复制里程碑',
    milestone10k: (n) => `人生第 ${n} 天`,
    milestoneNextDays: (n) => `${n} 天里程碑`,
    milestone1bSec: '10亿秒纪念',
    milestone15k: (n) => `人生第 ${n} 天`,
    shareMilestoneText: (lbl, dt) => `${lbl}：${dt} — 计算自 Time 941`
  },
  hi: {
    ariaLabel: 'सटीक आयु कैलकुलेटर',
    eyebrow: 'कालानुक्रमिक सटीकता',
    title: 'सटीक आयु और जीवन मील के पत्थर कैलकुलेटर',
    subtitle: 'सेकंड तक लाइव आयु काउंटर, अगले जन्मदिन की उलटी गिनती, कुल जीवित दिन, और 10,000वाँ दिन या 1 अरबवाँ सेकंड जैसे साझा करने योग्य मील के पत्थर।',
    dobLabel: 'जन्म तिथि',
    bornOnWeekday: (w) => `जन्म दिन: ${w}`,
    yrs: 'वर्ष',
    mo: 'माह',
    d: 'दिन',
    secondsLived: 'सेकंड जीवित',
    invalidBirthDate: 'कृपया भूतकाल की कोई मान्य जन्म तिथि चुनें।',
    nextBirthday: 'अगला जन्मदिन',
    daysUnit: 'दिन',
    turningOn: (age, dt) => `${dt} को ${age} वर्ष के होंगे`,
    totalDaysLived: 'कुल जीवित दिन',
    weeksUnit: 'सप्ताह',
    totalHoursLived: 'कुल जीवित घंटे',
    continuousTime: 'निरंतर कालानुक्रमिक समय',
    milestonesTitle: 'साझा करने योग्य जीवन के मील के पत्थर',
    reached: 'पूरा हुआ',
    upcoming: 'आगामी',
    copyMilestone: 'मील का पत्थर कॉपी करें',
    milestone10k: (n) => `${n} दिन जीवित`,
    milestoneNextDays: (n) => `${n} दिन का मील का पत्थर`,
    milestone1bSec: '1 अरब सेकंड पूरे',
    milestone15k: (n) => `${n} दिन जीवित`,
    shareMilestoneText: (lbl, dt) => `${lbl}: ${dt} — Time 941 पर परिकलित`
  },
  ar: {
    ariaLabel: 'حاسبة العمر الدقيق',
    eyebrow: 'دقة زمنية متناهية',
    title: 'حاسبة العمر الدقيق ومعالم الحياة',
    subtitle: 'عدّاد عمر مباشر بالثانية، وعدّ تنازلي لعيد ميلادك القادم، وإجمالي الأيام التي عشتها، ومعالم قابلة للمشاركة مثل يومك الـ 10,000 أو مليارك الأول من الثواني.',
    dobLabel: 'تاريخ الميلاد',
    bornOnWeekday: (w) => `وُلدت يوم ${w}`,
    yrs: 'سنة',
    mo: 'شهر',
    d: 'يوم',
    secondsLived: 'ثانية عشتها',
    invalidBirthDate: 'اختر تاريخ ميلاد صالحاً في الماضي.',
    nextBirthday: 'عيد الميلاد القادم',
    daysUnit: 'أيام',
    turningOn: (age, dt) => `تُتم ${age} عاماً في ${dt}`,
    totalDaysLived: 'إجمالي الأيام المعاشة',
    weeksUnit: 'أسابيع',
    totalHoursLived: 'إجمالي الساعات المعاشة',
    continuousTime: 'وقت زمني متواصل',
    milestonesTitle: 'معالم الحياة القابلة للمشاركة',
    reached: 'تحقق',
    upcoming: 'قادم',
    copyMilestone: 'نسخ المعلم',
    milestone10k: (n) => `${n} يوم على قيد الحياة`,
    milestoneNextDays: (n) => `معلم ${n} يوم`,
    milestone1bSec: 'مليار ثانية من العمر',
    milestone15k: (n) => `${n} يوم على قيد الحياة`,
    shareMilestoneText: (lbl, dt) => `${lbl}: ${dt} — محسوب عبر Time 941`
  },
  fr: {
    ariaLabel: 'Calculateur d’Âge Exact',
    eyebrow: 'Précision Chronologique',
    title: 'Calculateur d’Âge Exact et Jalons de Vie',
    subtitle: 'Compteur d’âge en direct à la seconde près, compte à rebours du prochain anniversaire, total de jours vécus et jalons partageables comme votre 10 000e jour ou votre milliardième seconde.',
    dobLabel: 'Date de naissance',
    bornOnWeekday: (w) => `Né(e) un ${w}`,
    yrs: 'ans',
    mo: 'mois',
    d: 'j',
    secondsLived: 'secondes vécues',
    invalidBirthDate: 'Sélectionnez une date de naissance valide dans le passé.',
    nextBirthday: 'Prochain anniversaire',
    daysUnit: 'jours',
    turningOn: (age, dt) => `${age} ans le ${dt}`,
    totalDaysLived: 'Total de jours vécus',
    weeksUnit: 'semaines',
    totalHoursLived: 'Heures vécues',
    continuousTime: 'Temps chronologique continu',
    milestonesTitle: 'Jalons Chronologiques Partageables',
    reached: 'Atteint',
    upcoming: 'À venir',
    copyMilestone: 'Copier le jalon',
    milestone10k: (n) => `${n} jours de vie`,
    milestoneNextDays: (n) => `Cap des ${n} jours`,
    milestone1bSec: '1 milliard de secondes',
    milestone15k: (n) => `${n} jours de vie`,
    shareMilestoneText: (lbl, dt) => `${lbl} : ${dt} — calculé sur Time 941`
  },
  bn: {
    ariaLabel: 'সঠিক বয়স ক্যালকুলেটর',
    eyebrow: 'কালানুক্রমিক সূক্ষ্মতা',
    title: 'সঠিক বয়স ও জীবনের মাইলফলক ক্যালকুলেটর',
    subtitle: 'সেকেন্ড পর্যন্ত লাইভ বয়স গণনা, পরবর্তী জন্মদিনের কাউন্টডাউন, মোট বেঁচে থাকা দিন এবং ১০,০০০তম দিন বা ১ বিলিয়ন সেকেন্ডের মতো শেয়ারযোগ্য মাইলফলক।',
    dobLabel: 'জন্ম তারিখ',
    bornOnWeekday: (w) => `জন্মবার: ${w}`,
    yrs: 'বছর',
    mo: 'মাস',
    d: 'দিন',
    secondsLived: 'সেকেন্ড অতিবাহিত',
    invalidBirthDate: 'অতীতের একটি বৈধ জন্ম তারিখ নির্বাচন করুন।',
    nextBirthday: 'পরবর্তী জন্মদিন',
    daysUnit: 'দিন',
    turningOn: (age, dt) => `${dt} তারিখে ${age} বছর পূর্ণ হবে`,
    totalDaysLived: 'মোট অতিবাহিত দিন',
    weeksUnit: 'সপ্তাহ',
    totalHoursLived: 'মোট অতিবাহিত ঘণ্টা',
    continuousTime: 'নিরবচ্ছিন্ন কালানুক্রমিক সময়',
    milestonesTitle: 'শেয়ারযোগ্য জীবনের মাইলফলক',
    reached: 'অর্জিত',
    upcoming: 'আসন্ন',
    copyMilestone: 'মাইলফলক কপি করুন',
    milestone10k: (n) => `${n} দিন পূর্ণ`,
    milestoneNextDays: (n) => `${n} দিনের মাইলফলক`,
    milestone1bSec: '১ বিলিয়ন সেকেন্ড পূর্ণ',
    milestone15k: (n) => `${n} দিন পূর্ণ`,
    shareMilestoneText: (lbl, dt) => `${lbl}: ${dt} — Time 941-এ গণনা করা হয়েছে`
  },
  pt: {
    ariaLabel: 'Calculadora de Idade Exata',
    eyebrow: 'Precisão Cronológica',
    title: 'Calculadora de Idade Exata e Marcos',
    subtitle: 'Contador de idade exata ao segundo, contagem regressiva para o próximo aniversário, total de dias vividos e marcos compartilháveis como seu 10.000º dia ou 1 bilhão de segundos.',
    dobLabel: 'Data de nascimento',
    bornOnWeekday: (w) => `Nascido em uma ${w}`,
    yrs: 'anos',
    mo: 'm',
    d: 'd',
    secondsLived: 'segundos vividos',
    invalidBirthDate: 'Selecione uma data de nascimento válida no passado.',
    nextBirthday: 'Próximo aniversário',
    daysUnit: 'dias',
    turningOn: (age, dt) => `Faz ${age} anos em ${dt}`,
    totalDaysLived: 'Total de dias vividos',
    weeksUnit: 'semanas',
    totalHoursLived: 'Horas vividas',
    continuousTime: 'Tempo cronológico contínuo',
    milestonesTitle: 'Marcos de Vida Compartilháveis',
    reached: 'Alcançado',
    upcoming: 'Em breve',
    copyMilestone: 'Copiar marco',
    milestone10k: (n) => `${n} dias de vida`,
    milestoneNextDays: (n) => `Marco de ${n} dias`,
    milestone1bSec: '1 bilhão de segundos',
    milestone15k: (n) => `${n} dias de vida`,
    shareMilestoneText: (lbl, dt) => `${lbl}: ${dt} — calculado no Time 941`
  },
  ru: {
    ariaLabel: 'Калькулятор точного возраста',
    eyebrow: 'Хронологическая точность',
    title: 'Калькулятор точного возраста и жизненных вех',
    subtitle: 'Живой счётчик возраста до секунды, обратный отсчёт до дня рождения, общее число прожитых дней и памятные вехи: 10 000 дней или 1 миллиард секунд.',
    dobLabel: 'Дата рождения',
    bornOnWeekday: (w) => `День рождения: ${w}`,
    yrs: 'л.',
    mo: 'мес.',
    d: 'дн.',
    secondsLived: 'секунд прожито',
    invalidBirthDate: 'Выберите корректную дату рождения в прошлом.',
    nextBirthday: 'Следующий день рождения',
    daysUnit: 'дн.',
    turningOn: (age, dt) => `Исполнится ${age} (${dt})`,
    totalDaysLived: 'Всего прожито дней',
    weeksUnit: 'недель',
    totalHoursLived: 'Прожито часов',
    continuousTime: 'Непрерывное хронологическое время',
    milestonesTitle: 'Памятные жизненные вехи',
    reached: 'Достигнуто',
    upcoming: 'Предстоит',
    copyMilestone: 'Скопировать веху',
    milestone10k: (n) => `${n} дней жизни`,
    milestoneNextDays: (n) => `Рубеж ${n} дней`,
    milestone1bSec: '1 миллиард секунд жизни',
    milestone15k: (n) => `${n} дней жизни`,
    shareMilestoneText: (lbl, dt) => `${lbl}: ${dt} — рассчитано в Time 941`
  },
  ja: {
    ariaLabel: '正確な年齢計算ツール',
    eyebrow: '高精度クロノロジー',
    title: '正確な年齢 ＆ 人生のマイルストーン計算',
    subtitle: '秒単位のリアルタイム年齢カウンター、次の誕生日までのカウントダウン、累計生存日数、生後10,000日や10億秒などの記念日を計算します。',
    dobLabel: '生年月日',
    bornOnWeekday: (w) => `誕生曜日：${w}`,
    yrs: '歳',
    mo: 'ヶ月',
    d: '日',
    secondsLived: '秒経過',
    invalidBirthDate: '過去の有効な生年月日を選択してください。',
    nextBirthday: '次の誕生日',
    daysUnit: '日',
    turningOn: (age, dt) => `${dt} に ${age} 歳になります`,
    totalDaysLived: '累計生存日数',
    weeksUnit: '週間',
    totalHoursLived: '累計生存時間',
    continuousTime: '連続した経過時間',
    milestonesTitle: 'シェアできる人生のマイルストーン',
    reached: '達成済み',
    upcoming: 'これから',
    copyMilestone: 'マイルストーンをコピー',
    milestone10k: (n) => `生後 ${n} 日`,
    milestoneNextDays: (n) => `生後 ${n} 日記念`,
    milestone1bSec: '生後10億秒',
    milestone15k: (n) => `生後 ${n} 日`,
    shareMilestoneText: (lbl, dt) => `${lbl}：${dt} — Time 941 で計算`
  }
};

// ── Timer ──
export interface TimerUi {
  subtitle: string;
  timeIsUp: string;
  presetMin: (mins: number) => string;
}

export const TIMER_UI: Record<LanguageCode, TimerUi> = {
  es: {
    subtitle: 'Sigue activo en segundo plano aunque navegues por Time 941.',
    timeIsUp: 'Tiempo completado',
    presetMin: (mins) => `${mins}m`
  },
  en: {
    subtitle: 'Keeps running in the background while you navigate Time 941.',
    timeIsUp: 'Time is up',
    presetMin: (mins) => `${mins}m`
  },
  zh: {
    subtitle: '在您浏览 Time 941 其他页面时仍会在后台持续运行。',
    timeIsUp: '时间到',
    presetMin: (mins) => `${mins}分`
  },
  hi: {
    subtitle: 'जब आप Time 941 पर अन्य अनुभाग ब्राउज़ करते हैं तब भी यह पृष्ठभूमि में चलता रहता है।',
    timeIsUp: 'समय पूरा हुआ',
    presetMin: (mins) => `${mins}मि`
  },
  ar: {
    subtitle: 'يستمر في العمل في الخلفية أثناء تنقلك داخل Time 941.',
    timeIsUp: 'انتهى الوقت',
    presetMin: (mins) => `${mins}د`
  },
  fr: {
    subtitle: 'Continue de fonctionner en arrière-plan pendant que vous naviguez sur Time 941.',
    timeIsUp: 'Temps écoulé',
    presetMin: (mins) => `${mins} min`
  },
  bn: {
    subtitle: 'আপনি Time 941-এর অন্য অংশ ব্রাউজ করার সময়ও এটি ব্যাকগ্রাউন্ডে চলতে থাকে।',
    timeIsUp: 'সময় শেষ',
    presetMin: (mins) => `${mins}মি`
  },
  pt: {
    subtitle: 'Continua ativo em segundo plano enquanto você navega pelo Time 941.',
    timeIsUp: 'Tempo esgotado',
    presetMin: (mins) => `${mins}m`
  },
  ru: {
    subtitle: 'Продолжает работать в фоновом режиме, пока вы просматриваете Time 941.',
    timeIsUp: 'Время вышло',
    presetMin: (mins) => `${mins} мин`
  },
  ja: {
    subtitle: 'Time 941 内の他の画面へ移動してもバックグラウンドで動作し続けます。',
    timeIsUp: '時間になりました',
    presetMin: (mins) => `${mins}分`
  }
};

// ── Stopwatch ──
export interface StopwatchUi {
  lap: string;
}

export const STOPWATCH_UI: Record<LanguageCode, StopwatchUi> = {
  es: { lap: 'Vuelta' },
  en: { lap: 'Lap' },
  zh: { lap: '计次' },
  hi: { lap: 'लैप' },
  ar: { lap: 'دورة' },
  fr: { lap: 'Tour' },
  bn: { lap: 'ল্যাপ' },
  pt: { lap: 'Volta' },
  ru: { lap: 'Круг' },
  ja: { lap: 'ラップ' }
};

// ── Alarm ──
export interface AlarmUi {
  subtitle: string;
  dismiss: string;
  hour24Label: string;
  hour12Label: string;
  minuteLabel: string;
  labelOptional: string;
  placeholder: string;
  testTone: string;
  addAlarm: string;
  noAlarms: string;
  on: string;
  off: string;
  deleteAlarm: string;
  defaultAlarmLabel: string;
}

export const ALARM_UI: Record<LanguageCode, AlarmUi> = {
  es: {
    subtitle: 'Las alarmas siguen activas aunque navegues a otras secciones de Time 941.',
    dismiss: 'Detener',
    hour24Label: 'Hora (0–23)',
    hour12Label: 'Hora (1–12)',
    minuteLabel: 'Minuto (0–59)',
    labelOptional: 'Etiqueta (opcional)',
    placeholder: 'Reunión diaria, Bloque de enfoque...',
    testTone: 'Probar tono',
    addAlarm: 'Crear alarma',
    noAlarms: 'No tienes alarmas programadas.',
    on: 'Activa',
    off: 'Pausada',
    deleteAlarm: 'Eliminar alarma',
    defaultAlarmLabel: 'Alarma'
  },
  en: {
    subtitle: 'Alarms stay active even as you browse other tabs in Time 941.',
    dismiss: 'Dismiss',
    hour24Label: 'Hour (0–23)',
    hour12Label: 'Hour (1–12)',
    minuteLabel: 'Minute (0–59)',
    labelOptional: 'Label (optional)',
    placeholder: 'Standup meeting, Focus block...',
    testTone: 'Test tone',
    addAlarm: 'Add alarm',
    noAlarms: 'No alarms configured yet.',
    on: 'On',
    off: 'Off',
    deleteAlarm: 'Delete alarm',
    defaultAlarmLabel: 'Alarm'
  },
  zh: {
    subtitle: '在您浏览 Time 941 的其他标签页时，闹钟仍会保持激活状态。',
    dismiss: '关闭',
    hour24Label: '小时 (0–23)',
    hour12Label: '小时 (1–12)',
    minuteLabel: '分钟 (0–59)',
    labelOptional: '标签（可选）',
    placeholder: '每日站会、专注时段...',
    testTone: '测试铃声',
    addAlarm: '添加闹钟',
    noAlarms: '暂未设置闹钟。',
    on: '开启',
    off: '关闭',
    deleteAlarm: '删除闹钟',
    defaultAlarmLabel: '闹钟'
  },
  hi: {
    subtitle: 'जब आप Time 941 में अन्य टैब ब्राउज़ करते हैं तब भी अलार्म सक्रिय रहते हैं।',
    dismiss: 'बंद करें',
    hour24Label: 'घंटा (0–23)',
    hour12Label: 'घंटा (1–12)',
    minuteLabel: 'मिनट (0–59)',
    labelOptional: 'लेबल (वैकल्पिक)',
    placeholder: 'स्टैंडअप मीटिंग, फ़ोकस ब्लॉक...',
    testTone: 'ध्वनि जाँचें',
    addAlarm: 'अलार्म जोड़ें',
    noAlarms: 'अभी कोई अलार्म सेट नहीं है।',
    on: 'चालू',
    off: 'बंद',
    deleteAlarm: 'अलार्म हटाएँ',
    defaultAlarmLabel: 'अलार्म'
  },
  ar: {
    subtitle: 'تبقى المنبهات نشطة حتى أثناء تصفحك لأقسام أخرى في Time 941.',
    dismiss: 'إيقاف',
    hour24Label: 'الساعة (0–23)',
    hour12Label: 'الساعة (1–12)',
    minuteLabel: 'الدقيقة (0–59)',
    labelOptional: 'التسمية (اختياري)',
    placeholder: 'اجتماع يومي، فترة تركيز...',
    testTone: 'اختبار النغمة',
    addAlarm: 'إضافة منبّه',
    noAlarms: 'لم يتم ضبط أي منبهات بعد.',
    on: 'مُفعّل',
    off: 'متوقف',
    deleteAlarm: 'حذف المنبّه',
    defaultAlarmLabel: 'منبّه'
  },
  fr: {
    subtitle: 'Les alarmes restent actives même lorsque vous naviguez sur d’autres onglets de Time 941.',
    dismiss: 'Arrêter',
    hour24Label: 'Heure (0–23)',
    hour12Label: 'Heure (1–12)',
    minuteLabel: 'Minute (0–59)',
    labelOptional: 'Libellé (facultatif)',
    placeholder: 'Réunion quotidienne, Session focus...',
    testTone: 'Tester la sonnerie',
    addAlarm: 'Ajouter l’alarme',
    noAlarms: 'Aucune alarme configurée pour le moment.',
    on: 'Activée',
    off: 'Désactivée',
    deleteAlarm: 'Supprimer l’alarme',
    defaultAlarmLabel: 'Alarme'
  },
  bn: {
    subtitle: 'আপনি Time 941-এর অন্যান্য ট্যাব ব্রাউজ করার সময়ও অ্যালার্মগুলো সক্রিয় থাকে।',
    dismiss: 'বন্ধ করুন',
    hour24Label: 'ঘণ্টা (0–23)',
    hour12Label: 'ঘণ্টা (1–12)',
    minuteLabel: 'মিনিট (0–59)',
    labelOptional: 'লেবেল (ঐচ্ছিক)',
    placeholder: 'স্ট্যান্ডআপ মিটিং, ফোকাস ব্লক...',
    testTone: 'টোন পরীক্ষা করুন',
    addAlarm: 'অ্যালার্ম যোগ করুন',
    noAlarms: 'এখনো কোনো অ্যালার্ম সেট করা হয়নি।',
    on: 'চালু',
    off: 'বন্ধ',
    deleteAlarm: 'অ্যালার্ম মুছুন',
    defaultAlarmLabel: 'অ্যালার্ম'
  },
  pt: {
    subtitle: 'Os alarmes permanecem ativos mesmo quando você navega por outras abas no Time 941.',
    dismiss: 'Dispensar',
    hour24Label: 'Hora (0–23)',
    hour12Label: 'Hora (1–12)',
    minuteLabel: 'Minuto (0–59)',
    labelOptional: 'Rótulo (opcional)',
    placeholder: 'Reunião diária, Bloco de foco...',
    testTone: 'Testar toque',
    addAlarm: 'Adicionar alarme',
    noAlarms: 'Nenhum alarme configurado ainda.',
    on: 'Ligado',
    off: 'Desligado',
    deleteAlarm: 'Excluir alarme',
    defaultAlarmLabel: 'Alarme'
  },
  ru: {
    subtitle: 'Будильники продолжают работать, даже если вы переходите на другие вкладки Time 941.',
    dismiss: 'Отключить',
    hour24Label: 'Час (0–23)',
    hour12Label: 'Час (1–12)',
    minuteLabel: 'Минута (0–59)',
    labelOptional: 'Название (необязательно)',
    placeholder: 'Ежедневный созвон, Фокус-блок...',
    testTone: 'Проверить звук',
    addAlarm: 'Добавить будильник',
    noAlarms: 'Будильники пока не настроены.',
    on: 'Вкл.',
    off: 'Выкл.',
    deleteAlarm: 'Удалить будильник',
    defaultAlarmLabel: 'Будильник'
  },
  ja: {
    subtitle: 'Time 941 内の他のタブを閲覧していても、アラームは有効なまま維持されます。',
    dismiss: '停止',
    hour24Label: '時 (0–23)',
    hour12Label: '時 (1–12)',
    minuteLabel: '分 (0–59)',
    labelOptional: 'ラベル（任意）',
    placeholder: '朝会、集中タイム...',
    testTone: '音をテスト',
    addAlarm: 'アラームを追加',
    noAlarms: 'アラームはまだ設定されていません。',
    on: 'オン',
    off: 'オフ',
    deleteAlarm: 'アラームを削除',
    defaultAlarmLabel: 'アラーム'
  }
};
