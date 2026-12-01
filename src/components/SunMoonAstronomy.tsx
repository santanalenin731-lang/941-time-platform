import React, { useEffect, useMemo, useState } from 'react';
import {
  Sunrise,
  Sunset,
  Sun,
  Moon,
  Camera,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Compass,
  Eye
} from 'lucide-react';
import { CITIES_DATABASE, City } from '../data/cities';
import { calculateSunTimes, getOffsetMinutesForTimezone } from '../lib/timeEngine';
import {
  getLunarPhase,
  getLunarCycleMilestones,
  getLunarDistanceInfo,
  calculateMoonTimes,
  calculatePhotographyWindows
} from '../lib/dateAstronomy';
import { useLanguage, getTranslatedCity, getTranslatedCountry, LanguageCode } from '../lib/i18n.tsx';
import '../styles/tools.css';
import { RealisticMoon3D } from './RealisticMoon3D';
import { ToolGuide } from './ToolGuide';

interface SunMoonAstronomyProps {
  initialCity?: City;
}

interface AstroStrings {
  badge: string;
  title: (city: string) => string;
  subtitle: string;
  selectLocation: string;
  daylightNow: string;
  nighttimeNow: string;
  sunrise: string;
  solarNoon: string;
  sunset: string;
  dayLength: string;
  photoHeading: string;
  blueMorning: string;
  goldMorning: string;
  goldEvening: string;
  blueEvening: string;
  currentLunar: string;
  illuminated: string;
  age: string;
  days: string;
  dragHint: string;
  hemisphereN: string;
  hemisphereS: string;
  simulate: string;
  stopSim: string;
  resetToday: string;
  moonrise: string;
  moonset: string;
  distance: string;
  darkSky: string;
  darkSkyNone: string;
  supermoon: string;
  micromoon: string;
  cycleTimeline: string;
  phases: [string, string, string, string, string, string, string, string];
  fullMoonNames: [string, string, string, string, string, string, string, string, string, string, string, string];
}

const ASTRO_STRINGS: Record<LanguageCode, AstroStrings> = {
  es: {
    badge: 'ASTRONOMÍA SOLAR Y LUNAR',
    title: (c) => `Amanecer, Hora Dorada y Fase Lunar en ${c}`,
    subtitle: 'Efemérides solares NOAA, ventanas de fotografía, Luna 3D interactiva, salida/puesta lunar y cielo oscuro.',
    selectLocation: 'Seleccionar ubicación',
    daylightNow: 'De día ahora',
    nighttimeNow: 'De noche ahora',
    sunrise: 'Amanecer',
    solarNoon: 'Mediodía Solar',
    sunset: 'Atardecer',
    dayLength: 'Duración del Día',
    photoHeading: 'Hora Dorada y Hora Azul (Fotografía)',
    blueMorning: 'Hora Azul (Mañana)',
    goldMorning: 'Hora Dorada (Mañana)',
    goldEvening: 'Hora Dorada (Tarde)',
    blueEvening: 'Hora Azul (Tarde)',
    currentLunar: 'Fase Lunar en 3D',
    illuminated: 'iluminada',
    age: 'Edad',
    days: 'días',
    dragHint: 'Arrastra la Luna para explorar cráteres · Al soltar vuelve a la cara visible',
    hemisphereN: 'Vista Hemisferio Norte',
    hemisphereS: 'Vista Hemisferio Sur',
    simulate: 'Simular ciclo (29.5d)',
    stopSim: 'Pausar ciclo',
    resetToday: 'Hoy',
    moonrise: 'Salida de la Luna',
    moonset: 'Puesta de la Luna',
    distance: 'Distancia Tierra–Luna',
    darkSky: 'Cielo Oscuro Ideal',
    darkSkyNone: 'Luna brillante toda la noche',
    supermoon: 'Superluna (Perigeo)',
    micromoon: 'Microluna (Apogeo)',
    cycleTimeline: 'Ciclo lunar actual',
    phases: ['Luna Nueva', 'Luna Creciente', 'Cuarto Creciente', 'Gibosa Creciente', 'Luna Llena', 'Gibosa Menguante', 'Cuarto Menguante', 'Luna Menguante'],
    fullMoonNames: ['Luna del Lobo', 'Luna de Nieve', 'Luna de Gusano', 'Luna Rosa', 'Luna de Flores', 'Luna de Fresa', 'Luna de Ciervo', 'Luna de Esturión', 'Luna de Cosecha', 'Luna del Cazador', 'Luna del Castor', 'Luna Fría']
  },
  en: {
    badge: 'SOLAR & LUNAR ASTRONOMY',
    title: (c) => `Sunrise, Golden Hour & Moon Phase in ${c}`,
    subtitle: 'NOAA solar ephemeris, photography light windows, interactive 3D Moon, moonrise/moonset, and dark-sky forecast.',
    selectLocation: 'Select Location',
    daylightNow: 'Daylight Now',
    nighttimeNow: 'Nighttime Now',
    sunrise: 'Sunrise',
    solarNoon: 'Solar Noon',
    sunset: 'Sunset',
    dayLength: 'Day Length',
    photoHeading: 'Golden Hour & Blue Hour (Photography)',
    blueMorning: 'Morning Blue Hour',
    goldMorning: 'Morning Golden Hour',
    goldEvening: 'Evening Golden Hour',
    blueEvening: 'Evening Blue Hour',
    currentLunar: '3D Lunar Phase',
    illuminated: 'illuminated',
    age: 'Age',
    days: 'days',
    dragHint: 'Drag the Moon to inspect craters · Snaps back on release',
    hemisphereN: 'Northern Hemisphere View',
    hemisphereS: 'Southern Hemisphere View',
    simulate: 'Simulate 29.5d Cycle',
    stopSim: 'Pause Cycle',
    resetToday: 'Today',
    moonrise: 'Moonrise',
    moonset: 'Moonset',
    distance: 'Earth–Moon Distance',
    darkSky: 'Dark-Sky Window',
    darkSkyNone: 'Bright Moon overnight',
    supermoon: 'Supermoon (Perigee)',
    micromoon: 'Micromoon (Apogee)',
    cycleTimeline: 'Current lunation cycle',
    phases: ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'],
    fullMoonNames: ['Wolf Moon', 'Snow Moon', 'Worm Moon', 'Pink Moon', 'Flower Moon', 'Strawberry Moon', 'Buck Moon', 'Sturgeon Moon', 'Harvest Moon', "Hunter's Moon", 'Beaver Moon', 'Cold Moon']
  },
  pt: {
    badge: 'ASTRONOMIA SOLAR E LUNAR',
    title: (c) => `Nascer do Sol, Hora Dourada e Fase da Lua em ${c}`,
    subtitle: 'Efemérides solares NOAA, janelas de fotografia, Lua 3D interativa, nascer/pôr lunar e céu escuro.',
    selectLocation: 'Selecionar localização',
    daylightNow: 'Dia agora',
    nighttimeNow: 'Noite agora',
    sunrise: 'Nascer do Sol',
    solarNoon: 'Meio-dia Solar',
    sunset: 'Pôr do Sol',
    dayLength: 'Duração do Dia',
    photoHeading: 'Hora Dourada e Hora Azul (Fotografia)',
    blueMorning: 'Hora Azul (Manhã)',
    goldMorning: 'Hora Dourada (Manhã)',
    goldEvening: 'Hora Dourada (Tarde)',
    blueEvening: 'Hora Azul (Tarde)',
    currentLunar: 'Fase Lunar em 3D',
    illuminated: 'iluminada',
    age: 'Idade',
    days: 'dias',
    dragHint: 'Arraste a Lua para ver crateras · Ao soltar retorna à face visível',
    hemisphereN: 'Vista Hemisfério Norte',
    hemisphereS: 'Vista Hemisfério Sul',
    simulate: 'Simular ciclo (29.5d)',
    stopSim: 'Pausar ciclo',
    resetToday: 'Hoje',
    moonrise: 'Nascer da Lua',
    moonset: 'Pôr da Lua',
    distance: 'Distância Terra–Lua',
    darkSky: 'Janela de Céu Escuro',
    darkSkyNone: 'Lua brilhante a noite toda',
    supermoon: 'Superlua (Perigeu)',
    micromoon: 'Microlua (Apogeu)',
    cycleTimeline: 'Ciclo lunar atual',
    phases: ['Lua Nova', 'Lua Crescente', 'Quarto Crescente', 'Gibosa Crescente', 'Lua Cheia', 'Gibosa Minguante', 'Quarto Minguante', 'Lua Minguante'],
    fullMoonNames: ['Lua do Lobo', 'Lua da Neve', 'Lua da Minhoca', 'Lua Rosa', 'Lua das Flores', 'Lua do Morango', 'Lua do Cervo', 'Lua do Esturjão', 'Lua da Colheita', 'Lua do Caçador', 'Lua do Castor', 'Lua Fria']
  },
  fr: {
    badge: 'ASTRONOMIE SOLAIRE ET LUNAIRE',
    title: (c) => `Lever du Soleil, Heure Dorée et Phase Lunaire à ${c}`,
    subtitle: 'Éphémérides solaires NOAA, fenêtres photo, Lune 3D interactive, lever/coucher lunaire et ciel noir.',
    selectLocation: 'Choisir une ville',
    daylightNow: 'Jour actuel',
    nighttimeNow: 'Nuit actuelle',
    sunrise: 'Lever du Soleil',
    solarNoon: 'Midi Solaire',
    sunset: 'Coucher du Soleil',
    dayLength: 'Durée du Jour',
    photoHeading: 'Heure Dorée et Heure Bleue (Photo)',
    blueMorning: 'Heure Bleue (Matin)',
    goldMorning: 'Heure Dorée (Matin)',
    goldEvening: 'Heure Dorée (Soir)',
    blueEvening: 'Heure Bleue (Soir)',
    currentLunar: 'Phase Lunaire 3D',
    illuminated: 'éclairée',
    age: 'Âge',
    days: 'jours',
    dragHint: 'Faites pivoter la Lune pour explorer les cratères',
    hemisphereN: 'Vue Hémisphère Nord',
    hemisphereS: 'Vue Hémisphère Sud',
    simulate: 'Simuler le cycle (29.5j)',
    stopSim: 'Pause',
    resetToday: 'Aujourd’hui',
    moonrise: 'Lever de Lune',
    moonset: 'Coucher de Lune',
    distance: 'Distance Terre–Lune',
    darkSky: 'Ciel Noir Idéal',
    darkSkyNone: 'Lune brillante toute la nuit',
    supermoon: 'Super Lune (Périgée)',
    micromoon: 'Microlune (Apogée)',
    cycleTimeline: 'Lunaison en cours',
    phases: ['Nouvelle Lune', 'Premier Croissant', 'Premier Quartier', 'Gibbeuse Croissante', 'Pleine Lune', 'Gibbeuse Décroissante', 'Dernier Quartier', 'Dernier Croissant'],
    fullMoonNames: ['Lune du Loup', 'Lune de Neige', 'Lune des Vers', 'Lune Rose', 'Lune des Fleurs', 'Lune des Fraises', 'Lune du Cerf', 'Lune de l’Esturgeon', 'Lune des Moissons', 'Lune du Chasseur', 'Lune du Castor', 'Lune Froide']
  },
  ru: {
    badge: 'СОЛНЕЧНАЯ И ЛУННАЯ АСТРОНОМИЯ',
    title: (c) => `Восход, золотой час и фаза Луны — ${c}`,
    subtitle: 'Солнечные эфемериды NOAA, окна для съёмки, интерактивная 3D-Луна, восход/заход Луны и тёмное небо.',
    selectLocation: 'Выбрать город',
    daylightNow: 'Сейчас день',
    nighttimeNow: 'Сейчас ночь',
    sunrise: 'Восход',
    solarNoon: 'Солнечный полдень',
    sunset: 'Закат',
    dayLength: 'Длина дня',
    photoHeading: 'Золотой и синий час (Фотосъёмка)',
    blueMorning: 'Утренний синий час',
    goldMorning: 'Утренний золотой час',
    goldEvening: 'Вечерний золотой час',
    blueEvening: 'Вечерний синий час',
    currentLunar: '3D-фаза Луны',
    illuminated: 'освещено',
    age: 'Возраст',
    days: 'дн.',
    dragHint: 'Вращайте Луну, чтобы рассмотреть кратеры',
    hemisphereN: 'Северное полушарие',
    hemisphereS: 'Южное полушарие',
    simulate: 'Симуляция (29.5д)',
    stopSim: 'Пауза',
    resetToday: 'Сегодня',
    moonrise: 'Восход Луны',
    moonset: 'Заход Луны',
    distance: 'Расстояние до Луны',
    darkSky: 'Окно тёмного неба',
    darkSkyNone: 'Яркая Луна всю ночь',
    supermoon: 'Суперлуние (Перигей)',
    micromoon: 'Микролуние (Апогей)',
    cycleTimeline: 'Текущий лунный цикл',
    phases: ['Новолуние', 'Молодая Луна', 'Первая четверть', 'Прибывающая Луна', 'Полнолуние', 'Убывающая Луна', 'Последняя четверть', 'Старая Луна'],
    fullMoonNames: ['Волчья Луна', 'Снежная Луна', 'Червячная Луна', 'Розовая Луна', 'Цветочная Луна', 'Клубничная Луна', 'Оленья Луна', 'Осетровая Луна', 'Урожайная Луна', 'Охотничья Луна', 'Бобровая Луна', 'Холодная Луна']
  },
  zh: {
    badge: '太阳与月球天文',
    title: (c) => `${c}日出、黄金时段与月相`,
    subtitle: 'NOAA 太阳历表、摄影光线窗口、交互式 3D 月球、月出月落及观星暗夜窗口。',
    selectLocation: '选择城市',
    daylightNow: '当前白天',
    nighttimeNow: '当前夜晚',
    sunrise: '日出',
    solarNoon: '太阳正午',
    sunset: '日落',
    dayLength: '昼长',
    photoHeading: '摄影黄金时段与蓝调时段',
    blueMorning: '清晨蓝调时段',
    goldMorning: '清晨黄金时段',
    goldEvening: '傍晚黄金时段',
    blueEvening: '傍晚蓝调时段',
    currentLunar: '3D 月相实景',
    illuminated: '照明度',
    age: '月龄',
    days: '天',
    dragHint: '拖动月球即可近距离观察环形山 · 松手自动复位',
    hemisphereN: '北半球视角',
    hemisphereS: '南半球视角',
    simulate: '模拟周期 (29.5天)',
    stopSim: '暂停',
    resetToday: '今天',
    moonrise: '月出时间',
    moonset: '月落时间',
    distance: '地月距离',
    darkSky: '理想暗夜观星窗',
    darkSkyNone: '整夜月光较亮',
    supermoon: '超级月亮（近地点）',
    micromoon: '微满月（远地点）',
    cycleTimeline: '当前朔望月周期',
    phases: ['新月', '蛾眉月', '上弦月', '盈凸月', '满月', '亏凸月', '下弦月', '残月'],
    fullMoonNames: ['狼月', '雪月', '虫月', '粉月', '花月', '草莓月', '雄鹿月', '鲟鱼月', '收获月', '猎人月', '河狸月', '寒月']
  },
  ja: {
    badge: '太陽・月の天体データ',
    title: (c) => `${c}の日の出・ゴールデンアワー・月相`,
    subtitle: 'NOAA 太陽暦、撮影マジックアワー、インタラクティブ 3D 月球、月の出・月の入り、暗夜ウィンドウ。',
    selectLocation: '都市を選択',
    daylightNow: '現在は昼',
    nighttimeNow: '現在は夜',
    sunrise: '日の出',
    solarNoon: '南中時刻',
    sunset: '日の入り',
    dayLength: '昼の長さ',
    photoHeading: 'ゴールデンアワー＆ブルーアワー（撮影）',
    blueMorning: '朝のブルーアワー',
    goldMorning: '朝のゴールデンアワー',
    goldEvening: '夕方のゴールデンアワー',
    blueEvening: '夕方のブルーアワー',
    currentLunar: '3D 月相ビュー',
    illuminated: '輝面比',
    age: '月齢',
    days: '日',
    dragHint: '月をドラッグしてクレーターを観察・離すと正面に戻ります',
    hemisphereN: '北半球からの見え方',
    hemisphereS: '南半球からの見え方',
    simulate: '周期を再生 (29.5日)',
    stopSim: '一時停止',
    resetToday: '今日',
    moonrise: '月の出',
    moonset: '月の入り',
    distance: '地球との距離',
    darkSky: '星空観察の暗夜帯',
    darkSkyNone: '一晩中月明かりあり',
    supermoon: 'スーパームーン（近地点）',
    micromoon: 'マイクロムーン（遠地点）',
    cycleTimeline: '今月の朔望サイクル',
    phases: ['新月', '三日月', '上弦の月', '十三夜月', '満月', '十六夜月', '下弦の月', '有明月'],
    fullMoonNames: ['ウルフムーン', 'スノームーン', 'ワームムーン', 'ピンクムーン', 'フラワームーン', 'ストロベリームーン', 'バックムーン', 'スタージョンムーン', 'ハーベストムーン', 'ハンターズムーン', 'ビーバームーン', 'コールドムーン']
  },
  ar: {
    badge: 'فلك الشمس والقمر',
    title: (c) => `الشروق والساعة الذهبية وأطوار القمر في ${c}`,
    subtitle: 'حسابات NOAA الشمسية، نوافذ التصوير، قمر ثلاثي الأبعاد تفاعلي، الشروق والغروب القمري والسماء المظلمة.',
    selectLocation: 'اختر الموقع',
    daylightNow: 'نهار الآن',
    nighttimeNow: 'ليل الآن',
    sunrise: 'الشروق',
    solarNoon: 'الزوال الشمسي',
    sunset: 'الغروب',
    dayLength: 'طول النهار',
    photoHeading: 'الساعة الذهبية والساعة الزرقاء (للتصوير)',
    blueMorning: 'الساعة الزرقاء (صباحًا)',
    goldMorning: 'الساعة الذهبية (صباحًا)',
    goldEvening: 'الساعة الذهبية (مساءً)',
    blueEvening: 'الساعة الزرقاء (مساءً)',
    currentLunar: 'القمر ثلاثي الأبعاد',
    illuminated: 'مضاء',
    age: 'العمر',
    days: 'يوم',
    dragHint: 'اسحب القمر لاستكشاف الفوهات · يعود تلقائيًا عند الإفلات',
    hemisphereN: 'منظور نصف الكرة الشمالي',
    hemisphereS: 'منظور نصف الكرة الجنوبي',
    simulate: 'محاكاة الدورة (29.5 ي)',
    stopSim: 'إيقاف مؤقت',
    resetToday: 'اليوم',
    moonrise: 'شروق القمر',
    moonset: 'غروب القمر',
    distance: 'المسافة بين الأرض والقمر',
    darkSky: 'نافذة السماء المظلمة',
    darkSkyNone: 'قمر ساطع طوال الليل',
    supermoon: 'قمر عملاق (الحضيض)',
    micromoon: 'قمر صغير (الأوج)',
    cycleTimeline: 'الدورة القمرية الحالية',
    phases: ['محاق', 'هلال متزايد', 'تربيع أول', 'أحدب متزايد', 'بدر', 'أحدب متناقص', 'تربيع ثانٍ', 'هلال متناقص'],
    fullMoonNames: ['قمر الذئب', 'قمر الثلج', 'قمر الدودة', 'القمر الوردي', 'قمر الزهور', 'قمر الفراولة', 'قمر الأيل', 'قمر الحفش', 'قمر الحصاد', 'قمر الصياد', 'قمر القندس', 'القمر البارد']
  },
  hi: {
    badge: 'सूर्य और चंद्र खगोल विज्ञान',
    title: (c) => `${c} में सूर्योदय, गोल्डन ऑवर और चंद्र कला`,
    subtitle: 'NOAA सौर गणना, फोटोग्राफी लाइट विंडो, इंटरैक्टिव 3D चंद्रमा, चंद्रोदय/चंद्रास्त और डार्क-स्काई समय।',
    selectLocation: 'स्थान चुनें',
    daylightNow: 'अभी दिन है',
    nighttimeNow: 'अभी रात है',
    sunrise: 'सूर्योदय',
    solarNoon: 'सौर दोपहर',
    sunset: 'सूर्यास्त',
    dayLength: 'दिन की अवधि',
    photoHeading: 'गोल्डन ऑवर और ब्लू ऑवर (फोटोग्राफी)',
    blueMorning: 'सुबह का ब्लू ऑवर',
    goldMorning: 'सुबह का गोल्डन ऑवर',
    goldEvening: 'शाम का गोल्डन ऑवर',
    blueEvening: 'शाम का ब्लू ऑवर',
    currentLunar: '3D चंद्र कला',
    illuminated: 'प्रकाशित',
    age: 'आयु',
    days: 'दिन',
    dragHint: 'क्रेटर देखने के लिए चंद्रमा को घुमाएँ · छोड़ने पर वापस केंद्रित होगा',
    hemisphereN: 'उत्तरी गोलार्ध दृश्य',
    hemisphereS: 'दक्षिणी गोलार्ध दृश्य',
    simulate: 'चक्र चलाएँ (29.5 दिन)',
    stopSim: 'रोकें',
    resetToday: 'आज',
    moonrise: 'चंद्रोदय',
    moonset: 'चंद्रास्त',
    distance: 'पृथ्वी–चंद्र दूरी',
    darkSky: 'आदर्श डार्क-स्काई समय',
    darkSkyNone: 'पूरी रात तेज़ चाँदनी',
    supermoon: 'सुपरमून (उपभू)',
    micromoon: 'माइक्रोमून (अपभू)',
    cycleTimeline: 'वर्तमान चंद्र चक्र',
    phases: ['अमावस्या', 'शुक्ल पक्ष बाला चंद्र', 'शुक्ल अष्टमी', 'शुक्ल पक्ष वर्धमान', 'पूर्णिमा', 'कृष्ण पक्ष क्षयमान', 'कृष्ण अष्टमी', 'कृष्ण पक्ष अंतिम चंद्र'],
    fullMoonNames: ['वुल्फ मून', 'स्नो मून', 'वर्म मून', 'पिंक मून', 'फ्लावर मून', 'स्ट्रॉबेरी मून', 'बक मून', 'स्टर्जन मून', 'हार्वेस्ट मून', 'हंटर्स मून', 'बीवर मून', 'कोल्ड मून']
  },
  bn: {
    badge: 'সৌর ও চান্দ্র জ্যোতির্বিজ্ঞান',
    title: (c) => `${c}-এ সূর্যোদয়, গোল্ডেন আওয়ার ও চন্দ্রকলা`,
    subtitle: 'NOAA সৌর হিসাব, ফটোগ্রাফি সময়, ইন্টারঅ্যাক্টিভ 3D চাঁদ, চন্দ্রোদয়/চন্দ্রাস্ত ও অন্ধকার আকাশের সময়।',
    selectLocation: 'শহর নির্বাচন করুন',
    daylightNow: 'এখন দিন',
    nighttimeNow: 'এখন রাত',
    sunrise: 'সূর্যোদয়',
    solarNoon: 'সৌর মধ্যাহ্ন',
    sunset: 'সূর্যাস্ত',
    dayLength: 'দিনের দৈর্ঘ্য',
    photoHeading: 'গোল্ডেন আওয়ার ও ব্লু আওয়ার (ফটোগ্রাফি)',
    blueMorning: 'সকালের ব্লু আওয়ার',
    goldMorning: 'সকালের গোল্ডেন আওয়ার',
    goldEvening: 'বিকেলের গোল্ডেন আওয়ার',
    blueEvening: 'সন্ধ্যার ব্লু আওয়ার',
    currentLunar: '3D চন্দ্রকলা',
    illuminated: 'আলোকিত',
    age: 'বয়স',
    days: 'দিন',
    dragHint: 'গর্ত দেখতে চাঁদটি ঘোরান · ছেড়ে দিলে সামনে ফিরে আসবে',
    hemisphereN: 'উত্তর গোলার্ধের দৃশ্য',
    hemisphereS: 'দক্ষিণ গোলার্ধের দৃশ্য',
    simulate: 'চক্র চালান (29.5 দিন)',
    stopSim: 'বিরতি',
    resetToday: 'আজ',
    moonrise: 'চন্দ্রোদয়',
    moonset: 'চন্দ্রাস্ত',
    distance: 'পৃথিবী–চাঁদ দূরত্ব',
    darkSky: 'আদর্শ অন্ধকার আকাশ',
    darkSkyNone: 'সারা রাত উজ্জ্বল চাঁদ',
    supermoon: 'সুপারমুন (অনুভূ)',
    micromoon: 'মাইক্রোমুন (অপভূ)',
    cycleTimeline: 'বর্তমান চান্দ্র চক্র',
    phases: ['অমাবস্যা', 'শুক্ল প্রতিপদ', 'শুক্লা অষ্টমী', 'শুক্লপক্ষ', 'পূর্ণিমা', 'কৃষ্ণপক্ষ', 'কৃষ্ণা অষ্টমী', 'ক্ষয়িষ্ণু চাঁদ'],
    fullMoonNames: ['উলফ মুন', 'স্নো মুন', 'ওয়ার্ম মুন', 'পিংক মুন', 'ফ্লাওয়ার মুন', 'স্ট্রবেরি মুন', 'বাক মুন', 'স্টার্জন মুন', 'হার্ভেস্ট মুন', 'হান্টার্স মুন', 'বিভার মুন', 'কোল্ড মুন']
  }
};

export const SunMoonAstronomy: React.FC<SunMoonAstronomyProps> = ({ initialCity }) => {
  const { language, languageInfo } = useLanguage();
  const t = ASTRO_STRINGS[language] ?? ASTRO_STRINGS.en;
  const now = useMemo(() => new Date(), []);

  const sortedCities = useMemo(
    () =>
      [...CITIES_DATABASE].sort((a, b) =>
        getTranslatedCity(a, language).localeCompare(getTranslatedCity(b, language))
      ),
    [language]
  );

  const [selectedCityId, setSelectedCityId] = useState<string>(initialCity?.id || 'santo-domingo');
  const city = useMemo(
    () => CITIES_DATABASE.find((c) => c.id === selectedCityId) || CITIES_DATABASE[0],
    [selectedCityId]
  );

  // Cycle simulator state (offset in days from today, 0 = real-time today)
  const [simOffsetDays, setSimOffsetDays] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  useEffect(() => {
    if (!isSimulating) return;
    const id = window.setInterval(() => {
      setSimOffsetDays((prev) => (prev + 0.18) % 29.53);
    }, 50);
    return () => window.clearInterval(id);
  }, [isSimulating]);

  const activeDate = useMemo(
    () => new Date(now.getTime() + simOffsetDays * 86_400_000),
    [now, simOffsetDays]
  );

  const sunTimes = useMemo(
    () => calculateSunTimes(city.lat, city.lng, city.timezone, now),
    [city.lat, city.lng, city.timezone, now]
  );
  const offsetMins = useMemo(
    () => getOffsetMinutesForTimezone(city.timezone, now),
    [city.timezone, now]
  );
  const photoWindows = useMemo(
    () => calculatePhotographyWindows(city.lat, city.lng, offsetMins, now),
    [city.lat, city.lng, offsetMins, now]
  );
  const lunar = useMemo(() => getLunarPhase(activeDate), [activeDate]);
  const milestones = useMemo(() => getLunarCycleMilestones(activeDate), [activeDate]);
  const distanceInfo = useMemo(() => getLunarDistanceInfo(activeDate), [activeDate]);
  const moonTimes = useMemo(
    () => calculateMoonTimes(city.lat, city.lng, offsetMins, activeDate, false),
    [city.lat, city.lng, offsetMins, activeDate]
  );

  const cityName = getTranslatedCity(city, language);
  const formatShortDate = (d: Date) =>
    new Intl.DateTimeFormat(languageInfo.locale, { month: 'short', day: 'numeric' }).format(d);
  const kmFormatted = new Intl.NumberFormat(languageInfo.locale).format(distanceInfo.distanceKm);

  return (
    <section className="tool-page" aria-label={t.title(cityName)}>
      <div className="tool-header">
        <span className="tool-eyebrow">
          <Sparkles size={13} aria-hidden="true" />
          <span>{t.badge}</span>
        </span>
        <h1 className="tool-title">{t.title(cityName)}</h1>
        <p className="tool-subtitle">{t.subtitle}</p>
      </div>

      {/* 3D Meridian Night Lunar Showcase */}
      <div className="moon-showcase">
        <div className="moon-showcase-grid">
          <div className="moon-stage-col">
            <RealisticMoon3D
              phaseFraction={lunar.phaseFraction}
              latitude={city.lat}
              ariaLabel={`${t.phases[lunar.phaseIndex]} — ${lunar.illuminationPercent}%`}
            />
            <span className="moon-stage-hint">{t.dragHint}</span>
          </div>

          <div className="moon-info-col">
            <div className="moon-badges-row">
              <span className="moon-pill">
                <Moon size={12} aria-hidden="true" />
                <span>{t.currentLunar}</span>
              </span>
              <span className="moon-pill moon-pill-subtle">
                <Compass size={12} aria-hidden="true" />
                <span>{city.lat < 0 ? t.hemisphereS : t.hemisphereN}</span>
              </span>
              {distanceInfo.isSupermoon && (
                <span className="moon-pill moon-pill-super">{t.supermoon}</span>
              )}
              {distanceInfo.isMicromoon && (
                <span className="moon-pill moon-pill-subtle">{t.micromoon}</span>
              )}
            </div>

            <h2 className="moon-phase-title">{t.phases[lunar.phaseIndex]}</h2>
            <p className="moon-phase-meta mono">
              {lunar.illuminationPercent}% {t.illuminated} · {t.age}: {lunar.ageDays} {t.days} · {t.fullMoonNames[distanceInfo.fullMoonMonthIndex]}
            </p>

            {/* 4-card Lunar Telemetry */}
            <div className="moon-telemetry-grid">
              <div className="moon-telemetry-card">
                <span className="moon-telemetry-label">{t.moonrise}</span>
                <span className="moon-telemetry-val mono">{moonTimes.moonrise}</span>
              </div>
              <div className="moon-telemetry-card">
                <span className="moon-telemetry-label">{t.moonset}</span>
                <span className="moon-telemetry-val mono">{moonTimes.moonset}</span>
              </div>
              <div className="moon-telemetry-card">
                <span className="moon-telemetry-label">{t.distance}</span>
                <span className="moon-telemetry-val mono">{kmFormatted} km</span>
              </div>
              <div className="moon-telemetry-card">
                <span className="moon-telemetry-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Eye size={12} aria-hidden="true" />
                  {t.darkSky}
                </span>
                <span className="moon-telemetry-val mono" style={{ fontSize: '0.86rem' }}>
                  {moonTimes.darkSkyWindow ?? t.darkSkyNone}
                </span>
              </div>
            </div>

            {/* 29.5d Cycle Simulator Controls */}
            <div className="moon-sim-bar">
              <button
                type="button"
                className="moon-sim-btn"
                onClick={() => setIsSimulating((s) => !s)}
              >
                {isSimulating ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                <span>{isSimulating ? t.stopSim : t.simulate}</span>
              </button>

              <input
                type="range"
                min={0}
                max={29.53}
                step={0.1}
                value={simOffsetDays}
                aria-label={t.simulate}
                className="moon-sim-slider"
                onChange={(e) => {
                  setIsSimulating(false);
                  setSimOffsetDays(Number(e.target.value));
                }}
              />

              {simOffsetDays > 0 && (
                <button
                  type="button"
                  className="moon-sim-reset"
                  onClick={() => {
                    setIsSimulating(false);
                    setSimOffsetDays(0);
                  }}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>{t.resetToday}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 4-Milestone Lunation Timeline */}
        <div className="moon-timeline">
          <div className="moon-timeline-track" aria-hidden="true">
            <div
              className="moon-timeline-fill"
              style={{ width: `${Math.round(milestones.cycleProgress * 100)}%` }}
            />
            <span
              className="moon-timeline-dot"
              style={{ left: `${Math.round(milestones.cycleProgress * 100)}%` }}
            />
          </div>

          <div className="moon-timeline-labels">
            <div className="moon-milestone">
              <span className="moon-milestone-name">{t.phases[0]}</span>
              <span className="moon-milestone-date mono">{formatShortDate(milestones.newMoon)}</span>
            </div>
            <div className="moon-milestone">
              <span className="moon-milestone-name">{t.phases[2]}</span>
              <span className="moon-milestone-date mono">{formatShortDate(milestones.firstQuarter)}</span>
            </div>
            <div className="moon-milestone">
              <span className="moon-milestone-name">{t.phases[4]}</span>
              <span className="moon-milestone-date mono">{formatShortDate(milestones.fullMoon)}</span>
            </div>
            <div className="moon-milestone">
              <span className="moon-milestone-name">{t.phases[6]}</span>
              <span className="moon-milestone-date mono">{formatShortDate(milestones.lastQuarter)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Location Selector */}
      <div className="surface-card tool-stage-card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div style={{ flex: '1 1 260px' }}>
          <label htmlFor="astro-city" className="tool-pane-label">
            {t.selectLocation}
          </label>
          <select
            id="astro-city"
            className="tool-select"
            value={selectedCityId}
            onChange={(e) => setSelectedCityId(e.target.value)}
          >
            {sortedCities.map((c) => (
              <option key={c.id} value={c.id}>
                {getTranslatedCity(c, language)} — {getTranslatedCountry(c.countryCode, languageInfo.locale, c.country)} ({c.lat.toFixed(1)}°, {c.lng.toFixed(1)}°)
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <span className="hero-meta-pill">
            {city.lat.toFixed(2)}°, {city.lng.toFixed(2)}°
          </span>
          <span
            className="hero-meta-pill"
            style={{
              background: sunTimes.isDaylight ? 'var(--status-solar-soft)' : 'var(--accent-soft)',
              color: sunTimes.isDaylight ? 'var(--status-solar)' : 'var(--accent-primary)',
              borderColor: 'transparent'
            }}
          >
            {sunTimes.isDaylight ? t.daylightNow : t.nighttimeNow}
          </span>
        </div>
      </div>

      {/* Solar Telemetry Grid */}
      <div className="tool-metrics-grid">
        <div className="tool-metric-card">
          <span className="tool-metric-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Sunrise size={14} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
            {t.sunrise}
          </span>
          <span className="tool-metric-value">{sunTimes.sunrise}</span>
        </div>

        <div className="tool-metric-card">
          <span className="tool-metric-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Sun size={14} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
            {t.solarNoon}
          </span>
          <span className="tool-metric-value">{sunTimes.solarNoon}</span>
        </div>

        <div className="tool-metric-card">
          <span className="tool-metric-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Sunset size={14} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            {t.sunset}
          </span>
          <span className="tool-metric-value">{sunTimes.sunset}</span>
        </div>

        <div className="tool-metric-card">
          <span className="tool-metric-label">{t.dayLength}</span>
          <span className="tool-metric-value">{sunTimes.dayLength}</span>
        </div>
      </div>

      {/* Photography Golden & Blue Hours */}
      <div className="surface-card tool-stage-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
          <Camera size={16} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
            {t.photoHeading}
          </h2>
        </div>

        <div className="tool-metrics-grid" style={{ marginBottom: 0 }}>
          <div className="tool-metric-card" style={{ background: 'var(--surface-subtle)' }}>
            <span className="tool-metric-label">{t.blueMorning}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem' }}>{photoWindows.blueHourMorning}</span>
          </div>
          <div className="tool-metric-card" style={{ background: 'var(--status-solar-soft)' }}>
            <span className="tool-metric-label">{t.goldMorning}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem' }}>{photoWindows.goldenHourMorning}</span>
          </div>
          <div className="tool-metric-card" style={{ background: 'var(--status-solar-soft)' }}>
            <span className="tool-metric-label">{t.goldEvening}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem' }}>{photoWindows.goldenHourEvening}</span>
          </div>
          <div className="tool-metric-card" style={{ background: 'var(--surface-subtle)' }}>
            <span className="tool-metric-label">{t.blueEvening}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem' }}>{photoWindows.blueHourEvening}</span>
          </div>
        </div>
      </div>

      <ToolGuide toolId="sun-moon" />
    </section>
  );
};
