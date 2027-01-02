import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { trackLanguageChange } from './firebase';

export type LanguageCode = 'es' | 'en' | 'zh' | 'hi' | 'ar' | 'fr' | 'bn' | 'pt' | 'ru' | 'ja';

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  locale: string;
  dir?: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageInfo[] = [
  { code: 'es', name: 'Spanish', nativeName: 'Español', locale: 'es-ES' },
  { code: 'en', name: 'English', nativeName: 'English', locale: 'en-US' },
  { code: 'zh', name: 'Chinese', nativeName: '中文 (简体)', locale: 'zh-CN' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', locale: 'hi-IN' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', locale: 'ar-SA', dir: 'rtl' },
  { code: 'fr', name: 'French', nativeName: 'Français', locale: 'fr-FR' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', locale: 'bn-BD' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', locale: 'pt-BR' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', locale: 'ru-RU' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', locale: 'ja-JP' },
];

export interface Translations {
  nav: {
    home: string;
    worldClock: string;
    compare: string;
    tools: string;
    blog: string;
  };
  header: {
    format12h: string;
    format24h: string;
    searchPlaceholder: string;
    selectLanguage: string;
  };
  hero: {
    exactTime: string;
    syncedWith: string;
    sunrise: string;
    sunset: string;
    dayLength: string;
    day: string;
    night: string;
    dragGlobe: string;
  };
  search: {
    title: string;
    placeholder: string;
    suggested: string;
    noResults: string;
  };
  comparator: {
    title: string;
    addCity: string;
    overlap: string;
    difference: string;
    mutualWindow: string;
    noOverlap: string;
    hoursOverlap: string;
    hourOverlap: string;
    scrollHint: string;
    swapCities: string;
    mutualTag: string;
    singleTag: string;
    offTag: string;
    currentTag: string;
  };
  tools: {
    title: string;
    meetingPlanner: string;
    stopwatch: string;
    timer: string;
    alarm: string;
    converter: string;
  };
  worldClock: {
    title: string;
    subtitle: string;
    primaryLocation: string;
    emptyList: string;
    removeCity: string;
    searchTitle: string;
    searchPlaceholder: string;
    noResults: string;
    add: string;
    quickSuggestions: string;
  };
  blog: {
    title: string;
    subtitle: string;
    allCategories: string;
    searchPlaceholder: string;
    readMore: string;
    backToBlog: string;
    publishedOn: string;
    relatedPosts: string;
    featuredSnippetTitle: string;
    noResults: string;
    share: string;
    linkCopied: string;
    liveWidgetTitle: string;
  };
  about: {
    title: string;
    storyTitle: string;
    storyBody: string;
    missionTitle: string;
    missionBody: string;
  };
  privacy: {
    title: string;
    rightsReserved: string;
    noCookiesTitle: string;
    noCookiesBody: string;
    localProcessingTitle: string;
    localProcessingBody: string;
  };
  footer: {
    tagline: string;
    legalTitle: string;
  };
  cityDetail: {
    officialTime: string;
    solarCycleTitle: string;
    solarNoon: string;
    daylightProgress: string;
    techSheetTitle: string;
    techSheetAvailable: string;
    ianaTimezone: string;
    utcOffset: string;
    dstTitle: string;
    dstActive: string;
    dstInactive: string;
    dstNone: string;
    coordinates: string;
    population: string;
    airportTitle: string;
    worldDiffTitle: string;
    planMeetingWith: string;
    businessOpen: string;
    businessClosed: string;
    businessWeekend: string;
    businessNight: string;
    exploreOtherCities: string;
    backToHome: string;
  };
}

const TRANSLATIONS: Record<LanguageCode, Translations> = {
  es: {
    nav: { home: 'Hora Actual', worldClock: 'Reloj Mundial', compare: 'Planificador de Reuniones', tools: 'Herramientas', blog: 'Blog' },
    header: { format12h: '12H', format24h: '24H', searchPlaceholder: 'Buscar ciudad...', selectLanguage: 'Seleccionar idioma' },
    hero: {
      exactTime: '¡Tu hora es exacta!',
      syncedWith: 'Sincronizado con servidor de alta precisión (±14ms)',
      sunrise: 'Salida del Sol',
      sunset: 'Puesta del Sol',
      dayLength: 'Duración del día',
      day: 'Día',
      night: 'Noche',
      dragGlobe: 'Arrastra para rotar la Tierra en 3D'
    },
    search: { title: 'Buscar Ciudad o País', placeholder: 'Escribe el nombre de una ciudad...', suggested: 'Ciudades Sugeridas', noResults: 'No se encontraron ciudades' },
    comparator: { title: 'Planificador de Reuniones', addCity: 'Agregar Ciudad', overlap: 'Horario de Trabajo Recomendado (9:00 AM - 5:00 PM)', difference: 'Diferencia:', mutualWindow: 'Ventana de Reunión Recomendada', noOverlap: 'Sin coincidencia directa en horario de oficina (9:00 AM - 5:00 PM)', hoursOverlap: 'horas de coincidencia laboral', hourOverlap: 'hora de coincidencia laboral', scrollHint: 'Desliza para ver las 24 horas', swapCities: 'Intercambiar ciudades', mutualTag: 'Coincidencia laboral', singleTag: 'Oficina (1 ciudad)', offTag: 'Fuera de horario', currentTag: 'Hora actual' },
    tools: { title: 'Herramientas', meetingPlanner: 'Planificador de Reuniones', stopwatch: 'Cronómetro', timer: 'Temporizador', alarm: 'Alarma', converter: 'Convertidor UTC' },
    worldClock: {
      title: 'Reloj Mundial',
      subtitle: 'Monitorea la hora exacta en múltiples ciudades simultáneamente.',
      primaryLocation: 'TU UBICACIÓN PRINCIPAL',
      emptyList: 'No has agregado ciudades adicionales a tu Reloj Mundial. Utiliza el buscador a continuación para agregar cualquier ciudad.',
      removeCity: 'Eliminar de mi Reloj Mundial',
      searchTitle: 'Buscar y agregar cualquier ciudad a tu Reloj Mundial:',
      searchPlaceholder: 'Escribe para buscar cualquier ciudad (ej. San Francisco, París, Tokio, Miami, Chicago)...',
      noResults: 'No se encontraron ciudades disponibles para',
      add: 'Añadir',
      quickSuggestions: 'Sugerencias rápidas para añadir:'
    },
    blog: {
      title: 'Blog Time 941',
      subtitle: 'Inteligencia horaria, guías internacionales, productividad y cultura tecnológica.',
      allCategories: 'Todas las Categorías',
      searchPlaceholder: 'Buscar artículos...',
      readMore: 'Leer Artículo Completo',
      backToBlog: '← Volver al Blog',
      publishedOn: 'Publicado el',
      relatedPosts: 'Artículos Relacionados',
      featuredSnippetTitle: 'Respuesta Rápida (Resumen Destacado)',
      noResults: 'No se encontraron artículos que coincidan con tu búsqueda.',
      share: 'Compartir',
      linkCopied: '¡Enlace copiado!',
      liveWidgetTitle: 'Herramienta Interactiva en Vivo — Time 941'
    },
    about: {
      title: 'Acerca de Nosotros',
      storyTitle: 'Inspiración & Homenaje a Apple',
      storyBody: 'Como fanáticos de Apple, la inspiración de nuestra plataforma surge de la mítica hora 9:41 AM. El 9 de enero de 2007 a las 9:41 AM, Steve Jobs presentó el iPhone original al mundo. Desde aquel hito histórico, las 9:41 AM han permanecido como la hora oficial fijada en las imágenes y anuncios de los productos de Apple.',
      missionTitle: 'Nuestra Misión',
      missionBody: 'Inspirados en esa búsqueda de simetría, elegancia y máxima precisión, creamos Time 941: una plataforma temporal global de alta precisión sincronizada a ±14ms, diseñada bajo la filosofía "Time, beautifully simple."'
    },
    privacy: {
      title: 'Política de Privacidad y Seguridad',
      rightsReserved: '© 2026 Time 941 — Todos los derechos reservados.',
      noCookiesTitle: 'Cero Cookies Invasivas y Cero Rastreo',
      noCookiesBody: 'En Time 941 la privacidad es nuestra máxima prioridad. No recopilamos, compartimos ni vendemos ningún tipo de datos personales, historial de navegación ni información del usuario a terceros. No utilizamos cookies de rastreo publicitario.',
      localProcessingTitle: 'Procesamiento 100% Local y Seguro',
      localProcessingBody: 'Todas las configuraciones, zonas horarias y ciudades preferidas se gestionan exclusivamente de forma local en tu navegador para garantizar una experiencia 100% privada, rápida y segura.'
    },
    footer: { tagline: 'Time 941 es una plataforma global de información temporal de alta precisión. Time, beautifully simple.', legalTitle: 'Información y Legal' },
    cityDetail: {
      officialTime: 'Hora Oficial Exacta',
      solarCycleTitle: 'Ciclo Solar & Medición Astronómica NOAA',
      solarNoon: 'Mediodía Solar (Cenit)',
      daylightProgress: 'Progreso de luz solar',
      techSheetTitle: 'Ficha Técnica & Geográfica',
      techSheetAvailable: 'Ficha técnica disponible abajo ↓',
      ianaTimezone: 'Huso Horario Oficial',
      utcOffset: 'Compensación UTC/GMT',
      dstTitle: 'Horario de Verano (DST)',
      dstActive: 'Activo actualmente',
      dstInactive: 'Inactivo (Horario estándar)',
      dstNone: 'Sin cambio de hora (Desfase fijo anual)',
      coordinates: 'Coordenadas Geográficas',
      population: 'Población Metropolitana',
      airportTitle: 'Aeropuerto Principal de Conexión',
      worldDiffTitle: 'Diferencia Horaria con Capitales del Mundo',
      planMeetingWith: 'Planificar Reunión con',
      businessOpen: 'Horario Laboral Activo (9:00 AM – 6:00 PM)',
      businessClosed: 'Fuera de Horario Laboral',
      businessWeekend: 'Fin de Semana',
      businessNight: 'Descanso Nocturno',
      exploreOtherCities: 'Explorar Otras Ciudades Globales',
      backToHome: 'Volver a la Portada'
    }
  },
  en: {
    nav: { home: 'Current Time', worldClock: 'World Clock', compare: 'Meeting Planner', tools: 'Time Tools', blog: 'Blog' },
    header: { format12h: '12H', format24h: '24H', searchPlaceholder: 'Search city...', selectLanguage: 'Select Language' },
    hero: {
      exactTime: 'Your time is exact!',
      syncedWith: 'Synchronized with high-precision server (±14ms)',
      sunrise: 'Sunrise',
      sunset: 'Sunset',
      dayLength: 'Day length',
      day: 'Day',
      night: 'Night',
      dragGlobe: 'Drag to rotate 3D Earth'
    },
    search: { title: 'Search City or Country', placeholder: 'Type a city name...', suggested: 'Suggested Cities', noResults: 'No cities found' },
    comparator: { title: 'Meeting Planner', addCity: 'Add City', overlap: 'Recommended Working Overlap (9:00 AM - 5:00 PM)', difference: 'Difference:', mutualWindow: 'Recommended Meeting Window', noOverlap: 'No direct overlap during business hours (9:00 AM - 5:00 PM)', hoursOverlap: 'hours of working overlap', hourOverlap: 'hour of working overlap', scrollHint: 'Scroll horizontally to view 24 hours', swapCities: 'Swap cities', mutualTag: 'Mutual work hours', singleTag: 'Work (1 city)', offTag: 'Off hours', currentTag: 'Current time' },
    tools: { title: 'Time Tools', meetingPlanner: 'Meeting Planner', stopwatch: 'Stopwatch', timer: 'Timer', alarm: 'Alarm', converter: 'UTC Converter' },
    worldClock: {
      title: 'World Clock',
      subtitle: 'Monitor exact time in multiple cities simultaneously.',
      primaryLocation: 'YOUR PRIMARY LOCATION',
      emptyList: 'You have not added additional cities to your World Clock. Use the search below to add any city.',
      removeCity: 'Remove from my World Clock',
      searchTitle: 'Search and add any city to your World Clock:',
      searchPlaceholder: 'Type to search any city (e.g. San Francisco, Paris, Tokyo, Miami, Chicago)...',
      noResults: 'No available cities found for',
      add: 'Add',
      quickSuggestions: 'Quick suggestions to add:'
    },
        blog: {
      title: 'Time 941 Blog',
      subtitle: 'Time intelligence, international guides, productivity & tech culture.',
      allCategories: 'All Categories',
      searchPlaceholder: 'Search articles...',
      readMore: 'Read Full Article',
      backToBlog: '← Back to Blog',
      publishedOn: 'Published on',
      relatedPosts: 'Related Articles',
      featuredSnippetTitle: 'Quick Answer (Featured Snippet)',
      noResults: 'No articles found matching your search.',
      share: 'Share',
      linkCopied: 'Link copied!',
      liveWidgetTitle: 'Live Interactive Tool — Time 941'
    },
    footer: { tagline: 'Time 941 is a global high-precision time information platform. Time, beautifully simple.', legalTitle: 'Information & Legal' },
    about: {
      title: 'About Us',
      storyTitle: 'Inspiration & Apple Tribute',
      storyBody: 'As avid Apple fans, the inspiration for our platform stems from the iconic 9:41 AM time. On January 9, 2007, at 9:41 AM, Steve Jobs introduced the original iPhone to the world. Ever since that historic moment, 9:41 AM has remained the legendary time shown on official Apple product imagery.',
      missionTitle: 'Our Mission',
      missionBody: 'Inspired by that relentless pursuit of elegance, symmetry, and high precision, we created Time 941: a global high-precision time platform synchronized to ±14ms, crafted under the philosophy "Time, beautifully simple."'
    },
    privacy: {
      title: 'Privacy & Security Policy',
      rightsReserved: '© 2026 Time 941 — All rights reserved.',
      noCookiesTitle: 'Zero Tracking & Zero Invasiveness',
      noCookiesBody: 'At Time 941, user privacy is our top priority. We do not collect, share, or sell any personal data, browsing history, or user information to third parties. We do not use advertising tracking cookies.',
      localProcessingTitle: '100% Local & Secure Processing',
      localProcessingBody: 'All settings, timezones, and city preferences are managed strictly locally within your browser to guarantee a 100% private, fast, and secure experience.'
    },
    cityDetail: {
      officialTime: 'Official Exact Time',
      solarCycleTitle: 'Solar Cycle & NOAA Astronomical Measurement',
      solarNoon: 'Solar Noon (Zenith)',
      daylightProgress: 'Daylight progress',
      techSheetTitle: 'Technical & Geographic Data Sheet',
      techSheetAvailable: 'Technical data sheet below ↓',
      ianaTimezone: 'Official Time Zone',
      utcOffset: 'UTC/GMT Offset',
      dstTitle: 'Daylight Saving Time (DST)',
      dstActive: 'Currently Active',
      dstInactive: 'Inactive (Standard Time)',
      dstNone: 'No Daylight Saving Time (Fixed year-round offset)',
      coordinates: 'Geographic Coordinates',
      population: 'Metropolitan Population',
      airportTitle: 'Primary Connection Airport',
      worldDiffTitle: 'Time Difference with World Capitals',
      planMeetingWith: 'Plan Meeting with',
      businessOpen: 'Active Business Hours (9:00 AM – 6:00 PM)',
      businessClosed: 'Outside Business Hours',
      businessWeekend: 'Weekend',
      businessNight: 'Night Rest Hours',
      exploreOtherCities: 'Explore Other Global Cities',
      backToHome: 'Back to Home'
    }
  },
  zh: {
    nav: { home: '当前时间', worldClock: '世界时钟', compare: '会议计划', tools: '时间工具', blog: '博客' },
    header: { format12h: '12小时制', format24h: '24小时制', searchPlaceholder: '搜索城市...', selectLanguage: '选择语言' },
    hero: {
      exactTime: '您的时间准确无误！',
      syncedWith: '与高精度服务器同步 (±14ms)',
      sunrise: '日出',
      sunset: '日落',
      dayLength: '白昼时长',
      day: '白天',
      night: '夜晚',
      dragGlobe: '拖动以3D旋转地球'
    },
    search: { title: '搜索城市或国家', placeholder: '输入城市名称...', suggested: '推荐城市', noResults: '未找到匹配城市' },
    comparator: { title: '会议计划', addCity: '添加城市', overlap: '推荐工作重叠时间 (上午9:00 - 下午5:00)', difference: '时差：', mutualWindow: '推荐会议时间窗口', noOverlap: '工作时间内 (上午9:00 - 下午5:00) 无直接重叠', hoursOverlap: '小时工作重叠', hourOverlap: '小时工作重叠', scrollHint: '水平滑动查看24小时', swapCities: '切换城市', mutualTag: '共同工作时间', singleTag: '工作时间 (单城)', offTag: '非工作时间', currentTag: '当前时间' },
    tools: { title: '时间工具', meetingPlanner: '会议计划', stopwatch: '秒表', timer: '倒计时', alarm: '闹钟', converter: 'UTC转换器' },
    worldClock: {
      title: '世界时钟',
      subtitle: '同时监控多个城市的准确时间。',
      primaryLocation: '您的主要位置',
      emptyList: '您尚未将其他城市添加到世界时钟。请使用下面的搜索框添加任意城市。',
      removeCity: '从我的世界时钟中移除',
      searchTitle: '搜索并添加任意城市到您的世界时钟：',
      searchPlaceholder: '输入以搜索任何城市（例如 旧金山、巴黎、东京、迈阿密、芝加哥）...',
      noResults: '未找到可用的城市：',
      add: '添加',
      quickSuggestions: '快速添加建议：'
    },
        blog: {
      title: 'Time 941 博客',
      subtitle: '时间智能、跨国指南、生产力与科技文化。',
      allCategories: '所有分类',
      searchPlaceholder: '搜索文章...',
      readMore: '阅读全文',
      backToBlog: '← 返回博客',
      publishedOn: '发布于',
      relatedPosts: '相关文章',
      featuredSnippetTitle: '快速解答（精选摘要）',
      noResults: '未找到符合搜索条件的文章。',
      share: '分享',
      linkCopied: '链接已复制！',
      liveWidgetTitle: '实时互动工具 — Time 941'
    },
    footer: { tagline: 'Time 941 是一个全球高精度时间信息平台。Time, beautifully simple.', legalTitle: '法律与相关信息' },
    about: {
      title: '关于我们',
      storyTitle: '灵感与向苹果致敬',
      storyBody: '作为苹果公司的忠实粉丝，我们平台的灵感源于标志性的 9:41 AM。2007年1月9日上午9:41，史蒂夫·乔布斯向世界发布了第一代 iPhone。自那一历史时刻起，9:41 AM 成为苹果官方产品展示图上的传奇时间。',
      missionTitle: '我们的使命',
      missionBody: '受极致优雅、对称与高精度追求的启发，我们打造了 Time 941：一个同步精度达 ±14毫秒的全球高精度时间平台，秉承“Time, beautifully simple.”的理念。'
    },
    privacy: {
      title: '隐私与安全政策',
      rightsReserved: '© 2026 Time 941 — 保留所有权利。',
      noCookiesTitle: '零追踪与零侵入',
      noCookiesBody: '在 Time 941，用户隐私是我们的首要任务。我们绝不收集、共享或向第三方出售任何个人数据、浏览历史或用户信息。我们不使用任何广告追踪 Cookie。',
      localProcessingTitle: '100% 本地安全处理',
      localProcessingBody: '所有设置、时区和偏好城市均在您的浏览器本地进行严格管理，以确保 100% 私密、快速和安全的体验。'
    },
    cityDetail: {
      officialTime: '官方精确时间',
      solarCycleTitle: '太阳周期与NOAA天文测量',
      solarNoon: '太阳正午（天顶）',
      daylightProgress: '日照进度',
      techSheetTitle: '地理与技术数据表',
      techSheetAvailable: '下方已载入技术数据表 ↓',
      ianaTimezone: '官方时区',
      utcOffset: 'UTC/GMT时差',
      dstTitle: '夏令时（DST）',
      dstActive: '当前生效',
      dstInactive: '未生效（标准时间）',
      dstNone: '无夏令时（全年固定时差）',
      coordinates: '地理坐标',
      population: '都市人口',
      airportTitle: '主要枢纽机场',
      worldDiffTitle: '与世界主要首都的时差',
      planMeetingWith: '规划与该城市的会议',
      businessOpen: '正常营业时间（上午9:00 - 下午6:00）',
      businessClosed: '非工作时间',
      businessWeekend: '周末',
      businessNight: '夜间休息时间',
      exploreOtherCities: '探索其他全球城市',
      backToHome: '返回首页'
    }
  },
  hi: {
    nav: { home: 'वर्तमान समय', worldClock: 'विश्व घड़ी', compare: 'बैठक योजनाकार', tools: 'समय उपकरण', blog: 'ब्लॉग' },
    header: { format12h: '12 घंटे', format24h: '24 घंटे', searchPlaceholder: 'शहर खोजें...', selectLanguage: 'भाषा चुनें' },
    hero: {
      exactTime: 'आपका समय बिल्कुल सटीक है!',
      syncedWith: 'उच्च-सटीकता वाले सर्वर के साथ समन्वयित (±14ms)',
      sunrise: 'सूर्योदय',
      sunset: 'सूर्यास्त',
      dayLength: 'दिन की अवधि',
      day: 'दिन',
      night: 'रात',
      dragGlobe: '3D पृथ्वी घुमाने के लिए खींचें'
    },
    search: { title: 'शहर या देश खोजें', placeholder: 'शहर का नाम लिखें...', suggested: 'सुझाए गए शहर', noResults: 'कोई शहर नहीं मिला' },
    comparator: { title: 'बैठक योजनाकार', addCity: 'शहर जोड़ें', overlap: 'अनुशंसित कार्य समय (सुबह 9:00 - शाम 5:00)', difference: 'अंतर:', mutualWindow: 'अनुशंसित बैठक समय', noOverlap: 'कार्य घंटों (सुबह 9:00 - शाम 5:00) में कोई सीधा साझा समय नहीं', hoursOverlap: 'घंटे साझा कार्य समय', hourOverlap: 'घंटा साझा कार्य समय', scrollHint: '24 घंटे देखने के लिए स्क्रॉल करें', swapCities: 'शहर बदलें', mutualTag: 'साझा कार्य समय', singleTag: 'कार्यालय समय (1 शहर)', offTag: 'कार्य समय से बाहर', currentTag: 'वर्तमान समय' },
    tools: { title: 'समय उपकरण', meetingPlanner: 'बैठक योजनाकार', stopwatch: 'स्टॉपवॉच', timer: 'टाइमर', alarm: 'अलार्म', converter: 'UTC कनवर्टर' },
    worldClock: {
      title: 'विश्व घड़ी',
      subtitle: 'एक साथ कई शहरों में सटीक समय की निगरानी करें।',
      primaryLocation: 'आपका मुख्य स्थान',
      emptyList: 'आपने अपनी विश्व घड़ी में अतिरिक्त शहर नहीं जोड़े हैं। कोई भी शहर जोड़ने के लिए नीचे दिए गए खोज बॉक्स का उपयोग करें।',
      removeCity: 'मेरी विश्व घड़ी से हटाएं',
      searchTitle: 'अपनी विश्व घड़ी में कोई भी शहर खोजें और जोड़ें:',
      searchPlaceholder: 'किसी भी शहर को खोजने के लिए टाइप करें (जैसे सैन फ्रांसिस्को, पेरिस, टोक्यो, मियामी, शिकागो)...',
      noResults: 'इस खोज के लिए कोई शहर उपलब्ध नहीं मिला:',
      add: 'जोड़ें',
      quickSuggestions: 'जोड़ने के लिए त्वरित सुझाव:'
    },
        blog: {
      title: 'Time 941 ब्लॉग',
      subtitle: 'समय बुद्धिमत्ता, अंतर्राष्ट्रीय गाइड, उत्पादकता और तकनीकी संस्कृति।',
      allCategories: 'सभी श्रेणियां',
      searchPlaceholder: 'लेख खोजें...',
      readMore: 'पूरा लेख पढ़ें',
      backToBlog: '← ब्लॉग पर वापस जाएं',
      publishedOn: 'प्रकाशित',
      relatedPosts: 'संबंधित लेख',
      featuredSnippetTitle: 'त्वरित उत्तर (मुख्य अंश)',
      noResults: 'आपकी खोज से मेल खाने वाला कोई लेख नहीं मिला।',
      share: 'शेयर करें',
      linkCopied: 'लिंक कॉपी हो गया!',
      liveWidgetTitle: 'लाइव इंटरएक्टिव टूल — Time 941'
    },
    footer: { tagline: 'Time 941 एक वैश्विक उच्च-सटीकता समय मंच है। Time, beautifully simple.', legalTitle: 'जानकारी और कानूनी' },
    about: {
      title: 'हमारे बारे में',
      storyTitle: 'प्रेरणा और एप्पल को श्रद्धांजलि',
      storyBody: 'एप्पल के उत्साही प्रशंसकों के रूप में, हमारे प्लेटफॉर्म की प्रेरणा प्रतिष्ठित 9:41 AM समय से आती है। 9 जनवरी 2007 को सुबह 9:41 बजे, स्टीव जॉब्स ने दुनिया के सामने पहला आईफोन पेश किया था। उस ऐतिहासिक क्षण के बाद से, 9:41 AM एप्पल के आधिकारिक उत्पादों की छवियों पर दिखाई देने वाला समय बना हुआ है।',
      missionTitle: 'हमारा उद्देश्य',
      missionBody: 'लालित्य, समरूपता और उच्च सटीकता की उस खोज से प्रेरित होकर, हमने Time 941 बनाया: ±14ms पर समन्वयित एक वैश्विक उच्च-सटीकता समय मंच, जो "Time, beautifully simple." के दर्शन पर आधारित है।'
    },
    privacy: {
      title: 'गोपनीयता और सुरक्षा नीति',
      rightsReserved: '© 2026 Time 941 — सर्वाधिकार सुरक्षित।',
      noCookiesTitle: 'शून्य ट्रैकिंग और शून्य कुकीज़',
      noCookiesBody: 'Time 941 में, आपकी गोपनीयता हमारी सर्वोच्च प्राथमिकता है। हम कोई भी व्यक्तिगत डेटा, ब्राउज़िंग इतिहास या उपयोगकर्ता जानकारी एकत्र नहीं करते हैं और न ही किसी तीसरे पक्ष के साथ साझा करते हैं या बेचते हैं। हम विज्ञापन ट्रैकिंग कुकीज़ का उपयोग नहीं करते हैं।',
      localProcessingTitle: '100% स्थानीय और सुरक्षित प्रसंस्करण',
      localProcessingBody: '100% निजी, तेज़ और सुरक्षित अनुभव की गारंटी के लिए सभी सेटिंग्स, समय क्षेत्र और शहर की प्राथमिकताएं आपके ब्राउज़र में पूरी तरह स्थानीय रूप से प्रबंधित की जाती हैं।'
    },
    cityDetail: {
      officialTime: 'आधिकारिक सटीक समय',
      solarCycleTitle: 'सौर चक्र और NOAA खगोलीय मापन',
      solarNoon: 'सौर दोपहर (शीर्ष बिंदु)',
      daylightProgress: 'दिन के उजाले की प्रगति',
      techSheetTitle: 'तकनीकी और भौगोलिक डेटा शीट',
      techSheetAvailable: 'नीचे तकनीकी डेटा शीट उपलब्ध है ↓',
      ianaTimezone: 'आधिकारिक समय क्षेत्र',
      utcOffset: 'UTC/GMT अंतर',
      dstTitle: 'डेलाइट सेविंग टाइम (DST)',
      dstActive: 'वर्तमान में सक्रिय',
      dstInactive: 'निष्क्रिय (मानक समय)',
      dstNone: 'कोई डेलाइट सेविंग नहीं (साल भर निश्चित ऑफसेट)',
      coordinates: 'भौगोलिक निर्देशांक',
      population: 'महानगरीय जनसंख्या',
      airportTitle: 'प्रमुख संपर्क हवाई अड्डा',
      worldDiffTitle: 'विश्व की राजधानियों के साथ समय अंतर',
      planMeetingWith: 'के साथ बैठक की योजना बनाएं',
      businessOpen: 'सक्रिय कार्य समय (सुबह 9:00 - शाम 6:00)',
      businessClosed: 'कार्यालय समय के बाद',
      businessWeekend: 'सप्ताहांत',
      businessNight: 'रात्रि विश्राम',
      exploreOtherCities: 'अन्य वैश्विक शहरों का अन्वेषण करें',
      backToHome: 'होम पर लौटें'
    }
  },
  ar: {
    nav: { home: 'الوقت الحالي', worldClock: 'الساعة العالمية', compare: 'مخطط الاجتماعات', tools: 'أدوات الوقت', blog: 'المدونة' },
    header: { format12h: '12 ساعة', format24h: '24 ساعة', searchPlaceholder: 'البحث عن مدينة...', selectLanguage: 'اختر اللغة' },
    hero: {
      exactTime: 'وقتك دقيق تماماً!',
      syncedWith: 'متزامن مع خادم عالي الدقة (±14 مللي ثانية)',
      sunrise: 'الشروق',
      sunset: 'الغروب',
      dayLength: 'طول النهار',
      day: 'نهار',
      night: 'ليل',
      dragGlobe: 'اسحب لتدوير الأرض ثلاثية الأبعاد'
    },
    search: { title: 'البحث عن مدينة أو دولة', placeholder: 'اكتب اسم المدينة...', suggested: 'المدن المقترحة', noResults: 'لم يتم العثور على مدن' },
    comparator: { title: 'مخطط الاجتماعات', addCity: 'إضافة مدينة', overlap: 'تداخل العمل الموصى به (9:00 صباحاً - 5:00 مساءً)', difference: 'الفرق:', mutualWindow: 'نافذة الاجتماع الموصى بها', noOverlap: 'لا يوجد تداخل مباشر خلال ساعات العمل (9:00 صباحاً - 5:00 مساءً)', hoursOverlap: 'ساعات تداخل العمل', hourOverlap: 'ساعة تداخل العمل', scrollHint: 'اسحب أفقيًا لعرض 24 ساعة', swapCities: 'تبديل المدن', mutualTag: 'أوقات عمل مشتركة', singleTag: 'ساعات عمل (مدينة واحدة)', offTag: 'خارج ساعات العمل', currentTag: 'الوقت الحالي' },
    tools: { title: 'أدوات الوقت', meetingPlanner: 'مخطط الاجتماعات', stopwatch: 'ساعة إيقاف', timer: 'مؤقت', alarm: 'المنبّه', converter: 'محول UTC' },
    worldClock: {
      title: 'الساعة العالمية',
      subtitle: 'مراقبة الوقت الدقيق في مدن متعددة في وقت واحد.',
      primaryLocation: 'موقعك الرئيسي',
      emptyList: 'لم تقم بإضافة مدن إضافية إلى ساعتك العالمية. استخدم البحث أدناه لإضافة أي مدينة.',
      removeCity: 'إزالة من ساعتي العالمية',
      searchTitle: 'ابحث وأضف أي مدينة إلى ساعتك العالمية:',
      searchPlaceholder: 'اكتب للبحث عن أي مدينة (مثل سان فرانسيسكو، باريس، طوكيو، ميامي، شيكاغو)...',
      noResults: 'لم يتم العثور على مدن متاحة لـ',
      add: 'إضافة',
      quickSuggestions: 'اقتراحات سريعة للإضافة:'
    },
        blog: {
      title: 'مدونة Time 941',
      subtitle: 'ذكاء الوقت، الأدلة الدولية، الإنتاجية وثقافة التكنولوجيا.',
      allCategories: 'جميع الفئات',
      searchPlaceholder: 'البحث في المقالات...',
      readMore: 'قراءة المقال كاملاً',
      backToBlog: 'العودة للمدونة ←',
      publishedOn: 'تم النشر في',
      relatedPosts: 'مقالات ذات صلة',
      featuredSnippetTitle: 'إجابة سريعة (مقتطف مميز)',
      noResults: 'لم يتم العثور على مقالات تطابق بحثك.',
      share: 'مشاركة',
      linkCopied: 'تم نسخ الرابط!',
      liveWidgetTitle: 'أداة تفاعلية مباشرة — Time 941'
    },
    footer: { tagline: 'Time 941 هي منصة عالمية لمعلومات الوقت عالية الدقة. Time, beautifully simple.', legalTitle: 'معلومات وشؤون قانونية' },
    about: {
      title: 'عن مشروعنا',
      storyTitle: 'الإلهام والتكريم لشركة Apple',
      storyBody: 'بصفتنا عشاقاً لشركة Apple، نبع إلهام منصتنا من الوقت الأيقوني 9:41 AM. في 9 يناير 2007 الساعة 9:41 صباحاً، قدم ستيف جوبز أول هاتف iPhone للعالم. ومنذ تلك اللحظة التاريخية، تظل الساعة 9:41 AM هي الوقت الرسمي المعروض على صور منتجات Apple.',
      missionTitle: 'مهمتنا',
      missionBody: 'مستلهمين من السعي وراء الأناقة والتناسق والدقة العالية، أنشأنا Time 941: منصة عالمية عالية الدقة للوقت بدقة ±14 مللي ثانية، تم تصميمها تحت شعار "Time, beautifully simple."'
    },
    privacy: {
      title: 'سياسة الخصوصية والأمان',
      rightsReserved: '© 2026 Time 941 — جميع الحقوق محفوظة.',
      noCookiesTitle: 'بلا تتبع وبلا ملفات تعريف ارتباط إعلانية',
      noCookiesBody: 'في Time 941، تعتبر خصوصية المستخدم أولوية قصوى. نحن لا نجمع أو نشارك أو نبيع أي بيانات شخصية أو سجل تصفح أو معلومات خاصة بالمستخدم لأطراف ثالثة. نحن لا نستخدم ملفات تعريف ارتباط إعلانية أو ملفات تتبع.',
      localProcessingTitle: 'معالجة محلية وآمنة 100%',
      localProcessingBody: 'تتم إدارة جميع الإعدادات والمناطق الزمنية والمدن المفضلة محلياً وبشكل صارم داخل متصفحك لضمان تجربة خاصة وسريعة وآمنة 100%.'
    },
    cityDetail: {
      officialTime: 'الوقت الرسمي الدقيق',
      solarCycleTitle: 'الدورة الشمسية والقياسات الفلكية لـ NOAA',
      solarNoon: 'الظهيرة الشمسية (ذروة الشمس)',
      daylightProgress: 'تقدم ضوء النهار',
      techSheetTitle: 'صحيفة البيانات الفنية والجغرافية',
      techSheetAvailable: 'البيانات الفنية متوفرة في الأسفل ↓',
      ianaTimezone: 'المنطقة الزمنية الرسمية',
      utcOffset: 'إزاحة UTC/GMT',
      dstTitle: 'التوقيت الصيفي (DST)',
      dstActive: 'نشط حالياً',
      dstInactive: 'غير نشط (التوقيت القياسي)',
      dstNone: 'لا يوجد توقيت صيفي (إزاحة ثابتة طوال العام)',
      coordinates: 'الإحداثيات الجغرافية',
      population: 'سكان الحاضرة',
      airportTitle: 'المطار الرئيسي للربط الجوي',
      worldDiffTitle: 'فارق التوقيت مع عواصم العالم',
      planMeetingWith: 'جدولة اجتماع مع',
      businessOpen: 'ساعات العمل الرسمية (9:00 صباحاً – 6:00 مساءً)',
      businessClosed: 'خارج ساعات العمل',
      businessWeekend: 'عطلة نهاية الأسبوع',
      businessNight: 'أوقات الراحة الليلية',
      exploreOtherCities: 'استكشاف مدن عالمية أخرى',
      backToHome: 'العودة للرئيسية'
    }
  },
  fr: {
    nav: { home: 'Heure Actuelle', worldClock: 'Horloge Mondiale', compare: 'Planificateur de Réunions', tools: 'Outils Temporels', blog: 'Blog' },
    header: { format12h: '12H', format24h: '24H', searchPlaceholder: 'Rechercher une ville...', selectLanguage: 'Choisir la langue' },
    hero: {
      exactTime: 'Votre heure est exacte !',
      syncedWith: 'Synchronisé avec serveur haute précision (±14ms)',
      sunrise: 'Lever du soleil',
      sunset: 'Coucher du soleil',
      dayLength: 'Durée du jour',
      day: 'Jour',
      night: 'Nuit',
      dragGlobe: 'Faites glisser pour tourner la Terre en 3D'
    },
    search: { title: 'Rechercher une Ville ou un Pays', placeholder: 'Entrez le nom d\'une ville...', suggested: 'Villes Suggérées', noResults: 'Aucune ville trouvée' },
    comparator: { title: 'Planificateur de Réunions', addCity: 'Ajouter une Ville', overlap: 'Horaires de travail recommandés (9h00 - 17h00)', difference: 'Différence :', mutualWindow: 'Créneau de réunion recommandé', noOverlap: 'Aucun chevauchement direct pendant les heures de bureau (9h00 - 17h00)', hoursOverlap: 'heures de chevauchement de travail', hourOverlap: 'heure de chevauchement de travail', scrollHint: 'Faites défiler horizontalement pour voir les 24 heures', swapCities: 'Intervertir les villes', mutualTag: 'Heures de travail communes', singleTag: 'Heures de bureau (1 ville)', offTag: 'Hors heures de bureau', currentTag: 'Heure actuelle' },
    tools: { title: 'Outils Temporels', meetingPlanner: 'Planificateur de Réunions', stopwatch: 'Chronomètre', timer: 'Minuteur', alarm: 'Alarme', converter: 'Convertisseur UTC' },
    worldClock: {
      title: 'Horloge Mondiale',
      subtitle: 'Surveillez l\'heure exacte dans plusieurs villes simultanément.',
      primaryLocation: 'VOTRE EMPLACEMENT PRINCIPAL',
      emptyList: 'Vous n\'avez pas ajouté de villes supplémentaires à votre horloge mondiale. Utilisez la recherche ci-dessous pour ajouter une ville.',
      removeCity: 'Supprimer de mon horloge mondiale',
      searchTitle: 'Rechercher et ajouter n\'importe quelle ville à votre horloge mondiale :',
      searchPlaceholder: 'Tapez pour rechercher une ville (ex. San Francisco, Paris, Tokyo, Miami, Chicago)...',
      noResults: 'Aucune ville disponible trouvée pour',
      add: 'Ajouter',
      quickSuggestions: 'Suggestions rapides à ajouter :'
    },
        blog: {
      title: 'Blog Time 941',
      subtitle: 'Intelligence temporelle, guides internationaux, productivité & culture tech.',
      allCategories: 'Toutes les Catégories',
      searchPlaceholder: 'Rechercher des articles...',
      readMore: 'Lire l\'Article Complet',
      backToBlog: '← Retour au Blog',
      publishedOn: 'Publié le',
      relatedPosts: 'Articles Similaires',
      featuredSnippetTitle: 'Réponse Rapide (Extrait en vedette)',
      noResults: 'Aucun article ne correspond à votre recherche.',
      share: 'Partager',
      linkCopied: 'Lien copié !',
      liveWidgetTitle: 'Outil Interactif en Direct — Time 941'
    },
    footer: { tagline: 'Time 941 est une plateforme mondiale d\'information temporelle haute précision. Time, beautifully simple.', legalTitle: 'Informations & Légal' },
    about: {
      title: 'À Propos de Nous',
      storyTitle: 'Inspiration et Hommage à Apple',
      storyBody: 'En tant que passionnés d\'Apple, l\'inspiration de notre plateforme provient de l\'heure mythique 9:41 AM. Le 9 janvier 2007 à 9h41, Steve Jobs a présenté le premier iPhone au monde. Depuis ce moment historique, 9:41 AM est restée l\'heure emblématique affichée sur les visuels officiels d\'Apple.',
      missionTitle: 'Notre Mission',
      missionBody: 'Inspirés par cette recherche d\'élégance, de symétrie et de haute précision, nous avons créé Time 941 : une plateforme temporelle mondiale de haute précision synchronisée à ±14ms, sous la philosophie "Time, beautifully simple."'
    },
    privacy: {
      title: 'Politique de Confidentialité et Sécurité',
      rightsReserved: '© 2026 Time 941 — Tous droits réservés.',
      noCookiesTitle: 'Zéro Traçage et Zéro Cookies Invasifs',
      noCookiesBody: 'Chez Time 941, la confidentialité est notre priorité absolue. Nous ne collectons, ne partageons ni ne vendons aucune donnée personnelle, historique de navigation ou information utilisateur à des tiers. Aucun cookie publicitaire n\'est utilisé.',
      localProcessingTitle: 'Traitement 100% Local et Sécurisé',
      localProcessingBody: 'Tous les paramètres, fuseaux horaires et villes préférées sont gérés exclusivement en local dans votre navigateur pour garantir une expérience 100% privée, rapide et sécurisée.'
    },
    cityDetail: {
      officialTime: 'Heure Officielle Exacte',
      solarCycleTitle: 'Cycle Solaire & Mesure Astronomique NOAA',
      solarNoon: 'Midi Solaire (Zénith)',
      daylightProgress: 'Progression de la lumière du jour',
      techSheetTitle: 'Fiche Technique & Géographique',
      techSheetAvailable: 'Fiche technique disponible ci-dessous ↓',
      ianaTimezone: 'Fuseau Horaire Officiel',
      utcOffset: 'Décalage UTC/GMT',
      dstTitle: 'Heure d\'Été (DST)',
      dstActive: 'Actuellement active',
      dstInactive: 'Inactive (Heure standard)',
      dstNone: 'Pas d\'heure d\'été (Décalage fixe toute l\'année)',
      coordinates: 'Coordonnées Géographiques',
      population: 'Population Métropolitaine',
      airportTitle: 'Aéroport Principal de Connexion',
      worldDiffTitle: 'Décalage Horaire avec les Capitales Mondiales',
      planMeetingWith: 'Planifier une Réunion avec',
      businessOpen: 'Heures Ouvrables Actives (9h00 – 18h00)',
      businessClosed: 'En Dehors des Heures de Bureau',
      businessWeekend: 'Week-end',
      businessNight: 'Repos Nocturne',
      exploreOtherCities: 'Explorer d\'Autres Villes Mondiales',
      backToHome: 'Retour à l\'Accueil'
    }
  },
  bn: {
    nav: { home: 'বর্তমান সময়', worldClock: 'বিশ্ব ঘড়ি', compare: 'মিটিং প্ল্যানার', tools: 'সময়ের সরঞ্জাম', blog: 'ব্লগ' },
    header: { format12h: '১২ ঘণ্টা', format24h: '২৪ ঘণ্টা', searchPlaceholder: 'শহর খুঁজুন...', selectLanguage: 'ভাষা নির্বাচন করুন' },
    hero: {
      exactTime: 'আপনার সময় একদম সঠিক!',
      syncedWith: 'উচ্চ-সঠিকতা সার্ভারের সাথে সিঙ্ক করা হয়েছে (±14ms)',
      sunrise: 'সূর্যোদয়',
      sunset: 'সূর্যাস্ত',
      dayLength: 'দিনের দৈর্ঘ্য',
      day: 'দিন',
      night: 'রাত',
      dragGlobe: '3D পৃথিবী ঘোরাতে ড্র্যাগ করুন'
    },
    search: { title: 'শহর বা দেশ অনুসন্ধান করুন', placeholder: 'একটি শহরের নাম লিখুন...', suggested: 'সুপারিশকৃত শহর', noResults: 'কোনো শহর পাওয়া যায়নি' },
    comparator: { title: 'মিটিং প্ল্যানার', addCity: 'শহর যোগ করুন', overlap: 'সুপারিশকৃত কর্মঘণ্টা (সকাল ৯:০০ - বিকেল ৫:০০)', difference: 'পার্থক্য:', mutualWindow: 'সুপারিশকৃত মিটিং সময়', noOverlap: 'অফিস সময়ে (সকাল ৯:০০ - বিকেল ৫:০০) কোনো সরাসরি মিল নেই', hoursOverlap: 'ঘণ্টা কাজের মিল', hourOverlap: 'ঘণ্টা কাজের মিল', scrollHint: '২৪ ঘণ্টা দেখতে স্ক্রল করুন', swapCities: 'শহর অদলবদল করুন', mutualTag: 'যৌথ কাজের সময়', singleTag: 'অফিস সময় (১টি শহর)', offTag: 'কাজের বাইরের সময়', currentTag: 'বর্তমান সময়' },
    tools: { title: 'সময়ের সরঞ্জাম', meetingPlanner: 'মিটিং প্ল্যানার', stopwatch: 'স্টপওয়াচ', timer: 'টাইমার', alarm: 'অ্যালার্ম', converter: 'UTC কনভার্টার' },
    worldClock: {
      title: 'বিশ্ব ঘড়ি',
      subtitle: 'একসাথে একাধিক শহরের সঠিক সময় পর্যবেক্ষণ করুন।',
      primaryLocation: 'আপনার প্রাথমিক অবস্থান',
      emptyList: 'আপনি আপনার বিশ্ব ঘড়িতে অতিরিক্ত শহর যুক্ত করেননি। যেকোনো শহর যোগ করতে নীচের অনুসন্ধান ব্যবহার করুন।',
      removeCity: 'আমার বিশ্ব ঘড়ি থেকে সরান',
      searchTitle: 'আপনার বিশ্ব ঘড়িতে যেকোনো শহর খুঁজুন এবং যোগ করুন:',
      searchPlaceholder: 'যেকোনো শহর খুঁজতে টাইপ করুন (যেমন সান ফ্রান্সিসকো, প্যারিস, টোকিও, মিয়ামি, শিকাগো)...',
      noResults: 'এই অনুসন্ধানের জন্য কোনো শহর পাওয়া যায়নি:',
      add: 'যোগ করুন',
      quickSuggestions: 'যোগ করার জন্য দ্রুত পরামর্শ:'
    },
    blog: {
      title: 'Time 941 ব্লগ',
      subtitle: 'সময় বুদ্ধিমত্তা, আন্তর্জাতিক গাইড, উৎপাদনশীলতা ও প্রযুক্তি সংস্কৃতি।',
      allCategories: 'সমস্ত বিভাগ',
      searchPlaceholder: 'নিবন্ধ খুঁজুন...',
      readMore: 'সম্পূর্ণ নিবন্ধ পড়ুন',
      backToBlog: '← ব্লগে ফিরে যান',
      publishedOn: 'প্রকাশিত',
      relatedPosts: 'সম্পর্কিত নিবন্ধ',
      featuredSnippetTitle: 'দ্রুত উত্তর (মূল সারাংশ)',
      noResults: 'আপনার অনুসন্ধানের সাথে মিলে এমন কোনো নিবন্ধ পাওয়া যায়নি।',
      share: 'শেয়ার করুন',
      linkCopied: 'লিঙ্ক কপি করা হয়েছে!',
      liveWidgetTitle: 'লাইভ ইন্টারঅ্যাক্টিভ টুল — Time 941'
    },
    footer: { tagline: 'Time 941 হল একটি বিশ্বব্যাপী উচ্চ-সঠিকতা সময় তথ্য প্ল্যাটফর্ম। Time, beautifully simple.', legalTitle: 'তথ্য ও আইনি' },
    about: {
      title: 'আমাদের সম্পর্কে',
      storyTitle: 'অনুপ্রেরণা ও অ্যাপল শ্রদ্ধাঞ্জলি',
      storyBody: 'অ্যাপল-এর ভক্ত হিসেবে, আমাদের প্ল্যাটফর্মের অনুপ্রেরণা এসেছে আইকনিক ৯:৪১ AM সময় থেকে। ৯ জানুয়ারি ২০০৭ সকাল ৯:৪১ মিনিটে স্টিভ জবস বিশ্বের সামনে প্রথম আইফোন উন্মোচন করেছিলেন। সেই ঐতিহাসিক মুহূর্ত থেকে ৯:৪১ AM অ্যাপলের অফিশিয়াল ছবিতে প্রদর্শিত সময় হিসেবে রয়েছে।',
      missionTitle: 'আমাদের লক্ষ্য',
      missionBody: 'নান্দনিকতা, সামঞ্জস্য ও উচ্চ সঠিকতার সেই অন্বেষণ থেকে অনুপ্রাণিত হয়ে আমরা Time 941 তৈরি করেছি: ±14ms সিঙ্ক করা একটি বিশ্বব্যাপী সময় প্ল্যাটফর্ম, যা "Time, beautifully simple." দর্শনে নির্মিত।'
    },
    privacy: {
      title: 'গোপনীয়তা ও সুরক্ষা নীতি',
      rightsReserved: '© 2026 Time 941 — সর্বস্বত্ব সংরক্ষিত।',
      noCookiesTitle: 'শূন্য ট্র্যাকিং ও শূন্য কুকিজ',
      noCookiesBody: 'Time 941 এ ব্যবহারকারীর গোপনীয়তা আমাদের সর্বোচ্চ অগ্রাধিকার। আমরা কোনো ব্যক্তিগত ডেটা, ব্রাউজিং ইতিহাস বা তথ্য সংগ্রহ, শেয়ার বা বিক্রি করি না। আমরা বিজ্ঞাপন ট্র্যাকিং কুকিজ ব্যবহার করি না।',
      localProcessingTitle: '১০০% স্থানীয় ও নিরাপদ প্রক্রিয়া',
      localProcessingBody: '১০০% ব্যক্তিগত, দ্রুত ও নিরাপদ অভিজ্ঞতা নিশ্চিত করতে সমস্ত পছন্দ ও সময় অঞ্চল শুধুমাত্র আপনার ব্রাউজারে স্থানীয়ভাবে সংরক্ষিত হয়।'
    },
    cityDetail: {
      officialTime: 'অফিসিয়াল সঠিক সময়',
      solarCycleTitle: 'সৌর চক্র ও NOAA জ্যোতির্বৈজ্ঞানিক পরিমাপ',
      solarNoon: 'সৌর মধ্যাহ্ন (শীর্ষ)',
      daylightProgress: 'দিনের আলোর অগ্রগতি',
      techSheetTitle: 'প্রযুক্তিগত ও ভৌগোলিক তথ্য পত্র',
      techSheetAvailable: 'প্রযুক্তিগত তথ্য পত্র নিচে উপলব্ধ ↓',
      ianaTimezone: 'অফিসিয়াল সময় অঞ্চল',
      utcOffset: 'UTC/GMT অফসেট',
      dstTitle: 'দিবালোক সংরক্ষণ সময় (DST)',
      dstActive: 'বর্তমানে সক্রিয়',
      dstInactive: 'নিষ্ক্রিয় (মানক সময়)',
      dstNone: 'কোনো ডেলাইট সেভিং নেই (সারা বছর স্থির)',
      coordinates: 'ভৌগোলিক স্থানাঙ্ক',
      population: 'মহানগরীর জনসংখ্যা',
      airportTitle: 'প্রধান সংযোগ বিমানবন্দর',
      worldDiffTitle: 'বিশ্বের রাজধানীগুলোর সাথে সময়ের পার্থক্য',
      planMeetingWith: 'এর সাথে বৈঠকের পরিকল্পনা করুন',
      businessOpen: 'কর্মঘণ্টা সক্রিয় (সকাল ৯:০০ - সন্ধ্যা ৬:০০)',
      businessClosed: 'অফিস সময়ের বাইরে',
      businessWeekend: 'সাপ্তাহিক ছুটি',
      businessNight: 'রাতের বিশ্রাম',
      exploreOtherCities: 'অন্যান্য বৈশ্বিক শহর অন্বেষণ করুন',
      backToHome: 'হোমে ফিরে যান'
    }
  },
  pt: {
    nav: { home: 'Hora Atual', worldClock: 'Relógio Mundial', compare: 'Planejador de Reuniões', tools: 'Ferramentas de Tempo', blog: 'Blog' },
    header: { format12h: '12H', format24h: '24H', searchPlaceholder: 'Buscar cidade...', selectLanguage: 'Selecionar Idioma' },
    hero: {
      exactTime: 'Seu horário está exato!',
      syncedWith: 'Sincronizado com servidor de alta precisão (±14ms)',
      sunrise: 'Nascer do Sol',
      sunset: 'Pôr do Sol',
      dayLength: 'Duração do dia',
      day: 'Dia',
      night: 'Noite',
      dragGlobe: 'Arraste para girar a Terra em 3D'
    },
    search: { title: 'Buscar Cidade ou País', placeholder: 'Digite o nome de uma cidade...', suggested: 'Cidades Sugeridas', noResults: 'Nenhuma cidade encontrada' },
    comparator: { title: 'Planejador de Reuniões', addCity: 'Adicionar Cidade', overlap: 'Horário de Trabalho Recomendado (09:00 - 17:00)', difference: 'Diferença:', mutualWindow: 'Janela de Reunião Recomendada', noOverlap: 'Sem sobreposição direta no horário comercial (09:00 - 17:00)', hoursOverlap: 'horas de sobreposição de trabalho', hourOverlap: 'hora de sobreposição de trabalho', scrollHint: 'Deslize para ver as 24 horas', swapCities: 'Inverter cidades', mutualTag: 'Horário mútuo de trabalho', singleTag: 'Horário comercial (1 cidade)', offTag: 'Fora do expediente', currentTag: 'Hora atual' },
    tools: { title: 'Ferramentas de Tempo', meetingPlanner: 'Planejador de Reuniões', stopwatch: 'Cronômetro', timer: 'Temporizador', alarm: 'Alarme', converter: 'Conversor UTC' },
    worldClock: {
      title: 'Relógio Mundial',
      subtitle: 'Monitore a hora exata em várias cidades simultaneamente.',
      primaryLocation: 'SUA LOCALIZAÇÃO PRINCIPAL',
      emptyList: 'Você não adicionou cidades adicionais ao seu Relógio Mundial. Use a busca abaixo para adicionar qualquer cidade.',
      removeCity: 'Remover do meu Relógio Mundial',
      searchTitle: 'Pesquisar e adicionar qualquer cidade ao seu Relógio Mundial:',
      searchPlaceholder: 'Digite para pesquisar qualquer cidade (ex. São Francisco, Paris, Tóquio, Miami, Chicago)...',
      noResults: 'Nenhuma cidade disponível encontrada para',
      add: 'Adicionar',
      quickSuggestions: 'Sugestões rápidas para adicionar:'
    },
        blog: {
      title: 'Blog Time 941',
      subtitle: 'Inteligência temporal, guias internacionais, produtividade e cultura tech.',
      allCategories: 'Todas as Categorias',
      searchPlaceholder: 'Pesquisar artigos...',
      readMore: 'Ler Artigo Completo',
      backToBlog: '← Voltar ao Blog',
      publishedOn: 'Publicado em',
      relatedPosts: 'Artigos Relacionados',
      featuredSnippetTitle: 'Resposta Rápida (Trecho em Destaque)',
      noResults: 'Nenhum artigo encontrado para sua pesquisa.',
      share: 'Compartilhar',
      linkCopied: 'Link copiado!',
      liveWidgetTitle: 'Ferramenta Interativa ao Vivo — Time 941'
    },
    footer: { tagline: 'Time 941 é uma plataforma global de informação temporal de alta precisão. Time, beautifully simple.', legalTitle: 'Informações & Legal' },
    about: {
      title: 'Sobre Nós',
      storyTitle: 'Inspiração e Homenagem à Apple',
      storyBody: 'Como fãs fervorosos da Apple, a inspiração da nossa plataforma surge do horário icônico 9:41 AM. Em 9 de janeiro de 2007, às 9h41, Steve Jobs apresentou o iPhone original ao mundo. Desde esse marco histórico, 9:41 AM permanece como o horário oficial exibido nas imagens dos produtos Apple.',
      missionTitle: 'Nossa Missão',
      missionBody: 'Inspirados por essa busca por elegância, simetria e alta precisão, criamos o Time 941: uma plataforma temporal global de alta precisão sincronizada a ±14ms, desenvolvida sob a filosofia "Time, beautifully simple."'
    },
    privacy: {
      title: 'Política de Privacidade e Segurança',
      rightsReserved: '© 2026 Time 941 — Todos os direitos reservados.',
      noCookiesTitle: 'Zero Rastreamento e Zero Cookies Invasivos',
      noCookiesBody: 'No Time 941, sua privacidade é nossa máxima prioridade. Não coletamos, compartilhamos ou vendemos nenhum tipo de dado pessoal, histórico de navegação ou informação a terceiros. Não utilizamos cookies de rastreamento publicitário.',
      localProcessingTitle: 'Processamento 100% Local e Seguro',
      localProcessingBody: 'Todas as configurações, fusos horários e cidades preferidas são gerenciados exclusivamente de forma local no seu navegador para garantir uma experiência 100% privada, rápida e segura.'
    },
    cityDetail: {
      officialTime: 'Hora Oficial Exata',
      solarCycleTitle: 'Ciclo Solar & Medição Astronômica NOAA',
      solarNoon: 'Meio-dia Solar (Zênite)',
      daylightProgress: 'Progresso da luz do dia',
      techSheetTitle: 'Ficha Técnica e Geográfica',
      techSheetAvailable: 'Ficha técnica disponível abaixo ↓',
      ianaTimezone: 'Fuso Horário Oficial',
      utcOffset: 'Compensação UTC/GMT',
      dstTitle: 'Horário de Verão (DST)',
      dstActive: 'Atualmente Ativo',
      dstInactive: 'Inativo (Horário padrão)',
      dstNone: 'Sem horário de verão (Deslocamento fixo anual)',
      coordinates: 'Coordenadas Geográficas',
      population: 'População Metropolitana',
      airportTitle: 'Aeroporto Principal de Conexão',
      worldDiffTitle: 'Diferença de Horário com Capitais Mundiais',
      planMeetingWith: 'Planejar Reunião com',
      businessOpen: 'Horário Comercial Ativo (9:00 – 18:00)',
      businessClosed: 'Fora do Horário de Escritório',
      businessWeekend: 'Fim de Semana',
      businessNight: 'Descanso Noturno',
      exploreOtherCities: 'Explorar Outras Cidades Globais',
      backToHome: 'Voltar ao Início'
    }
  },
  ru: {
    nav: { home: 'Текущее время', worldClock: 'Мировое время', compare: 'Планировщик встреч', tools: 'Инструменты времени', blog: 'Блог' },
    header: { format12h: '12Ч', format24h: '24Ч', searchPlaceholder: 'Поиск города...', selectLanguage: 'Выбрать язык' },
    hero: {
      exactTime: 'Ваше время точное!',
      syncedWith: 'Синхронизировано с точным сервером (±14 мс)',
      sunrise: 'Восход',
      sunset: 'Закат',
      dayLength: 'Световой день',
      day: 'День',
      night: 'Ночь',
      dragGlobe: 'Потяните, чтобы вращать 3D-Землю'
    },
    search: { title: 'Поиск города или страны', placeholder: 'Введите название города...', suggested: 'Рекомендуемые города', noResults: 'Города не найдены' },
    comparator: { title: 'Планировщик встреч', addCity: 'Добавить город', overlap: 'Рекомендуемое рабочее время (9:00 - 17:00)', difference: 'Разница:', mutualWindow: 'Рекомендуемое окно для встречи', noOverlap: 'Нет прямого пересечения в рабочее время (9:00 - 17:00)', hoursOverlap: 'ч. совместного рабочего времени', hourOverlap: 'ч. совместного рабочего времени', scrollHint: 'Прокрутите для просмотра 24 часов', swapCities: 'Поменять города местами', mutualTag: 'Общее рабочее время', singleTag: 'Рабочее время (1 город)', offTag: 'Нерабочее время', currentTag: 'Текущее время' },
    tools: { title: 'Инструменты времени', meetingPlanner: 'Планировщик встреч', stopwatch: 'Секундомер', timer: 'Таймер', alarm: 'Будильник', converter: 'Конвертер UTC' },
    worldClock: {
      title: 'Мировое время',
      subtitle: 'Отслеживайте точное время в нескольких городах одновременно.',
      primaryLocation: 'ВАШЕ ОСНОВНОЕ МЕСТОПОЛОЖЕНИЕ',
      emptyList: 'Вы не добавили дополнительные города в Мировое время. Используйте поиск ниже, чтобы добавить любой город.',
      removeCity: 'Удалить из Мирового времени',
      searchTitle: 'Найдите и добавьте любой город в Мировое время:',
      searchPlaceholder: 'Введите название города (например, Сан-Франциско, Париж, Токио, Майами, Чикаго)...',
      noResults: 'Не найдено доступных городов для',
      add: 'Добавить',
      quickSuggestions: 'Быстрые предложения:'
    },
    blog: {
      title: 'Блог Time 941',
      subtitle: 'Аналитика времени, международные гиды, продуктивность и IT-культура.',
      allCategories: 'Все категории',
      searchPlaceholder: 'Поиск статей...',
      readMore: 'Читать полностью',
      backToBlog: '← Назад в блог',
      publishedOn: 'Опубликовано',
      relatedPosts: 'Похожие статьи',
      featuredSnippetTitle: 'Быстрый ответ (краткая сводка)',
      noResults: 'Статей по вашему запросу не найдено.',
      share: 'Поделиться',
      linkCopied: 'Ссылка скопирована!',
      liveWidgetTitle: 'Интерактивный инструмент — Time 941'
    },
    footer: { tagline: 'Time 941 — это глобальная платформа точного времени. Time, beautifully simple.', legalTitle: 'Информация и закон' },
    about: {
      title: 'О нас',
      storyTitle: 'Вдохновение и дань уважения Apple',
      storyBody: 'Как преданные поклонники Apple, мы вдохновились легендарным временем 9:41 AM. 9 января 2007 года в 9:41 AM Стив Джобс представил миру первый iPhone. С этого исторического момента время 9:41 AM остается официальным временем на всех презентациях Apple.',
      missionTitle: 'Наша миссия',
      missionBody: 'Вдохновленные стремлением к элегантности, симметрии и высокой точности, мы создали Time 941: глобальную платформу точного времени с синхронизацией ±14мс, созданную по философии "Time, beautifully simple."'
    },
    privacy: {
      title: 'Политика конфиденциальности и безопасности',
      rightsReserved: '© 2026 Time 941 — Все права защищены.',
      noCookiesTitle: 'Ноль отслеживания и ноль файлов cookie',
      noCookiesBody: 'В Time 941 конфиденциальность пользователей является нашим главным приоритетом. Мы не собираем, не передаем и не продаем личные данные, историю просмотров или информацию о пользователях третьим лицам. Мы не используем рекламные файлы cookie.',
      localProcessingTitle: '100% локальная и безопасная обработка',
      localProcessingBody: 'Все настройки, часовые пояса и выбранные города управляются исключительно локально в вашем браузере для обеспечения 100% конфиденциального и быстрого использования.'
    },
    cityDetail: {
      officialTime: 'Официальное точное время',
      solarCycleTitle: 'Солнечный цикл и астрономические расчеты NOAA',
      solarNoon: 'Солнечный полдень (Зенит)',
      daylightProgress: 'Прогресс светового дня',
      techSheetTitle: 'Технико-географическая карта',
      techSheetAvailable: 'Технический паспорт доступен ниже ↓',
      ianaTimezone: 'Официальный часовой пояс',
      utcOffset: 'Смещение UTC/GMT',
      dstTitle: 'Летнее время (DST)',
      dstActive: 'В настоящее время действует',
      dstInactive: 'Не действует (Стандартное время)',
      dstNone: 'Без перевода часов (Фиксированное смещение)',
      coordinates: 'Географические координаты',
      population: 'Население мегаполиса',
      airportTitle: 'Главный узловой аэропорт',
      worldDiffTitle: 'Разница во времени со столицами мира',
      planMeetingWith: 'Запланировать встречу с',
      businessOpen: 'Рабочее время (09:00 – 18:00)',
      businessClosed: 'Нерабочие часы',
      businessWeekend: 'Выходной день',
      businessNight: 'Ночной отдых',
      exploreOtherCities: 'Исследовать другие города мира',
      backToHome: 'Вернуться на главную'
    }
  },
  ja: {
    nav: { home: '現在時刻', worldClock: '世界時計', compare: 'ミーティングプランナー', tools: '時間ツール', blog: 'ブログ' },
    header: { format12h: '12時間', format24h: '24時間', searchPlaceholder: '都市を検索...', selectLanguage: '言語を選択' },
    hero: {
      exactTime: '正確な時刻です！',
      syncedWith: '高精度サーバーと同期済み (±14ms)',
      sunrise: '日の出',
      sunset: '日の入り',
      dayLength: '昼の長さ',
      day: '昼',
      night: '夜',
      dragGlobe: 'ドラッグして3D地球を回転'
    },
    search: { title: '都市または国を検索', placeholder: '都市名を入力...', suggested: 'おすすめの都市', noResults: '都市が見つかりません' },
    comparator: { title: 'ミーティングプランナー', addCity: '都市を追加', overlap: '推奨勤務時間 (午前9:00 - 午後5:00)', difference: '時差：', mutualWindow: '推奨ミーティング時間帯', noOverlap: '営業時間内 (午前9:00 - 午後5:00) に直接の重複はありません', hoursOverlap: '時間の勤務時間重複', hourOverlap: '時間の勤務時間重複', scrollHint: '横スクロールで24時間を表示', swapCities: '都市を入れ替える', mutualTag: '共通の勤務時間', singleTag: '勤務時間 (1都市)', offTag: '時間外', currentTag: '現在時刻' },
    tools: { title: '時間ツール', meetingPlanner: 'ミーティングプランナー', stopwatch: 'ストップウォッチ', timer: 'タイマー', alarm: 'アラーム', converter: 'UTCコンバーター' },
    worldClock: {
      title: '世界時計',
      subtitle: '複数の都市の正確な時刻を同時に確認できます。',
      primaryLocation: 'メインの現在地',
      emptyList: '世界時計に追加の都市が登録されていません。下の検索から任意の都市を追加してください。',
      removeCity: '世界時計から削除',
      searchTitle: '世界時計に都市を検索して追加：',
      searchPlaceholder: '都市名を入力して検索（例：サンフランシスコ、パリ、東京、マイアミ、シカゴ）...',
      noResults: '該当する都市が見つかりません：',
      add: '追加',
      quickSuggestions: 'おすすめの追加都市：'
    },
    blog: {
      title: 'Time 941 ブログ',
      subtitle: '時間インテリジェンス、国際ガイド、生産性とテクノロジーカルチャー。',
      allCategories: 'すべてのカテゴリー',
      searchPlaceholder: '記事を検索...',
      readMore: '記事を全文読む',
      backToBlog: '← ブログに戻る',
      publishedOn: '公開日',
      relatedPosts: '関連記事',
      featuredSnippetTitle: 'クイック回答（強調スニペット）',
      noResults: '検索条件に一致する記事は見つかりませんでした。',
      share: '共有',
      linkCopied: 'リンクをコピーしました！',
      liveWidgetTitle: 'ライブインタラクティブツール — Time 941'
    },
    footer: { tagline: 'Time 941はグローバルな高精度時刻情報プラットフォームです。Time, beautifully simple.', legalTitle: '情報・規約' },
    about: {
      title: '私たちについて',
      storyTitle: 'Appleへの敬意と開発のインスピレーション',
      storyBody: '熱狂的なAppleファンである私たちのプラットフォームのインスピレーションは、象徴的な時刻「9:41 AM」から生まれました。2007年1月9日午前9時41分、スティーブ・ジョブズが初代iPhoneを世界に発表しました。その歴史的瞬間以来、9:41 AMはApple製品の公式画像に刻まれる伝説の時刻となっています。',
      missionTitle: '私たちのミッション',
      missionBody: 'エレガンス、対称性、最高精度への追求にインスパイアされ、私たちは「Time 941」を開発しました。±14msの高精度サーバーと同期するグローバル時間プラットフォームであり、「Time, beautifully simple.」の理念のもと設計されています。'
    },
    privacy: {
      title: 'プライバシー＆セキュリティポリシー',
      rightsReserved: '© 2026 Time 941 — All rights reserved.',
      noCookiesTitle: 'トラッキングゼロ＆侵入型Cookieゼロ',
      noCookiesBody: 'Time 941では、ユーザーのプライバシー保護を最優先事項としています。個人データ、閲覧履歴、ユーザー情報を収集・共有・第三者に販売することは一切ありません。広告トラッキング用Cookieも一切使用していません。',
      localProcessingTitle: '100%ローカル＆安全なデータ処理',
      localProcessingBody: 'すべての設定、タイムゾーン、お気に入りの都市データはお使いのブラウザ内で100%ローカルに処理され、完全にプライベートで高速、かつ安全な体験を保証します。'
    },
    cityDetail: {
      officialTime: '公式の正確な時刻',
      solarCycleTitle: '太陽サイクルとNOAA天文測定',
      solarNoon: '太陽正午（天頂）',
      daylightProgress: '日照進捗',
      techSheetTitle: '技術・地理データシート',
      techSheetAvailable: '詳細データシートは下部に表示中 ↓',
      ianaTimezone: '公式タイムゾーン',
      utcOffset: 'UTC/GMT時差',
      dstTitle: '夏時間（サマータイム / DST）',
      dstActive: '現在適用中',
      dstInactive: '適用外（標準時）',
      dstNone: '夏時間なし（年間通して固定）',
      coordinates: '地理座標',
      population: '都市圏人口',
      airportTitle: '主要ハブ空港',
      worldDiffTitle: '世界の主要首都との時差',
      planMeetingWith: 'この都市とのミーティングを計画',
      businessOpen: '営業時間内（午前9:00 - 午後6:00）',
      businessClosed: '営業時間外',
      businessWeekend: '週末',
      businessNight: '夜間休息時間',
      exploreOtherCities: '世界の他の都市を探索',
      backToHome: 'トップに戻る'
    }
  }
};

interface LanguageContextType {
  language: LanguageCode;
  languageInfo: LanguageInfo;
  setLanguage: (code: LanguageCode) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = '941_language';

export function detectBestLanguage(): LanguageCode {
  // 1. Check saved preference in localStorage
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some(l => l.code === saved)) {
      return saved as LanguageCode;
    }
  } catch (e) {
    console.error(e);
  }

  // 2. Inspect navigator.languages & navigator.language (Browser Preferences)
  const userLangs = (navigator.languages || [navigator.language || '']).map(l => l.toLowerCase());
  for (const langStr of userLangs) {
    const primary = langStr.split('-')[0];
    const found = SUPPORTED_LANGUAGES.find(l => l.code === primary);
    if (found) {
      return found.code;
    }
  }

  // 3. Geographical Region & Timezone Detection Fallback
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone.toLowerCase();
    if (
      tz.includes('new_york') ||
      tz.includes('chicago') ||
      tz.includes('los_angeles') ||
      tz.includes('denver') ||
      tz.includes('phoenix') ||
      tz.includes('detroit') ||
      tz.includes('anchorage') ||
      tz.includes('honolulu') ||
      tz.includes('london') ||
      tz.includes('dublin') ||
      tz.includes('sydney') ||
      tz.includes('melbourne') ||
      tz.includes('brisbane') ||
      tz.includes('adelaide') ||
      tz.includes('auckland') ||
      tz.includes('toronto') ||
      tz.includes('vancouver') ||
      tz.includes('calgary') ||
      tz.includes('winnipeg') ||
      tz.includes('halifax') ||
      tz.includes('st_johns') ||
      tz.includes('singapore') ||
      tz.includes('manila') ||
      tz.includes('lagos') ||
      tz.includes('nairobi') ||
      tz.includes('accra') ||
      tz.includes('johannesburg')
    ) {
      return 'en';
    }
    if (
      tz.includes('madrid') ||
      tz.includes('canary') ||
      tz.includes('santo_domingo') ||
      tz.includes('puerto_rico') ||
      tz.includes('havana') ||
      tz.includes('mexico') ||
      tz.includes('tijuana') ||
      tz.includes('cancun') ||
      tz.includes('hermosillo') ||
      tz.includes('bogota') ||
      tz.includes('buenos_aires') ||
      tz.includes('santiago') ||
      tz.includes('lima') ||
      tz.includes('caracas') ||
      tz.includes('guayaquil') ||
      tz.includes('montevideo') ||
      tz.includes('la_paz') ||
      tz.includes('asuncion') ||
      tz.includes('guatemala') ||
      tz.includes('el_salvador') ||
      tz.includes('tegucigalpa') ||
      tz.includes('managua') ||
      tz.includes('costa_rica') ||
      tz.includes('panama')
    ) {
      return 'es';
    }
    if (
      tz.includes('shanghai') ||
      tz.includes('hong_kong') ||
      tz.includes('beijing') ||
      tz.includes('taipei') ||
      tz.includes('macau') ||
      tz.includes('chongqing') ||
      tz.includes('urumqi')
    ) {
      return 'zh';
    }
    if (tz.includes('tokyo') || tz.includes('osaka')) {
      return 'ja';
    }
    if (
      tz.includes('paris') ||
      tz.includes('brussels') ||
      tz.includes('monaco') ||
      tz.includes('luxembourg') ||
      tz.includes('montreal') ||
      tz.includes('port-au-prince') ||
      tz.includes('cayenne') ||
      tz.includes('dakar') ||
      tz.includes('algiers') ||
      tz.includes('casablanca') ||
      tz.includes('tahiti')
    ) {
      return 'fr';
    }
    if (
      tz.includes('sao_paulo') ||
      tz.includes('lisbon') ||
      tz.includes('madeira') ||
      tz.includes('azores') ||
      tz.includes('manaus') ||
      tz.includes('noronha') ||
      tz.includes('fortaleza') ||
      tz.includes('recife') ||
      tz.includes('bahia') ||
      tz.includes('luanda') ||
      tz.includes('maputo')
    ) {
      return 'pt';
    }
    if (
      tz.includes('moscow') ||
      tz.includes('vladivostok') ||
      tz.includes('yekaterinburg') ||
      tz.includes('novosibirsk') ||
      tz.includes('kaliningrad') ||
      tz.includes('samara') ||
      tz.includes('irkutsk') ||
      tz.includes('almaty')
    ) {
      return 'ru';
    }
    if (
      tz.includes('riyadh') ||
      tz.includes('dubai') ||
      tz.includes('cairo') ||
      tz.includes('qatar') ||
      tz.includes('kuwait') ||
      tz.includes('baghdad') ||
      tz.includes('beirut') ||
      tz.includes('amman') ||
      tz.includes('muscat') ||
      tz.includes('bahrain')
    ) {
      return 'ar';
    }
    if (tz.includes('kolkata') || tz.includes('calcutta') || tz.includes('delhi')) {
      return 'hi';
    }
    if (tz.includes('dhaka')) {
      return 'bn';
    }
  } catch (e) {
    console.error(e);
  }

  return 'en';
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => detectBestLanguage());

  const setLanguage = (code: LanguageCode) => {
    if (code !== language) {
      trackLanguageChange(code);
    }
    setLanguageState(code);
    localStorage.setItem(STORAGE_KEY, code);
  };

  const languageInfo = SUPPORTED_LANGUAGES.find(l => l.code === language) || SUPPORTED_LANGUAGES[1];

  useEffect(() => {
    document.documentElement.dir = languageInfo.dir || 'ltr';
    document.documentElement.lang = languageInfo.code;
  }, [languageInfo]);

  const value = {
    language,
    languageInfo,
    setLanguage,
    t: TRANSLATIONS[language] || TRANSLATIONS.en
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

const LOCAL_COUNTRY_FALLBACKS: Record<string, Record<LanguageCode, string>> = {
  Local: {
    es: 'Local', en: 'Local', zh: '本地', hi: 'स्थानीय', ar: 'محلي',
    fr: 'Local', bn: 'স্থানীয়', pt: 'Local', ru: 'Местный часовой пояс', ja: 'ローカル'
  },
  America: {
    es: 'América', en: 'Americas', zh: '美洲', hi: 'अमेरिका', ar: 'الأمريكتان',
    fr: 'Amériques', bn: 'আমেরিকা', pt: 'Américas', ru: 'Америка', ja: 'アメリカ大陸'
  },
  Europe: {
    es: 'Europa', en: 'Europe', zh: '欧洲', hi: 'यूरोप', ar: 'أوروبا',
    fr: 'Europe', bn: 'ইউরোপ', pt: 'Europa', ru: 'Европа', ja: 'ヨーロッパ'
  },
  Asia: {
    es: 'Asia', en: 'Asia', zh: '亚洲', hi: 'एशिया', ar: 'آسيا',
    fr: 'Asie', bn: 'এশিয়া', pt: 'Ásia', ru: 'Азия', ja: 'アジア'
  },
  Africa: {
    es: 'África', en: 'Africa', zh: '非洲', hi: 'अफ्रीका', ar: 'أفريقيا',
    fr: 'Afrique', bn: 'আফ্রিকা', pt: 'África', ru: 'Африка', ja: 'アフリカ'
  },
  Australia: {
    es: 'Australia', en: 'Australia', zh: '澳大利亚', hi: 'ऑस्ट्रेलिया', ar: 'أستراليا',
    fr: 'Australie', bn: 'অস্ট্রেলিয়া', pt: 'Austrália', ru: 'Австралия', ja: 'オーストラリア'
  },
  Pacific: {
    es: 'Pacífico', en: 'Pacific', zh: '太平洋', hi: 'प्रशांत', ar: 'المحيط الهادئ',
    fr: 'Pacifique', bn: 'প্রশান্ত মহাসাগরীয়', pt: 'Pacífico', ru: 'Тихий океан', ja: '太平洋'
  },
  Atlantic: {
    es: 'Atlántico', en: 'Atlantic', zh: '大西洋', hi: 'अटलांटिक', ar: 'المحيط الأطلسي',
    fr: 'Atlantique', bn: 'আটলান্টিক', pt: 'Atlântico', ru: 'Атлантика', ja: '大西洋'
  },
  Indian: {
    es: 'Océano Índico', en: 'Indian Ocean', zh: '印度洋', hi: 'हिंद महासागर', ar: 'المحيط الهندي',
    fr: 'Océan Indien', bn: 'ভারত মহাসাগর', pt: 'Oceano Índico', ru: 'Индийский океан', ja: 'インド洋'
  },
  Antarctica: {
    es: 'Antártida', en: 'Antarctica', zh: '南极洲', hi: 'अंटार्कटिका', ar: 'القارة القطبية الجنوبية',
    fr: 'Antarctique', bn: 'অ্যান্টার্কটিকা', pt: 'Antártida', ru: 'Антарктида', ja: '南極大陸'
  },
  Arctic: {
    es: 'Ártico', en: 'Arctic', zh: '北极', hi: 'आर्कटिक', ar: 'القطب الشمالي',
    fr: 'Arctique', bn: 'আর্কটিক', pt: 'Ártico', ru: 'Арктика', ja: '北極'
  },
  Etc: {
    es: 'Local', en: 'Local', zh: '本地', hi: 'स्थानीय', ar: 'محلي',
    fr: 'Local', bn: 'স্থানীয়', pt: 'Local', ru: 'Местный часовой пояс', ja: 'ローカル'
  }
};

export function getTranslatedCountry(countryCode: string, locale: string, fallback: string): string {
  const normLang = (locale || 'en').split('-')[0] as LanguageCode;
  if (!countryCode || countryCode === 'LOC' || countryCode.length !== 2) {
    const mapped = LOCAL_COUNTRY_FALLBACKS[fallback] || LOCAL_COUNTRY_FALLBACKS.Local;
    return mapped[normLang] || mapped.en || fallback;
  }
  try {
    const displayNames = new Intl.DisplayNames([locale], { type: 'region' });
    return displayNames.of(countryCode) || fallback;
  } catch (e) {
    return fallback;
  }
}

export const REGION_TRANSLATIONS: Record<string, Record<LanguageCode, string>> = {
  'Norteamérica': {
    en: 'North America', es: 'Norteamérica', fr: 'Amérique du Nord', pt: 'América do Norte',
    zh: '北美洲', hi: 'उत्तरी अमेरिका', ar: 'أمريكا الشمالية', ru: 'Северная Америка',
    ja: '北米', bn: 'উত্তর আমেরিকা'
  },
  'Sudamérica': {
    en: 'South America', es: 'Sudamérica', fr: 'Amérique du Sud', pt: 'América do Sul',
    zh: '南美洲', hi: 'दक्षिण अमेरिका', ar: 'أمريكا الجنوبية', ru: 'Южная Америка',
    ja: '南米', bn: 'দক্ষিণ আমেরিকা'
  },
  'Centroamérica': {
    en: 'Central America', es: 'Centroamérica', fr: 'Amérique centrale', pt: 'América Central',
    zh: '中美洲', hi: 'मध्य अमेरिका', ar: 'أمريكا الوسطى', ru: 'Центральная Америка',
    ja: '中央アメリカ', bn: 'মধ্য আমেরিকা'
  },
  'Caribe': {
    en: 'Caribbean', es: 'Caribe', fr: 'Caraïbes', pt: 'Caribe',
    zh: '加勒比', hi: 'कैरेबियन', ar: 'البحر الكاريبي', ru: 'Карибы',
    ja: 'カリブ海', bn: 'ক্যারিবীয়'
  },
  'Europa': {
    en: 'Europe', es: 'Europa', fr: 'Europe', pt: 'Europa',
    zh: '欧洲', hi: 'यूरोप', ar: 'أوروبا', ru: 'Европа',
    ja: 'ヨーロッパ', bn: 'ইউরোপ'
  },
  'Asia': {
    en: 'Asia', es: 'Asia', fr: 'Asie', pt: 'Ásia',
    zh: '亚洲', hi: 'एशिया', ar: 'آسيا', ru: 'Азия',
    ja: 'アジア', bn: 'এশিয়া'
  },
  'Medio Oriente': {
    en: 'Middle East', es: 'Medio Oriente', fr: 'Moyen-Orient', pt: 'Oriente Médio',
    zh: '中东', hi: 'मध्य पूर्व', ar: 'الشرق الأوسط', ru: 'Ближний Восток',
    ja: '中東', bn: 'মধ্যপ্রাচ্য'
  },
  'África': {
    en: 'Africa', es: 'África', fr: 'Afrique', pt: 'África',
    zh: '非洲', hi: 'अफ्रीका', ar: 'أفريقيا', ru: 'Африка',
    ja: 'アフリカ', bn: 'আফ্রিকা'
  },
  'Oceanía': {
    en: 'Oceania', es: 'Oceanía', fr: 'Océanie', pt: 'Oceania',
    zh: '大洋洲', hi: 'ओशिनिया', ar: 'أوقيانوسيا', ru: 'Океания',
    ja: 'オセアニア', bn: 'ওশেনিয়া'
  },
  'Local': {
    en: 'Local', es: 'Local', fr: 'Local', pt: 'Local',
    zh: '本地', hi: 'स्थानीय', ar: 'محلي', ru: 'Местный',
    ja: 'ローカル', bn: 'স্থানীয়'
  },
  'Americas': {
    en: 'Americas', es: 'América', fr: 'Amériques', pt: 'Américas',
    zh: '美洲', hi: 'अमेरिका', ar: 'الأمريكتان', ru: 'Америка',
    ja: 'アメリカ大陸', bn: 'আমেরিকা'
  },
  'Europe': {
    en: 'Europe', es: 'Europa', fr: 'Europe', pt: 'Europa',
    zh: '欧洲', hi: 'यूरोप', ar: 'أوروبا', ru: 'Европа',
    ja: 'ヨーロッパ', bn: 'ইউরোপ'
  },
  'Oceania': {
    en: 'Oceania', es: 'Oceanía', fr: 'Océanie', pt: 'Oceania',
    zh: '大洋洲', hi: 'ओशिनिया', ar: 'أوقيانوسيا', ru: 'Океания',
    ja: 'オセアニア', bn: 'ওশেনিয়া'
  },
  'Global': {
    en: 'Global', es: 'Global', fr: 'Mondial', pt: 'Global',
    zh: '全球', hi: 'वैश्विक', ar: 'عالمي', ru: 'Глобальный',
    ja: 'グローバル', bn: 'বৈশ্বিক'
  }
};

export function getTranslatedRegion(region: string, langCode: string): string {
  const normLang = langCode.split('-')[0] as LanguageCode;
  const map = REGION_TRANSLATIONS[region];
  if (!map) return region;
  return map[normLang] || map.en || region;
}

export interface TranslatableCity {
  id: string;
  name: string;
  country?: string;
  countryCode?: string;
  region?: string;
  seoSlug?: string;
}

export const CITY_NAME_TRANSLATIONS: Record<string, Record<LanguageCode, string>> = {
  'new-york': { en: 'New York', es: 'Nueva York', fr: 'New York', pt: 'Nova York', zh: '纽约', hi: 'न्यूयॉर्क', ar: 'نيويورك', ru: 'Нью-Йорк', ja: 'ニューヨーク', bn: 'নিউ ইয়র্ক' },
  'washington-dc': { en: 'Washington D.C.', es: 'Washington D.C.', fr: 'Washington D.C.', pt: 'Washington D.C.', zh: '华盛顿哥伦比亚特区', hi: 'वाशिंगटन डी.सी.', ar: 'واشنطن العاصمة', ru: 'Вашингтон', ja: 'ワシントンD.C.', bn: 'ওয়াশিংটন ডিসি' },
  'miami': { en: 'Miami', es: 'Miami', fr: 'Miami', pt: 'Miami', zh: '迈阿密', hi: 'मियामी', ar: 'ميامي', ru: 'Майами', ja: 'マイアミ', bn: 'মিয়ামি' },
  'orlando': { en: 'Orlando', es: 'Orlando', fr: 'Orlando', pt: 'Orlando', zh: '奥兰多', hi: 'ऑरलैंडो', ar: 'أورلاندو', ru: 'Орландо', ja: 'オーランド', bn: 'অরল্যান্ডো' },
  'tampa': { en: 'Tampa', es: 'Tampa', fr: 'Tampa', pt: 'Tampa', zh: '坦帕', hi: 'टैम्पा', ar: 'تامبا', ru: 'Тампа', ja: 'タンパ', bn: 'ট্যাম্পা' },
  'jacksonville': { en: 'Jacksonville', es: 'Jacksonville', fr: 'Jacksonville', pt: 'Jacksonville', zh: '杰克逊维尔', hi: 'जैक्सनविल', ar: 'جاكسونفيل', ru: 'Джексонвилл', ja: 'ジャクソンビル', bn: 'জ্যাকসনভিল' },
  'atlanta': { en: 'Atlanta', es: 'Atlanta', fr: 'Atlanta', pt: 'Atlanta', zh: '亚特兰大', hi: 'अटलांटा', ar: 'أتلانتا', ru: 'Атланта', ja: 'アトランタ', bn: 'আটলান্টা' },
  'charlotte': { en: 'Charlotte', es: 'Charlotte', fr: 'Charlotte', pt: 'Charlotte', zh: '夏洛特', hi: 'शार्लट', ar: 'شارلوت', ru: 'Шарлотт', ja: 'シャーロット', bn: 'শার্লট' },
  'raleigh': { en: 'Raleigh', es: 'Raleigh', fr: 'Raleigh', pt: 'Raleigh', zh: '罗利', hi: 'रैले', ar: 'رالي', ru: 'Роли', ja: 'ローリー', bn: 'রালে' },
  'philadelphia': { en: 'Philadelphia', es: 'Filadelfia', fr: 'Philadelphie', pt: 'Filadélfia', zh: '费城', hi: 'फिलाडेल्फिया', ar: 'فيلادلفيا', ru: 'Филадельфия', ja: 'フィラデルフィア', bn: 'ফিলাডেলফিয়া' },
  'pittsburgh': { en: 'Pittsburgh', es: 'Pittsburgh', fr: 'Pittsburgh', pt: 'Pittsburgh', zh: '匹兹堡', hi: 'पिट्सबर्ग', ar: 'بيتسبرغ', ru: 'Питтсбург', ja: 'ピッツバーグ', bn: 'পিটসবার্গ' },
  'boston': { en: 'Boston', es: 'Boston', fr: 'Boston', pt: 'Boston', zh: '波士顿', hi: 'बोस्टन', ar: 'بوسطن', ru: 'Бостон', ja: 'ボストン', bn: 'বস্টন' },
  'baltimore': { en: 'Baltimore', es: 'Baltimore', fr: 'Baltimore', pt: 'Baltimore', zh: '巴尔的摩', hi: 'बाल्टीमोर', ar: 'بالتيمور', ru: 'Балтимор', ja: 'ボルチモア', bn: 'বাল্টিমোর' },
  'detroit': { en: 'Detroit', es: 'Detroit', fr: 'Détroit', pt: 'Detroit', zh: '底特律', hi: 'डेट्रॉइट', ar: 'ديترويت', ru: 'Детройт', ja: 'デトロイト', bn: 'ডেট্রয়েট' },
  'columbus': { en: 'Columbus', es: 'Columbus', fr: 'Columbus', pt: 'Columbus', zh: '哥伦布', hi: 'कोलंबस', ar: 'كولومبوس', ru: 'Колумбус', ja: 'コロンバス', bn: 'কলম্বাস' },
  'cleveland': { en: 'Cleveland', es: 'Cleveland', fr: 'Cleveland', pt: 'Cleveland', zh: '克利夫兰', hi: 'क्लीवलैंड', ar: 'كليفلاند', ru: 'Кливленд', ja: 'クリーブランド', bn: 'ক্লিভল্যান্ড' },
  'cincinnati': { en: 'Cincinnati', es: 'Cincinnati', fr: 'Cincinnati', pt: 'Cincinnati', zh: '辛辛那提', hi: 'सिनसिनाटी', ar: 'سينسيناتي', ru: 'Цинциннати', ja: 'シンシナティ', bn: 'সিনসিনাটি' },
  'indianapolis': { en: 'Indianapolis', es: 'Indianápolis', fr: 'Indianapolis', pt: 'Indianápolis', zh: '印第安纳波利斯', hi: 'इंडियानापोलिस', ar: 'إنديانابوليس', ru: 'Индианаполис', ja: 'インディアナポリス', bn: 'ইন্ডিয়ানাপোলিস' },
  'louisville': { en: 'Louisville', es: 'Louisville', fr: 'Louisville', pt: 'Louisville', zh: '路易斯维尔', hi: 'लुईविल', ar: 'لويفيل', ru: 'Луисвилл', ja: 'ルイビル', bn: 'লুইভিল' },
  'richmond': { en: 'Richmond', es: 'Richmond', fr: 'Richmond', pt: 'Richmond', zh: '里士满', hi: 'रिचमंड', ar: 'ريتشموند', ru: 'Ричмонд', ja: 'リッチモンド', bn: 'রিচমন্ড' },
  'chicago': { en: 'Chicago', es: 'Chicago', fr: 'Chicago', pt: 'Chicago', zh: '芝加哥', hi: 'शिकागो', ar: 'شيكاغو', ru: 'Чикаго', ja: 'シカゴ', bn: 'শিকাগো' },
  'houston': { en: 'Houston', es: 'Houston', fr: 'Houston', pt: 'Houston', zh: '休斯敦', hi: 'ह्यूस्टन', ar: 'هيوستن', ru: 'Хьюстон', ja: 'ヒューストン', bn: 'হিউস্টন' },
  'dallas': { en: 'Dallas', es: 'Dallas', fr: 'Dallas', pt: 'Dallas', zh: '达拉斯', hi: 'डलास', ar: 'دالاس', ru: 'Даллас', ja: 'ダラス', bn: 'ডালাস' },
  'austin': { en: 'Austin', es: 'Austin', fr: 'Austin', pt: 'Austin', zh: '奥斯汀', hi: 'ऑस्टिन', ar: 'أوستن', ru: 'Остин', ja: 'オースティン', bn: 'অস্টিন' },
  'san-antonio': { en: 'San Antonio', es: 'San Antonio', fr: 'San Antonio', pt: 'San Antonio', zh: '圣安东尼奥', hi: 'सैन एंटोनियो', ar: 'سان أنطونيو', ru: 'Сан-Антонио', ja: 'サンアントニオ', bn: 'সান আন্তোনিও' },
  'fort-worth': { en: 'Fort Worth', es: 'Fort Worth', fr: 'Fort Worth', pt: 'Fort Worth', zh: '沃思堡', hi: 'फोर्ट वर्थ', ar: 'فورت وورث', ru: 'Форт-Уэрт', ja: 'フォートワース', bn: 'ফোর্ট ওয়ার্থ' },
  'new-orleans': { en: 'New Orleans', es: 'Nueva Orleans', fr: 'La Nouvelle-Orléans', pt: 'Nova Orleans', zh: '新奥尔良', hi: 'न्यू ऑरलियन्स', ar: 'نيو أورليانز', ru: 'Новый Орлеан', ja: 'ニューオーリンズ', bn: 'নিউ অরলিন্স' },
  'nashville': { en: 'Nashville', es: 'Nashville', fr: 'Nashville', pt: 'Nashville', zh: '纳什维尔', hi: 'नैशविल', ar: 'ناشفيل', ru: 'Нэшвилл', ja: 'ナッシュビル', bn: 'ন্যাশভিল' },
  'memphis': { en: 'Memphis', es: 'Memphis', fr: 'Memphis', pt: 'Memphis', zh: '孟菲斯', hi: 'मेम्फिस', ar: 'ممفيس', ru: 'Мемфис', ja: 'メンフィス', bn: 'মেমফিস' },
  'minneapolis': { en: 'Minneapolis', es: 'Mineápolis', fr: 'Minneapolis', pt: 'Minneapolis', zh: '明尼阿波利斯', hi: 'मिनियापोलिस', ar: 'منيابولس', ru: 'Миннеаполис', ja: 'ミネアポリス', bn: 'মিনিয়াপোলিস' },
  'st-louis': { en: 'St. Louis', es: 'San Luis', fr: 'Saint-Louis', pt: 'Saint Louis', zh: '圣路易斯', hi: 'सेंट लुइस', ar: 'سانت لويس', ru: 'Сент-Луис', ja: 'セントルイス', bn: 'সেন্ট লুইস' },
  'kansas-city': { en: 'Kansas City', es: 'Kansas City', fr: 'Kansas City', pt: 'Kansas City', zh: '堪萨斯城', hi: 'कैनसस सिटी', ar: 'كانساس سيتي', ru: 'Канзас-Сити', ja: 'カンザスシティ', bn: 'ক্যানসাস সিটি' },
  'milwaukee': { en: 'Milwaukee', es: 'Milwaukee', fr: 'Milwaukee', pt: 'Milwaukee', zh: '密尔沃基', hi: 'मिल्वौकी', ar: 'ميلووكي', ru: 'Милуоки', ja: 'ミルウォーキー', bn: 'মিলওয়াকি' },
  'oklahoma-city': { en: 'Oklahoma City', es: 'Oklahoma City', fr: 'Oklahoma City', pt: 'Oklahoma City', zh: '俄克拉荷马城', hi: 'ओक्लाहोमा सिटी', ar: 'أوكلاهوما سيتي', ru: 'Оклахома-Сити', ja: 'オクラホマシティ', bn: 'ওকলাহোমা সিটি' },
  'omaha': { en: 'Omaha', es: 'Omaha', fr: 'Omaha', pt: 'Omaha', zh: '奥马哈', hi: 'ओमाहा', ar: 'أوماها', ru: 'Омаха', ja: 'オマハ', bn: 'ওমাহা' },
  'denver': { en: 'Denver', es: 'Denver', fr: 'Denver', pt: 'Denver', zh: '丹佛', hi: 'डेनवर', ar: 'دنفر', ru: 'Денвер', ja: 'デンバー', bn: 'ডেনভার' },
  'phoenix': { en: 'Phoenix', es: 'Phoenix', fr: 'Phoenix', pt: 'Phoenix', zh: '菲尼克斯', hi: 'फीनिक्स', ar: 'فينيكس', ru: 'Финикс', ja: 'フェニックス', bn: 'ফিনিক্স' },
  'salt-lake-city': { en: 'Salt Lake City', es: 'Salt Lake City', fr: 'Salt Lake City', pt: 'Salt Lake City', zh: '盐湖城', hi: 'सॉल्ट लेक सिटी', ar: 'سولت ليك سيتي', ru: 'Солт-Лейк-Сити', ja: 'ソルトレイクシティ', bn: 'সল্ট লেক সিটি' },
  'albuquerque': { en: 'Albuquerque', es: 'Albuquerque', fr: 'Albuquerque', pt: 'Albuquerque', zh: '阿尔伯克基', hi: 'अल्बुकर्क', ar: 'ألبوكيرك', ru: 'Альбукерке', ja: 'アルバカーキ', bn: 'আলবুকার্ক' },
  'el-paso': { en: 'El Paso', es: 'El Paso', fr: 'El Paso', pt: 'El Paso', zh: '埃尔帕索', hi: 'एल पासो', ar: 'إل باسو', ru: 'Эль-Пасо', ja: 'エルパソ', bn: 'এল পাসো' },
  'los-angeles': { en: 'Los Angeles', es: 'Los Ángeles', fr: 'Los Angeles', pt: 'Los Angeles', zh: '洛杉矶', hi: 'लॉस एंजिल्स', ar: 'لوس أنجلوس', ru: 'Лос-Анджелес', ja: 'ロサンゼルス', bn: 'লস অ্যাঞ্জেলেস' },
  'san-francisco': { en: 'San Francisco', es: 'San Francisco', fr: 'San Francisco', pt: 'São Francisco', zh: '旧金山', hi: 'सैन फ्रांसिस्को', ar: 'سان فرانسيسكو', ru: 'Сан-Франциско', ja: 'サンフランシスコ', bn: 'সান ফ্রান্সিসকো' },
  'san-diego': { en: 'San Diego', es: 'San Diego', fr: 'San Diego', pt: 'San Diego', zh: '圣迭戈', hi: 'सैन डिएगो', ar: 'سان دييغو', ru: 'Сан-Диего', ja: 'サンディエゴ', bn: 'সান দিয়েগো' },
  'san-jose-ca': { en: 'San Jose (CA)', es: 'San José (CA)', fr: 'San José (CA)', pt: 'San José (CA)', zh: '圣何塞 (加州)', hi: 'सैन होज़े (कैलिफ़ोर्निया)', ar: 'سان خوسيه (كاليفورنيا)', ru: 'Сан-Хосе (Калифорния)', ja: 'サンノゼ (カリフォルニア)', bn: 'সান হোসে (ক্যালিফোর্নিয়া)' },
  'sacramento': { en: 'Sacramento', es: 'Sacramento', fr: 'Sacramento', pt: 'Sacramento', zh: '萨克拉门托', hi: 'सैक्रामेंटो', ar: 'ساكرامنتو', ru: 'Сакраменто', ja: 'サクラメント', bn: 'স্যাক্রামেন্টো' },
  'las-vegas': { en: 'Las Vegas', es: 'Las Vegas', fr: 'Las Vegas', pt: 'Las Vegas', zh: '拉斯维加斯', hi: 'लास वेगास', ar: 'لاس فيغاس', ru: 'Лас-Вегас', ja: 'ラスベガス', bn: 'লাস ভেগাস' },
  'seattle': { en: 'Seattle', es: 'Seattle', fr: 'Seattle', pt: 'Seattle', zh: '西雅图', hi: 'सिएटल', ar: 'سياتل', ru: 'Сиэтл', ja: 'シアトル', bn: 'সিয়াটল' },
  'portland': { en: 'Portland', es: 'Portland', fr: 'Portland', pt: 'Portland', zh: '波特兰', hi: 'पोर्टलैंड', ar: 'بورتلاند', ru: 'Портленд', ja: 'ポートランド', bn: 'পোর্টল্যান্ড' },
  'anchorage': { en: 'Anchorage', es: 'Anchorage', fr: 'Anchorage', pt: 'Anchorage', zh: '安克雷奇', hi: 'एंकरेज', ar: 'أنكوريج', ru: 'Анкоридж', ja: 'アンカレッジ', bn: 'অ্যাঙ্কোরেজ' },
  'honolulu': { en: 'Honolulu', es: 'Honolulu', fr: 'Honolulu', pt: 'Honolulu', zh: '檀香山', hi: 'होनोलुलु', ar: 'هونولولو', ru: 'Гонолулу', ja: 'ホノルル', bn: 'হনোলুলু' },
  'santo-domingo': { en: 'Santo Domingo', es: 'Santo Domingo', fr: 'Saint-Domingue', pt: 'Santo Domingo', zh: '圣多明各', hi: 'सैंटो डोमिंगो', ar: 'سانتو دومينغو', ru: 'Санто-Доминго', ja: 'サントドミンゴ', bn: 'সান্তো ডোমিঙ্গো' },
  'san-juan': { en: 'San Juan', es: 'San Juan', fr: 'San Juan', pt: 'San Juan', zh: '圣胡安', hi: 'सैन जुआन', ar: 'سان خوان', ru: 'Сан-Хуан', ja: 'サンフアン', bn: 'সান জুয়ান' },
  'la-habana': { en: 'Havana', es: 'La Habana', fr: 'La Havane', pt: 'Havana', zh: '哈瓦那', hi: 'हवाना', ar: 'هافانا', ru: 'Гавана', ja: 'ハバナ', bn: 'হাভানা' },
  'mexico-city': { en: 'Mexico City', es: 'Ciudad de México', fr: 'Mexico', pt: 'Cidade do México', zh: '墨西哥城', hi: 'मेक्सिको सिटी', ar: 'مدينة مكسيكو', ru: 'Мехико', ja: 'メキシコシティ', bn: 'মেক্সিকো সিটি' },
  'bogota': { en: 'Bogota', es: 'Bogotá', fr: 'Bogota', pt: 'Bogotá', zh: '波哥大', hi: 'बोगोटा', ar: 'بوغوتا', ru: 'Богота', ja: 'ボゴタ', bn: 'বোগোটা' },
  'buenos-aires': { en: 'Buenos Aires', es: 'Buenos Aires', fr: 'Buenos Aires', pt: 'Buenos Aires', zh: '布宜诺斯艾利斯', hi: 'ब्यूनस आयर्स', ar: 'بوينس آيرس', ru: 'Буэнос-Айрес', ja: 'ブエノスアイレス', bn: 'বুয়েনস আইরেস' },
  'sao-paulo': { en: 'Sao Paulo', es: 'São Paulo', fr: 'São Paulo', pt: 'São Paulo', zh: '圣保罗', hi: 'साओ पाउलो', ar: 'ساو باولو', ru: 'Сан-Паулу', ja: 'サンパウロ', bn: 'সাঁও পাওলো' },
  'santiago': { en: 'Santiago', es: 'Santiago', fr: 'Santiago', pt: 'Santiago', zh: '圣地亚哥', hi: 'सैंटियागो', ar: 'سانتياغو', ru: 'Сантьяго', ja: 'サンティアゴ', bn: 'সান্তিয়াগো' },
  'lima': { en: 'Lima', es: 'Lima', fr: 'Lima', pt: 'Lima', zh: '利马', hi: 'लीमा', ar: 'ليما', ru: 'Лима', ja: 'リマ', bn: 'লিমা' },
  'caracas': { en: 'Caracas', es: 'Caracas', fr: 'Caracas', pt: 'Caracas', zh: '加拉加斯', hi: 'कराकास', ar: 'كاراكاس', ru: 'Каракас', ja: 'カラカス', bn: 'কারাকাস' },
  'quito': { en: 'Quito', es: 'Quito', fr: 'Quito', pt: 'Quito', zh: '基多', hi: 'क्विटो', ar: 'كيتو', ru: 'Кито', ja: 'キト', bn: 'কিতো' },
  'san-jose': { en: 'San Jose', es: 'San José', fr: 'San José', pt: 'San José', zh: '圣何塞', hi: 'सैन होज़े', ar: 'سان خوسيه', ru: 'Сан-Хосе', ja: 'サンホセ', bn: 'সান হোসে' },
  'panama': { en: 'Panama City', es: 'Ciudad de Panamá', fr: 'Panama', pt: 'Cidade do Panamá', zh: '巴拿马城', hi: 'पनामा सिटी', ar: 'بنما سيتي', ru: 'Панама', ja: 'パナマ市', bn: 'পানামা সিটি' },
  'montevideo': { en: 'Montevideo', es: 'Montevideo', fr: 'Montevideo', pt: 'Montevidéu', zh: '蒙得维的亚', hi: 'मोंटेवीडियो', ar: 'مونتيفيديو', ru: 'Монтевидео', ja: 'モンテビデオ', bn: 'মন্টেভিডিও' },
  'toronto': { en: 'Toronto', es: 'Toronto', fr: 'Toronto', pt: 'Toronto', zh: '多伦多', hi: 'टोरंटो', ar: 'تورونتو', ru: 'Торонто', ja: 'トロント', bn: 'টরন্টো' },
  'vancouver': { en: 'Vancouver', es: 'Vancouver', fr: 'Vancouver', pt: 'Vancouver', zh: '温哥华', hi: 'वैंकूवर', ar: 'فانكوفر', ru: 'Ванкувер', ja: 'バンクーバー', bn: 'ভ্যাঙ্কুভার' },
  'madrid': { en: 'Madrid', es: 'Madrid', fr: 'Madrid', pt: 'Madri', zh: '马德里', hi: 'मैड्रिड', ar: 'مدريد', ru: 'Мадрид', ja: 'マドリード', bn: 'মাদ্রিদ' },
  'barcelona': { en: 'Barcelona', es: 'Barcelona', fr: 'Barcelone', pt: 'Barcelona', zh: '巴塞罗那', hi: 'बार्सिलोना', ar: 'برشلونة', ru: 'Барселона', ja: 'バルセロナ', bn: 'বার্সেলোনা' },
  'london': { en: 'London', es: 'Londres', fr: 'Londres', pt: 'Londres', zh: '伦敦', hi: 'लंदन', ar: 'لندن', ru: 'Лондон', ja: 'ロンドン', bn: 'লন্ডন' },
  'paris': { en: 'Paris', es: 'París', fr: 'Paris', pt: 'Paris', zh: '巴黎', hi: 'पेरिस', ar: 'باريس', ru: 'Париж', ja: 'パリ', bn: 'প্যারিস' },
  'berlin': { en: 'Berlin', es: 'Berlín', fr: 'Berlin', pt: 'Berlim', zh: '柏林', hi: 'बर्लिन', ar: 'برلين', ru: 'Берлин', ja: 'ベルリン', bn: 'বার্লিন' },
  'rome': { en: 'Rome', es: 'Roma', fr: 'Rome', pt: 'Roma', zh: '罗马', hi: 'रोम', ar: 'روما', ru: 'Рим', ja: 'ローマ', bn: 'রোম' },
  'amsterdam': { en: 'Amsterdam', es: 'Ámsterdam', fr: 'Amsterdam', pt: 'Amsterdã', zh: '阿姆斯特丹', hi: 'एम्स्टर्डम', ar: 'أمستردام', ru: 'Амстердам', ja: 'アムステルダム', bn: 'আমস্টারডাম' },
  'lisbon': { en: 'Lisbon', es: 'Lisboa', fr: 'Lisbonne', pt: 'Lisboa', zh: '里斯本', hi: 'लिस्बन', ar: 'لشبونة', ru: 'Лиссабон', ja: 'リスボン', bn: 'লিসবন' },
  'brussels': { en: 'Brussels', es: 'Bruselas', fr: 'Bruxelles', pt: 'Bruxelas', zh: '布鲁塞尔', hi: 'ब्रुसेल्स', ar: 'بروكسل', ru: 'Брюссель', ja: 'ブリュッセル', bn: 'ব্রাসেলস' },
  'vienna': { en: 'Vienna', es: 'Viena', fr: 'Vienne', pt: 'Viena', zh: '维也纳', hi: 'वियना', ar: 'فيينا', ru: 'Вена', ja: 'ウィーン', bn: 'ভিয়েনা' },
  'athens': { en: 'Athens', es: 'Atenas', fr: 'Athènes', pt: 'Atenas', zh: '雅典', hi: 'एथेंस', ar: 'أثينا', ru: 'Афины', ja: 'アテネ', bn: 'এথেন্স' },
  'zurich': { en: 'Zurich', es: 'Zúrich', fr: 'Zurich', pt: 'Zurique', zh: '苏黎世', hi: 'ज्यूरिख', ar: 'زيورخ', ru: 'Цюрих', ja: 'チューリッヒ', bn: 'জুরিখ' },
  'moscow': { en: 'Moscow', es: 'Moscú', fr: 'Moscou', pt: 'Moscou', zh: '莫斯科', hi: 'मास्को', ar: 'موسكو', ru: 'Москва', ja: 'モスクワ', bn: 'মস্কো' },
  'tokyo': { en: 'Tokyo', es: 'Tokio', fr: 'Tokyo', pt: 'Tóquio', zh: '东京', hi: 'टोक्यो', ar: 'طوكيو', ru: 'Токио', ja: '東京', bn: 'টোকিও' },
  'seoul': { en: 'Seoul', es: 'Seúl', fr: 'Séoul', pt: 'Seul', zh: '首尔', hi: 'सियोल', ar: 'سيول', ru: 'Сеул', ja: 'ソウル', bn: 'সিওল' },
  'beijing': { en: 'Beijing', es: 'Pekín', fr: 'Pékin', pt: 'Pequim', zh: '北京', hi: 'बीजिंग', ar: 'بكين', ru: 'Пекин', ja: '北京', bn: 'বেইজিং' },
  'hong-kong': { en: 'Hong Kong', es: 'Hong Kong', fr: 'Hong Kong', pt: 'Hong Kong', zh: '香港', hi: 'हांगकांग', ar: 'هونغ كونغ', ru: 'Гонконг', ja: '香港', bn: 'হংকং' },
  'singapore': { en: 'Singapore', es: 'Singapur', fr: 'Singapour', pt: 'Singapura', zh: '新加坡', hi: 'सिंगापुर', ar: 'سنغافورة', ru: 'Сингапур', ja: 'シンガポール', bn: 'সিঙ্গাপুর' },
  'bangkok': { en: 'Bangkok', es: 'Bangkok', fr: 'Bangkok', pt: 'Bangkok', zh: '曼谷', hi: 'बैंकॉक', ar: 'بانكوك', ru: 'Бангкок', ja: 'バンコク', bn: 'ব্যাংকক' },
  'new-delhi': { en: 'New Delhi', es: 'Nueva Delhi', fr: 'New Delhi', pt: 'Nova Déli', zh: '新德里', hi: 'नई दिल्ली', ar: 'نيودلهي', ru: 'Нью-Дели', ja: 'ニューデリー', bn: 'নয়াদিল্লি' },
  'dubai': { en: 'Dubai', es: 'Dubái', fr: 'Dubaï', pt: 'Dubai', zh: '迪拜', hi: 'दुबई', ar: 'دبي', ru: 'Дубай', ja: 'ドバイ', bn: 'দুবাই' },
  'istanbul': { en: 'Istanbul', es: 'Estambul', fr: 'Istanbul', pt: 'Istambul', zh: '伊斯坦布尔', hi: 'इस्तांबुल', ar: 'إسطنبول', ru: 'Стамбул', ja: 'イスタンブール', bn: 'ইস্তাম্বুল' },
  'cairo': { en: 'Cairo', es: 'El Cairo', fr: 'Le Caire', pt: 'Cairo', zh: '开罗', hi: 'काहिरा', ar: 'القاهرة', ru: 'Каир', ja: 'カイロ', bn: 'কায়রো' },
  'johannesburg': { en: 'Johannesburg', es: 'Johannesburgo', fr: 'Johannesbourg', pt: 'Joanesburgo', zh: '约翰内斯堡', hi: 'जोहान्सबर्ग', ar: 'جوهانسبرغ', ru: 'Йоханнесбург', ja: 'ヨハネスブルグ', bn: 'জোহানেসবার্গ' },
  'sydney': { en: 'Sydney', es: 'Sídney', fr: 'Sydney', pt: 'Sydney', zh: '悉尼', hi: 'सिडनी', ar: 'سيدني', ru: 'Сидней', ja: 'シドニー', bn: 'সিডনি' },
  'melbourne': { en: 'Melbourne', es: 'Melbourne', fr: 'Melbourne', pt: 'Melbourne', zh: '墨尔本', hi: 'मेलबर्न', ar: 'ملبورن', ru: 'Мельбурн', ja: 'メルボルン', bn: 'মেলবোর্ন' },
  'auckland': { en: 'Auckland', es: 'Auckland', fr: 'Auckland', pt: 'Auckland', zh: '奥克兰', hi: 'ऑकलैंड', ar: 'أوكلاند', ru: 'Окленд', ja: 'オークランド', bn: 'অকল্যান্ড' },
  'stockholm': { en: 'Stockholm', es: 'Estocolmo', fr: 'Stockholm', pt: 'Estocolmo', zh: '斯德哥尔摩', hi: 'स्टॉकहोम', ar: 'ستوكهولم', ru: 'Стокгольм', ja: 'ストックホルム', bn: 'স্টকহোম' },
  'oslo': { en: 'Oslo', es: 'Oslo', fr: 'Oslo', pt: 'Oslo', zh: '奥斯陆', hi: 'ओस्लो', ar: 'أوسلو', ru: 'Осло', ja: 'オスロ', bn: 'অসলো' },
  'copenhagen': { en: 'Copenhagen', es: 'Copenhague', fr: 'Copenhague', pt: 'Copenhague', zh: '哥本哈根', hi: 'कोपेनहेगन', ar: 'كوبنهاغن', ru: 'Копенгаген', ja: 'コペンハーゲン', bn: 'কোপেনহেগেন' },
  'helsinki': { en: 'Helsinki', es: 'Helsinki', fr: 'Helsinki', pt: 'Helsinque', zh: '赫尔辛基', hi: 'हेलसिंकी', ar: 'هلسنكي', ru: 'Хельсинки', ja: 'ヘルシンキ', bn: 'হেলসিঙ্কি' },
  'reykjavik': { en: 'Reykjavik', es: 'Reikiavik', fr: 'Reykjavik', pt: 'Reykjavik', zh: '雷克雅未克', hi: 'रेकजाविक', ar: 'ريكيافيك', ru: 'Рейкьявик', ja: 'レイキャビク', bn: 'রেকিয়াভিক' },
  'dublin': { en: 'Dublin', es: 'Dublín', fr: 'Dublin', pt: 'Dublin', zh: '都柏林', hi: 'डबलिन', ar: 'دبلن', ru: 'Дублин', ja: 'ダブリン', bn: 'ডাবলিন' },
  'warsaw': { en: 'Warsaw', es: 'Varsovia', fr: 'Varsovie', pt: 'Varsóvia', zh: '华沙', hi: 'वारसॉ', ar: 'وارسو', ru: 'Варшава', ja: 'ワルシャワ', bn: 'ওয়ারশ' },
  'prague': { en: 'Prague', es: 'Praga', fr: 'Prague', pt: 'Praga', zh: '布拉格', hi: 'प्राग', ar: 'براغ', ru: 'Прага', ja: 'プラハ', bn: 'প্রাগ' },
  'budapest': { en: 'Budapest', es: 'Budapest', fr: 'Budapest', pt: 'Budapeste', zh: '布达佩斯', hi: 'बुडापेस्ट', ar: 'بودابست', ru: 'Будапешт', ja: 'ブダペスト', bn: 'বুদাপেস্ট' },
  'bucharest': { en: 'Bucharest', es: 'Bucarest', fr: 'Bucarest', pt: 'Bucareste', zh: '布加勒斯特', hi: 'बुखारेस्ट', ar: 'بوخارست', ru: 'Бухарест', ja: 'ブカレスト', bn: 'বুখারেস্ট' },
  'kyiv': { en: 'Kyiv', es: 'Kiev', fr: 'Kyiv', pt: 'Kiev', zh: '基辅', hi: 'कीव', ar: 'كييف', ru: 'Киев', ja: 'キーウ', bn: 'কিয়েভ' },
  'belgrade': { en: 'Belgrade', es: 'Belgrado', fr: 'Belgrade', pt: 'Belgrado', zh: '贝尔格莱德', hi: 'बेलग्रेड', ar: 'بلغراد', ru: 'Белград', ja: 'ベオグラード', bn: 'বেলগ্রেড' },
  'jakarta': { en: 'Jakarta', es: 'Yakarta', fr: 'Jakarta', pt: 'Jacarta', zh: '雅加达', hi: 'जकार्ता', ar: 'جاكرتا', ru: 'Джакарта', ja: 'ジャカルタ', bn: 'জাকার্তা' },
  'manila': { en: 'Manila', es: 'Manila', fr: 'Manille', pt: 'Manila', zh: '马尼拉', hi: 'मनीला', ar: 'مانيلا', ru: 'Манила', ja: 'マニラ', bn: 'ম্যানিলা' },
  'kuala-lumpur': { en: 'Kuala Lumpur', es: 'Kuala Lumpur', fr: 'Kuala Lumpur', pt: 'Kuala Lumpur', zh: '吉隆坡', hi: 'कुआलालंपुर', ar: 'كوالالمبور', ru: 'Куала-Лумпур', ja: 'クアラルンプール', bn: 'কুয়ালালামপুর' },
  'hanoi': { en: 'Hanoi', es: 'Hanói', fr: 'Hanoï', pt: 'Hanói', zh: '河内', hi: 'हनोई', ar: 'هانوي', ru: 'Ханой', ja: 'ハノイ', bn: 'হ্যানয়' },
  'ho-chi-minh': { en: 'Ho Chi Minh City', es: 'Ciudad Ho Chi Minh', fr: 'Hô Chi Minh-Ville', pt: 'Cidade de Ho Chi Minh', zh: '胡志明市', hi: 'हो ची मिन्ह सिटी', ar: 'مدينة هو تشي منه', ru: 'Хошимин', ja: 'ホーチミン市', bn: 'হো চি মিন সিটি' },
  'taipei': { en: 'Taipei', es: 'Taipéi', fr: 'Taipei', pt: 'Taipei', zh: '台北', hi: 'ताइपे', ar: 'تايبيه', ru: 'Тайбэй', ja: '台北', bn: 'তাইপেই' },
  'kathmandu': { en: 'Kathmandu', es: 'Katmandú', fr: 'Katmandou', pt: 'Catmandu', zh: '加德满都', hi: 'काठमांडू', ar: 'كاتماندو', ru: 'Катманду', ja: 'カトマンズ', bn: 'কাঠমান্ডু' },
  'dhaka': { en: 'Dhaka', es: 'Daca', fr: 'Dacca', pt: 'Daca', zh: '达卡', hi: 'ढाका', ar: 'دكا', ru: 'Дакка', ja: 'ダッカ', bn: 'ঢাকা' },
  'karachi': { en: 'Karachi', es: 'Karachi', fr: 'Karachi', pt: 'Carachi', zh: '卡拉奇', hi: 'कराची', ar: 'كراتشي', ru: 'Карачи', ja: 'カラチ', bn: 'করাচি' },
  'islamabad': { en: 'Islamabad', es: 'Islamabad', fr: 'Islamabad', pt: 'Islamabad', zh: '伊斯兰堡', hi: 'इस्लामाबाद', ar: 'إسلام آباد', ru: 'Исламабад', ja: 'イスラマバード', bn: 'ইসলামাবাদ' },
  'colombo': { en: 'Colombo', es: 'Colombo', fr: 'Colombo', pt: 'Colombo', zh: '科伦坡', hi: 'कोलंबो', ar: 'كولومبو', ru: 'Коломбо', ja: 'コロンボ', bn: 'কলম্বো' },
  'almaty': { en: 'Almaty', es: 'Almaty', fr: 'Almaty', pt: 'Almaty', zh: '阿拉木图', hi: 'अल्माटी', ar: 'ألماتي', ru: 'Алматы', ja: 'アルマトイ', bn: 'আলমাতি' },
  'ulaanbaatar': { en: 'Ulaanbaatar', es: 'Ulán Bator', fr: 'Oulan-Bator', pt: 'Ulan Bator', zh: '乌兰巴托', hi: 'उलानबटार', ar: 'أولان باتور', ru: 'Улан-Батор', ja: 'ウランバートル', bn: 'উলানবাটর' },
  'riyadh': { en: 'Riyadh', es: 'Riad', fr: 'Riyad', pt: 'Riade', zh: '利雅得', hi: 'रियाद', ar: 'الرياض', ru: 'Эр-Рияд', ja: 'リヤド', bn: 'রিয়াদ' },
  'jeddah': { en: 'Jeddah', es: 'Yeda', fr: 'Djeddah', pt: 'Jidá', zh: '吉达', hi: 'जेद्दा', ar: 'جدة', ru: 'Джидда', ja: 'ジッダ', bn: 'জেদ্দা' },
  'tehran': { en: 'Tehran', es: 'Teherán', fr: 'Téhéran', pt: 'Teerã', zh: '德黑兰', hi: 'तेहरान', ar: 'طهران', ru: 'Тегеран', ja: 'テヘラン', bn: 'তেহরান' },
  'doha': { en: 'Doha', es: 'Doha', fr: 'Doha', pt: 'Doha', zh: '多哈', hi: 'दोहा', ar: 'الدوحة', ru: 'Доха', ja: 'ドーハ', bn: 'দোহা' },
  'tel-aviv': { en: 'Tel Aviv', es: 'Tel Aviv', fr: 'Tel Aviv', pt: 'Tel Aviv', zh: '特拉维夫', hi: 'तेल अवीव', ar: 'تل أبيب', ru: 'Тель-Авив', ja: 'テルアビブ', bn: 'তেল আবিব' },
  'kuwait-city': { en: 'Kuwait City', es: 'Ciudad de Kuwait', fr: 'Koweït', pt: 'Cidade do Kuwait', zh: '科威特城', hi: 'कुवैत सिटी', ar: 'مدينة الكويت', ru: 'Эль-Кувейт', ja: 'クウェート市', bn: 'কুয়েত সিটি' },
  'lagos': { en: 'Lagos', es: 'Lagos', fr: 'Lagos', pt: 'Lagos', zh: '拉各斯', hi: 'लागोस', ar: 'لاغوس', ru: 'Лагос', ja: 'ラゴス', bn: 'লাগোস' },
  'nairobi': { en: 'Nairobi', es: 'Nairobi', fr: 'Nairobi', pt: 'Nairóbi', zh: '内罗毕', hi: 'नैरोबी', ar: 'نيروبي', ru: 'Найроби', ja: 'ナイロビ', bn: 'নাইরোবি' },
  'casablanca': { en: 'Casablanca', es: 'Casablanca', fr: 'Casablanca', pt: 'Casablanca', zh: '卡萨布兰卡', hi: 'कासाब्लांका', ar: 'الدار البيضاء', ru: 'Касабланка', ja: 'カサブランカ', bn: 'কাসাব্লাঙ্কা' },
  'addis-ababa': { en: 'Addis Ababa', es: 'Adís Abeba', fr: 'Addis-Abeba', pt: 'Adis Abeba', zh: '亚的斯亚贝巴', hi: 'अदीस अबाबा', ar: 'أديس أबाबा', ru: 'Аддис-Абеба', ja: 'アディスアベバ', bn: 'আদ্দিস আবাবা' },
  'accra': { en: 'Accra', es: 'Acra', fr: 'Accra', pt: 'Acra', zh: '阿克拉', hi: 'अकरा', ar: 'أكرا', ru: 'Аккра', ja: 'アクラ', bn: 'আক্রা' },
  'dakar': { en: 'Dakar', es: 'Dakar', fr: 'Dakar', pt: 'Dacar', zh: '达喀尔', hi: 'डकार', ar: 'داكار', ru: 'Дакар', ja: 'ダカール', bn: 'ডাকার' },
  'algiers': { en: 'Algiers', es: 'Argel', fr: 'Alger', pt: 'Argel', zh: '阿尔及尔', hi: 'अल्जीयर्स', ar: 'الجزائر', ru: 'Алжир', ja: 'アルジェ', bn: 'আলজিয়ার্স' },
  'luanda': { en: 'Luanda', es: 'Luanda', fr: 'Luanda', pt: 'Luanda', zh: '罗安达', hi: 'लुआंडा', ar: 'لواندا', ru: 'Луанда', ja: 'ルアンダ', bn: 'লুয়ান্ডা' },
  'cape-town': { en: 'Cape Town', es: 'Ciudad del Cabo', fr: 'Le Cap', pt: 'Cidade do Cabo', zh: '开普敦', hi: 'केप टाउन', ar: 'كيب تاون', ru: 'Кейптаун', ja: 'ケープタウン', bn: 'কেপ টাউন' },
  'la-paz': { en: 'La Paz', es: 'La Paz', fr: 'La Paz', pt: 'La Paz', zh: '拉巴斯', hi: 'ला पाज़', ar: 'لاباز', ru: 'Ла-Пас', ja: 'ラパス', bn: 'লা পাজ' },
  'asuncion': { en: 'Asuncion', es: 'Asunción', fr: 'Asuncion', pt: 'Assunção', zh: '亚松森', hi: 'असुन्सियन', ar: 'أسونسيون', ru: 'Асунсьон', ja: 'アスンシオン', bn: 'আসুনসিওন' },
  'guatemala-city': { en: 'Guatemala City', es: 'Ciudad de Guatemala', fr: 'Guatemala', pt: 'Cidade da Guatemala', zh: '危地马拉城', hi: 'ग्वाटेमाला सिटी', ar: 'مدينة غواتيمالا', ru: 'Гватемала', ja: 'グアテマラシティ', bn: 'গুয়াতেমালা সিটি' },
  'san-salvador': { en: 'San Salvador', es: 'San Salvador', fr: 'San Salvador', pt: 'San Salvador', zh: '圣萨尔瓦多', hi: 'सैन साल्वाडोर', ar: 'سان سلفادور', ru: 'Сан-Сальвадор', ja: 'サンサルバドル', bn: 'সান সালভাদোর' },
  'tegucigalpa': { en: 'Tegucigalpa', es: 'Tegucigalpa', fr: 'Tegucigalpa', pt: 'Tegucigalpa', zh: '特古西加尔巴', hi: 'तेगुसिगाल्पा', ar: 'تيغوسيغالبا', ru: 'Тегусигальпа', ja: 'テグシガルパ', bn: 'তেগুসিগালপা' },
  'kingston': { en: 'Kingston', es: 'Kingston', fr: 'Kingston', pt: 'Kingston', zh: '金斯敦', hi: 'किंग्स्टन', ar: 'كينغستون', ru: 'Кингстон', ja: 'キングストン', bn: 'কিংস্টন' },
  'managua': { en: 'Managua', es: 'Managua', fr: 'Managua', pt: 'Manágua', zh: '马那瓜', hi: 'मानागुआ', ar: 'ماناغوا', ru: 'Манагуа', ja: 'マナグア', bn: 'মানাগুয়া' },
  'ciudad-de-belice': { en: 'Belize City', es: 'Ciudad de Belice', fr: 'Belize City', pt: 'Cidade de Belize', zh: '伯利兹城', hi: 'बेलीज़ सिटी', ar: 'مدينة بليز', ru: 'Белиз', ja: 'ベリーズシティ', bn: 'বেলিজ সিটি' },
  'georgetown': { en: 'Georgetown', es: 'Georgetown', fr: 'Georgetown', pt: 'Georgetown', zh: '乔治敦', hi: 'जॉर्जटाउन', ar: 'جورج تاون', ru: 'Джорджтаун', ja: 'ジョージタウン', bn: 'জর্জটাউন' },
  'paramaribo': { en: 'Paramaribo', es: 'Paramaribo', fr: 'Paramaribo', pt: 'Paramaribo', zh: '帕拉马里博', hi: 'पारामारिबो', ar: 'باراماريبو', ru: 'Парамарибо', ja: 'パラマリボ', bn: 'প্যারামারিবো' },
  'cayena': { en: 'Cayenne', es: 'Cayena', fr: 'Cayenne', pt: 'Caiena', zh: '卡宴', hi: 'केयेन', ar: 'كايين', ru: 'Кайенна', ja: 'カイエンヌ', bn: 'কায়েন' },
  'manaus': { en: 'Manaus', es: 'Manaos', fr: 'Manaus', pt: 'Manaus', zh: '马瑙斯', hi: 'मनौस', ar: 'ماناوس', ru: 'Манаус', ja: 'マナウス', bn: 'মানাউস' },
  'fernando-de-noronha': { en: 'Fernando de Noronha', es: 'Fernando de Noronha', fr: 'Fernando de Noronha', pt: 'Fernando de Noronha', zh: '费尔南多-迪诺罗尼亚', hi: 'फर्नांडो डी नोरोन्हा', ar: 'فرناندو دي نورونيا', ru: 'Фернанду-ди-Норонья', ja: 'フェルナンド・デ・ノローニャ', bn: 'ফার্নান্দো ডি নোরোনহা' },
  'isla-de-pascua': { en: 'Easter Island', es: 'Isla de Pascua', fr: 'Île de Pâques', pt: 'Ilha de Páscoa', zh: '复活节岛', hi: 'ईस्टर द्वीप', ar: 'جزيرة الفصح', ru: 'Остров Пасхи', ja: 'イースター島', bn: 'ইস্টার দ্বীপ' },
  'islas-galapagos': { en: 'Galapagos Islands', es: 'Islas Galápagos', fr: 'Îles Galápagos', pt: 'Ilhas Galápagos', zh: '加拉帕戈斯群岛', hi: 'गैलापागोस द्वीपसमूह', ar: 'جزر غالاباغوس', ru: 'Галапагосские острова', ja: 'ガラパゴス諸島', bn: 'গালাপাগোস দ্বীপপুঞ্জ' },
  'puerto-principe': { en: 'Port-au-Prince', es: 'Puerto Príncipe', fr: 'Port-au-Prince', pt: 'Porto Príncipe', zh: '太子港', hi: 'पोर्ट-ऑ-प्रिंस', ar: 'بورت أو برنس', ru: 'Порт-о-Пренс', ja: 'ポルトープランス', bn: 'পোর্ট-অ-প্রিন্স' },
  'nasau': { en: 'Nassau', es: 'Nasáu', fr: 'Nassau', pt: 'Nassau', zh: '拿骚', hi: 'नासाउ', ar: 'नाساو', ru: 'Нассау', ja: 'ナッソー', bn: 'নাসাউ' },
  'puerto-espana': { en: 'Port of Spain', es: 'Puerto España', fr: "Port-d'Espagne", pt: 'Porto de Espanha', zh: '西班牙港', hi: 'पोर्ट ऑफ स्पेन', ar: 'بورت أوف سبين', ru: 'Порт-оф-Спейн', ja: 'ポートオブスペイン', bn: 'পোর্ট অব স্পেন' },
  'bridgetown': { en: 'Bridgetown', es: 'Bridgetown', fr: 'Bridgetown', pt: 'Bridgetown', zh: '布里奇敦', hi: 'ब्रिजटाउन', ar: 'بريدجتاون', ru: 'Бриджтаун', ja: 'ブリッジタウン', bn: 'ব্রিজটাউন' },
  'willemstad': { en: 'Willemstad', es: 'Willemstad', fr: 'Willemstad', pt: 'Willemstad', zh: '威廉斯塔德', hi: 'विलेमस्टेड', ar: 'ويلمستاد', ru: 'Виллемстад', ja: 'ウィレムスタット', bn: 'ভিলেমসটাড' },
  'oranjestad': { en: 'Oranjestad', es: 'Oranjestad', fr: 'Oranjestad', pt: 'Oranjestad', zh: '奥拉涅斯塔德', hi: 'ओरांजस्टैड', ar: 'أورانجيستاد', ru: 'Ораньестад', ja: 'オラニエスタッド', bn: 'ওরাঞ্জেস্টাড' },
  'castries': { en: 'Castries', es: 'Castries', fr: 'Castries', pt: 'Castries', zh: '卡斯特里', hi: 'कास्ट्रीज', ar: 'كاستريس', ru: 'Кастри', ja: 'カストリーズ', bn: 'ক্যাস্ট্রিস' },
  'saint-john': { en: "Saint John's", es: 'Saint John', fr: "Saint John's", pt: "Saint John's", zh: '圣约翰', hi: 'सेंट जॉन्स', ar: 'سانت جونز', ru: 'Сент-Джонс', ja: 'セントジョンズ', bn: 'সেন্ট জনস' },
  'saint-george': { en: "St. George's", es: 'Saint George', fr: 'Saint-Georges', pt: 'São Jorge', zh: '圣乔治', hi: 'सेंट जॉर्ज', ar: 'سانت جورجز', ru: 'Сент-Джорджес', ja: 'セントジョージズ', bn: 'সেন্ট জর্জ' },
  'kingstown': { en: 'Kingstown', es: 'Kingstown', fr: 'Kingstown', pt: 'Kingstown', zh: '金斯敦', hi: 'किंग्सटाउन', ar: 'كينغستاون', ru: 'Кингстаун', ja: 'キングスタウン', bn: 'কিংসটাউন' },
  'roseau': { en: 'Roseau', es: 'Roseau', fr: 'Roseau', pt: 'Roseau', zh: '罗索', hi: 'रोसेउ', ar: 'روسو', ru: 'Розо', ja: 'ロゾー', bn: 'রোসো' },
  'basseterre': { en: 'Basseterre', es: 'Basseterre', fr: 'Basseterre', pt: 'Basseterre', zh: '巴斯特尔', hi: 'बासेटेरे', ar: 'باستير', ru: 'Бастер', ja: 'バセテール', bn: 'বাসেটেরে' },
  'george-town-caiman': { en: 'George Town', es: 'George Town', fr: 'George Town', pt: 'George Town', zh: '乔治敦', hi: 'जॉर्ज टाउन', ar: 'جورج تاون', ru: 'Джорджтаун', ja: 'ジョージタウン', bn: 'জর্জ টাউন' },
  'hamilton-bermudas': { en: 'Hamilton', es: 'Hamilton', fr: 'Hamilton', pt: 'Hamilton', zh: '汉密尔顿', hi: 'हैमिल्टन', ar: 'هاميلتون', ru: 'Гамильтон', ja: 'ハミルトン', bn: 'হ্যামিল্টন' },
  'calgary': { en: 'Calgary', es: 'Calgary', fr: 'Calgary', pt: 'Calgary', zh: '卡尔加里', hi: 'कैलगरी', ar: 'كالغاري', ru: 'Калгари', ja: 'カルガリー', bn: 'ক্যালগারি' },
  'winnipeg': { en: 'Winnipeg', es: 'Winnipeg', fr: 'Winnipeg', pt: 'Winnipeg', zh: '温尼伯', hi: 'विन्निपेग', ar: 'وينيبيغ', ru: 'Виннипег', ja: 'ウィニペグ', bn: 'উইনিপেগ' },
  'halifax': { en: 'Halifax', es: 'Halifax', fr: 'Halifax', pt: 'Halifax', zh: '哈利法克斯', hi: 'हैलिफ़ैक्स', ar: 'هاليفاكس', ru: 'Галифакс', ja: 'ハリファックス', bn: 'হ্যালিফ্যাক্স' },
  'st-johns': { en: "St. John's", es: "St. John's", fr: 'Saint-Jean de Terre-Neuve', pt: 'São João da Terra Nova', zh: '圣约翰斯', hi: 'सेंट जॉन्स', ar: 'سانت جونز', ru: 'Сент-Джонс', ja: 'セントジョンズ', bn: 'সেন্ট জনস' },
  'tijuana': { en: 'Tijuana', es: 'Tijuana', fr: 'Tijuana', pt: 'Tijuana', zh: '蒂华纳', hi: 'तिजुआना', ar: 'تيخوانا', ru: 'Тихуана', ja: 'ティフアナ', bn: 'তিজুয়ানা' },
  'cancun': { en: 'Cancun', es: 'Cancún', fr: 'Cancún', pt: 'Cancún', zh: '坎昆', hi: 'कैनकन', ar: 'كانكون', ru: 'Канкун', ja: 'カンクン', bn: 'ক্যানকুন' },
  'hermosillo': { en: 'Hermosillo', es: 'Hermosillo', fr: 'Hermosillo', pt: 'Hermosillo', zh: '埃莫西约', hi: 'हर्मोसिलो', ar: 'هيرموسيلو', ru: 'Эрмосильо', ja: 'エルモシージョ', bn: 'হার্মোসিলো' },
  'adelaide': { en: 'Adelaide', es: 'Adelaida', fr: 'Adélaïde', pt: 'Adelaide', zh: '阿德莱德', hi: 'एडिलेड', ar: 'أديلايد', ru: 'Аделаида', ja: 'アデレード', bn: 'অ্যাডিলেড' },
  'brisbane': { en: 'Brisbane', es: 'Brisbane', fr: 'Brisbane', pt: 'Brisbane', zh: '布里斯班', hi: 'ब्रिस्बेन', ar: 'بريسبان', ru: 'Брисбен', ja: 'ブリスベン', bn: 'ব্রিসবেন' },
  'suva': { en: 'Suva', es: 'Suva', fr: 'Suva', pt: 'Suva', zh: '苏瓦', hi: 'सुवा', ar: 'سوفا', ru: 'Сува', ja: 'スバ', bn: 'সুভা' },
  'papeete': { en: 'Papeete', es: 'Papeete', fr: 'Papeete', pt: 'Papeete', zh: '帕皮提', hi: 'पापीते', ar: 'بابيتي', ru: 'Папеэте', ja: 'パペーテ', bn: 'পাপেতে' }
};

export function getTranslatedCity(city: TranslatableCity, langCode: string): string {
  if (!city) return '';
  const normLang = langCode.split('-')[0] as LanguageCode;
  const translations = CITY_NAME_TRANSLATIONS[city.id];
  if (translations && translations[normLang]) {
    return translations[normLang];
  }
  if (normLang === 'en' && translations && translations.en) {
    return translations.en;
  }
  return city.name;
}

export function getCitySeoSlug(city: TranslatableCity, langCode: string): string {
  if (!city) return '';
  const normLang = langCode.split('-')[0];
  if (normLang === 'es') {
    return city.seoSlug || `hora-en-${city.id}`;
  }
  return `time-in-${city.id}`;
}

export function normalizeText(text: string): string {
  return (text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
