import type { LanguageCode } from '../lib/i18n';
import type { TabType } from '../App';

export interface UiShellTranslation {
  app: {
    homeTitle: string;
    blogListTitle: string;
    blogPostFallbackTitle: string;
    exactTimeInCityTitle: (cityName: string, countryName: string) => string;
    tabTitles: Record<Exclude<TabType, 'home' | 'blog'>, string>;
    alarmAlertAria: string;
    alarmDefaultLabel: string;
    dismissAlarm: string;
    pinCityModalTitle: string;
    addWorldClockCityModalTitle: string;
    loadingAria: string;
  };
  header: {
    brandHomeAria: string;
    mainNavAria: string;
    sectionTimeZonesDev: string;
    sectionDatesAstro: string;
    tzMap: string;
    tzConverter: string;
    tzConverterShort: string;
    cityDiff: string;
    dstChange: string;
    dateCalc: string;
    calendarHolidays: string;
    ageCalc: string;
    sunMoon: string;
    termsConditions: string;
    directContact: string;
    searchCity: string;
    switchTo12hAria: string;
    switchTo24hAria: string;
    active24hTitle: string;
    active12hTitle: string;
    enableLightModeAria: string;
    enableDarkModeAria: string;
    lightModeTitle: string;
    darkModeTitle: string;
    changeLanguageAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  footer: {
    homeAria: string;
    contactPrefix: string;
    tzMap: string;
    tzConverter: string;
    cityDiff: string;
    dstChange: string;
    unixConverter: string;
    dateCalc: string;
    calendarHolidays: string;
    ageCalc: string;
    sunMoon: string;
    termsConditions: string;
    directContact: string;
    disclaimer: string;
    allRightsReserved: string;
    precisionWorldTime: string;
  };
  hero: {
    primaryClockAria: string;
    compare: string;
    deskModeTitle: string;
    openDeskModeAria: string;
    weekLabel: (weekNum: number) => string;
    savedCitiesAria: string;
    removeCityAria: (cityName: string) => string;
    pinCity: string;
    ambientDeskClockAria: string;
    exitDeskModeAria: string;
  };
  searchModal: {
    clearSearchAria: string;
    closeSearchAria: string;
    navigate: string;
    select: string;
    citiesCount: (count: number) => string;
  };
  worldClock: {
    comparingAgainst: (cityName: string) => string;
    addCity: string;
    focusCityAria: (cityName: string) => string;
    setPrimaryClockTitle: string;
    removeCityAria: (cityName: string) => string;
  };
  globe: {
    ariaLabel: string;
    solarTerminator: string;
    stop24h: string;
    simulate24h: string;
  };
  meridian: {
    sectionAria: string;
    title: string;
    filterByRegionAria: string;
    regions: {
      all: string;
      americas: string;
      europe: string;
      asia: string;
      mea: string;
    };
  };
  cityInfo: {
    dstActive: string;
    dstStandard: string;
    noDst: string;
    telemetryForAria: (cityName: string) => string;
    offsetDst: string;
    planMeeting: string;
  };
  errorBoundary: {
    heading: string;
    description: string;
    reloadBtn: string;
  };
  about: {
    cardExecLabel: string;
    cardExecValue: string;
    cardExecDesc: string;
    cardAccessLabel: string;
    cardAccessValue: string;
    cardAccessDesc: string;
    cardPrecisionLabel: string;
    cardPrecisionValue: string;
    cardPrecisionDesc: string;
    sourcesTitle: string;
    sourcesP1: string;
    sourcesP2: (email: string) => string;
    editorialTitle: string;
    editorialP1: string;
    editorialP2: string;
    contactSectionTitle: string;
    officialEmailLabel: string;
    technicalLeadLabel: string;
    responseTimeLabel: string;
    ctaPrivacy: string;
    ctaTerms: string;
    ctaContact: string;
  };
  privacy: {
    lastUpdatedPrefix: string;
    introParagraph: (brandName: string, domain: string, location: string) => string;
    web3formsRelayParagraph: string;
    pwaCacheParagraph: string;
    adsSectionTitle: string;
    adsSectionP1: string;
    adsSectionP2: string;
    optOutGoogleAdsSettings: string;
    optOutGoogleMyAdCenter: string;
    optOutDaa: string;
    optOutNai: string;
    optOutEdaa: string;
    adsPolicyPrefix: string;
    adsPolicySuffix: string;
    childrenTitle: string;
    childrenBody: string;
    rightsTitle: string;
    rightsBody: (email: string) => string;
    section7Prefix: string;
    ctaTerms: string;
    ctaAbout: string;
    ctaContact: string;
  };
  contact: {
    heroTitle: string;
    heroSubtitle: string;
    section1Title: string;
    officialEmailLabel: string;
    copied: string;
    copyEmail: string;
    editorialLeadLabel: string;
    responseHoursLabel: string;
    section2Title: string;
    section2Intro: (email: string) => string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topicSelectPlaceholder: string;
    topicDst: string;
    topicTech: string;
    topicBlog: string;
    topicPrivacy: string;
    topicOther: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sending: string;
    sendBtn: string;
    deliveredTo: (email: string) => string;
    privacyConsent: string;
    defaultMailTopic: string;
    mailFieldName: string;
    mailFieldEmail: string;
    mailFieldTopic: string;
    web3formsFromName: string;
    mailtoStatus: (email: string) => string;
    successStatus: (email: string) => string;
    errorStatus: (email: string) => string;
    section3Title: string;
    section3Intro: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    ctaPrivacy: string;
    ctaTerms: string;
    ctaAbout: string;
  };
  blog: {
    heroTitle: string;
    filterCategoryAria: string;
    breadcrumbAria: string;
    blogTitleSuffix: string;
  };
}

export const UI_SHELL_TRANSLATIONS: Record<LanguageCode, UiShellTranslation> = {
  es: {
    app: {
      homeTitle: 'Time 941 — Hora exacta, hermosa y simple',
      blogListTitle: 'Blog Time 941 — Inteligencia Horaria, Tiempo & Cultura Tech',
      blogPostFallbackTitle: 'Blog — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `Hora exacta en ${cityName}, ${countryName} — Time 941`,
      tabTitles: {
        'world-clock': 'Reloj Mundial — Time 941',
        'compare': 'Comparador Horario — Time 941',
        'tz-map': 'Mapa de Husos Horarios — Time 941',
        'tz-converter': 'Conversor de Husos Horarios (EST, PST, CET, UTC) — Time 941',
        'city-diff': 'Diferencia Horaria entre Ciudades — Time 941',
        'dst': 'Detector de Cambio de Hora (DST) — Time 941',
        'unix': 'Conversor Unix Timestamp / Epoch — Time 941',
        'date-calc': 'Calculadora de Fechas y Días Hábiles — Time 941',
        'calendar': 'Calendario y Feriados Oficiales — Time 941',
        'age': 'Calculadora de Edad Exacta — Time 941',
        'sun-moon': 'Amanecer, Hora Dorada y Fases Lunares — Time 941',
        'stopwatch': 'Cronómetro — Time 941',
        'timer': 'Temporizador — Time 941',
        'alarm': 'Alarma — Time 941',
        'about': 'Acerca de Time 941',
        'privacy': 'Política de Privacidad — Time 941',
        'terms': 'Términos y Condiciones — Time 941',
        'contact': 'Contacto Directo — Time 941'
      },
      alarmAlertAria: 'Alerta de alarma activa',
      alarmDefaultLabel: 'Alarma',
      dismissAlarm: 'Detener',
      pinCityModalTitle: 'Fijar ciudad en el inicio',
      addWorldClockCityModalTitle: 'Añadir ciudad al Reloj Mundial',
      loadingAria: 'Cargando vista'
    },
    header: {
      brandHomeAria: 'Time 941 — Ir al inicio',
      mainNavAria: 'Navegación principal',
      sectionTimeZonesDev: 'Zonas y Dev',
      sectionDatesAstro: 'Fechas y Astronomía',
      tzMap: 'Mapa de Husos',
      tzConverter: 'Conversor (EST/CET)',
      tzConverterShort: 'Conversor (EST/CET)',
      cityDiff: 'Diferencia Ciudades',
      dstChange: 'Cambio de Hora (DST)',
      dateCalc: 'Calculadora de Fechas',
      calendarHolidays: 'Calendario y Feriados',
      ageCalc: 'Calculadora de Edad',
      sunMoon: 'Sol y Fases Lunares',
      termsConditions: 'Términos y Condiciones',
      directContact: 'Contacto Directo',
      searchCity: 'Buscar ciudad',
      switchTo12hAria: 'Cambiar a formato 12 horas',
      switchTo24hAria: 'Cambiar a formato 24 horas',
      active24hTitle: 'Formato 24H activo',
      active12hTitle: 'Formato 12H activo',
      enableLightModeAria: 'Activar modo claro',
      enableDarkModeAria: 'Activar modo oscuro',
      lightModeTitle: 'Modo claro',
      darkModeTitle: 'Modo oscuro',
      changeLanguageAria: 'Cambiar idioma',
      openMenuAria: 'Abrir menú',
      closeMenuAria: 'Cerrar menú'
    },
    footer: {
      homeAria: 'Time 941 — Inicio',
      contactPrefix: 'Contacto: ',
      tzMap: 'Mapa de Husos Horarios',
      tzConverter: 'Conversor de Husos',
      cityDiff: 'Diferencia entre Ciudades',
      dstChange: 'Cambio de Hora (DST)',
      unixConverter: 'Conversor Unix / Epoch',
      dateCalc: 'Calculadora de Fechas',
      calendarHolidays: 'Calendario y Feriados',
      ageCalc: 'Calculadora de Edad',
      sunMoon: 'Sol y Fases Lunares',
      termsConditions: 'Términos y Condiciones',
      directContact: 'Contacto Directo',
      disclaimer:
        'Descargo de Responsabilidad: Time 941 es una iniciativa tecnológica independiente con fines informativos y educativos. No forma parte ni tiene vinculación oficial con IANA, BIPM, NIST, Apple Inc. ni con ningún organismo gubernamental.',
      allRightsReserved: 'Todos los derechos reservados',
      precisionWorldTime: 'Tiempo Mundial de Precisión'
    },
    hero: {
      primaryClockAria: 'Reloj principal',
      compare: 'Comparar',
      deskModeTitle: 'Modo Reloj de Escritorio (F)',
      openDeskModeAria: 'Abrir modo reloj de escritorio',
      weekLabel: (n) => `Semana ${n}`,
      savedCitiesAria: 'Ciudades guardadas',
      removeCityAria: (city) => `Quitar ${city}`,
      pinCity: 'Fijar ciudad',
      ambientDeskClockAria: 'Reloj de escritorio ambiental',
      exitDeskModeAria: 'Salir del modo reloj de escritorio'
    },
    searchModal: {
      clearSearchAria: 'Limpiar búsqueda',
      closeSearchAria: 'Cerrar buscador',
      navigate: 'navegar',
      select: 'seleccionar',
      citiesCount: (n) => `${n} ${n === 1 ? 'ciudad' : 'ciudades'}`
    },
    worldClock: {
      comparingAgainst: (city) => `Comparando con ${city}`,
      addCity: 'Añadir ciudad',
      focusCityAria: (city) => `Enfocar ${city}`,
      setPrimaryClockTitle: 'Fijar como reloj principal',
      removeCityAria: (city) => `Quitar ${city}`
    },
    globe: {
      ariaLabel: 'Globo Terráqueo Solar Interactivo',
      solarTerminator: 'Terminador solar en tiempo real',
      stop24h: 'Detener 24h',
      simulate24h: 'Simular 24h'
    },
    meridian: {
      sectionAria: 'Índice de Meridianos Mundiales',
      title: 'Meridianos del Mundo',
      filterByRegionAria: 'Filtrar por región',
      regions: {
        all: 'Destacadas',
        americas: 'América',
        europe: 'Europa',
        asia: 'Asia-Pacífico',
        mea: 'Oriente y África'
      }
    },
    cityInfo: {
      dstActive: 'DST activo',
      dstStandard: 'Estándar',
      noDst: 'Sin DST',
      telemetryForAria: (city) => `Telemetría de ${city}`,
      offsetDst: 'Desfase / DST',
      planMeeting: 'Planificar reunión'
    },
    errorBoundary: {
      heading: 'Algo salió mal al renderizar esta vista.',
      description: 'Recarga la página para restablecer el reloj.',
      reloadBtn: 'Recargar Time 941'
    },
    about: {
      cardExecLabel: 'Ejecución',
      cardExecValue: '100% Local',
      cardExecDesc: 'Cálculos horarios y preferencias en tu propio navegador, sin cuentas ni registros.',
      cardAccessLabel: 'Acceso',
      cardAccessValue: 'Gratuito Siempre',
      cardAccessDesc: 'Todas las herramientas y guías abiertas al público sin suscripciones.',
      cardPrecisionLabel: 'Precisión',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: 'Sincronización atómica de referencia y ecuaciones astronómicas verificadas.',
      sourcesTitle: 'Fuentes Oficiales Primarias y Política de Corrección Abierta',
      sourcesP1:
        'Para garantizar rigor técnico en nuestras conversiones de husos horarios, reglas de horario de verano (DST) y efemérides solares, contrastamos nuestros datos con referencias internacionales reconocidas: la base de datos IANA Time Zone Database (iana.org/time-zones), servidores de referencia NTP/UTC y algoritmos astronómicos estándar.',
      sourcesP2: (email) =>
        `Mantenemos una política de corrección abierta: si detectas un cambio horario reciente o cualquier discrepancia en una ciudad o herramienta, puedes reportarlo a través de nuestra página de Contacto Directo o escribiendo a ${email}.`,
      editorialTitle: 'Política Editorial y Sostenibilidad (Google AdSense)',
      editorialP1:
        'Nuestro equipo editorial y técnico revisa cada guía bajo tres principios: contraste con fuentes oficiales vigentes, validación matemática de cada herramienta y redacción clara para cualquier usuario.',
      editorialP2:
        'Time 941 se sostiene mediante publicidad digital gestionada a través de Google AdSense, manteniendo una separación estricta entre los espacios publicitarios y la precisión técnica o independencia editorial de nuestras herramientas.',
      contactSectionTitle: 'Contáctanos Directamente',
      officialEmailLabel: 'Correo Oficial',
      technicalLeadLabel: 'Dirección Técnica',
      responseTimeLabel: 'Tiempo de Respuesta',
      ctaPrivacy: 'Política de Privacidad',
      ctaTerms: 'Términos y Condiciones',
      ctaContact: 'Contacto Directo'
    },
    privacy: {
      lastUpdatedPrefix: 'Última actualización:',
      introParagraph: (brand, domain, loc) =>
        `En ${brand} (${domain}), operado desde ${loc}, valoramos tu privacidad y cumplimos con las normativas aplicables de protección de datos personales (incluida la Ley No. 172-13 de la República Dominicana y los estándares internacionales de transparencia digital).`,
      web3formsRelayParagraph:
        'Al utilizar el formulario de Contacto Directo, los datos ingresados (nombre, correo electrónico, motivo, asunto y mensaje) se transmiten de forma cifrada mediante Web3Forms exclusivamente para entregar tu consulta a nuestro correo asociado y poder responderte.',
      pwaCacheParagraph:
        'Adicionalmente, como Progressive Web App (PWA), el navegador puede almacenar en caché archivos estáticos de interfaz (HTML, CSS, scripts e íconos) mediante Service Worker para ofrecer carga instantánea y disponibilidad sin conexión, sin transmitir tus configuraciones personales.',
      adsSectionTitle: '4. Publicidad de Terceros, Google AdSense y Cookies',
      adsSectionP1:
        'Para mantener Time 941 100% gratuito y libre de suscripciones, podemos mostrar anuncios gestionados por Google AdSense y analizar el tráfico agregado mediante Google Analytics 4 (con Google Consent Mode v2 cuando corresponda). Google y sus socios publicitarios pueden utilizar cookies o identificadores para mostrar anuncios relevantes basados en tus visitas previas a este u otros sitios web.',
      adsSectionP2: 'Puedes gestionar o desactivar la publicidad personalizada en cualquier momento desde:',
      optOutGoogleAdsSettings: 'Configuración de anuncios de Google (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'Mi Centro de Anuncios de Google (myadcenter.google.com)',
      optOutDaa: 'Digital Advertising Alliance (aboutads.info/choices)',
      optOutNai: 'Network Advertising Initiative (thenai.org)',
      optOutEdaa: 'Your Online Choices — EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: 'También puedes consultar cómo utiliza Google la información de sitios que emplean sus servicios en ',
      adsPolicySuffix:
        '. En regiones donde la ley lo requiera (como el EEE o Reino Unido), Google AdSense presenta automáticamente los avisos de consentimiento correspondientes.',
      childrenTitle: '5. Privacidad de Menores de Edad',
      childrenBody:
        'Time 941 es una herramienta informativa de uso general y no recopila de forma intencionada datos personales de menores de edad. Si un padre, madre o tutor considera que un menor ha enviado información personal a través del formulario de contacto, puede solicitar su eliminación inmediata escribiendo a nuestro correo oficial.',
      rightsTitle: '6. Derechos del Usuario y Contacto',
      rightsBody: (email) =>
        `Puedes ejercer tus derechos de acceso, rectificación o eliminación respecto a cualquier consulta enviada por correo escribiendo a ${email} o mediante nuestra página de Contacto Directo.`,
      section7Prefix: '7.',
      ctaTerms: 'Términos y Condiciones',
      ctaAbout: 'Sobre Nosotros',
      ctaContact: 'Contacto Directo'
    },
    contact: {
      heroTitle: 'Contacto Directo y Política de Correcciones',
      heroSubtitle:
        'Canales oficiales para consultas técnicas, reportes de husos horarios, derechos de privacidad y contacto editorial.',
      section1Title: '1. Datos de Atención y Responsable Editorial',
      officialEmailLabel: 'Correo Oficial',
      copied: 'Copiado',
      copyEmail: 'Copiar correo',
      editorialLeadLabel: 'Responsable Editorial y Técnico',
      responseHoursLabel: 'Horario de Respuesta',
      section2Title: '2. Enviar Consulta o Reporte por Correo',
      section2Intro: (email) =>
        `Completa este formulario para enviar tu mensaje directamente a nuestro correo asociado (${email}).`,
      nameLabel: 'Nombre completo *',
      namePlaceholder: 'Ej. María Pérez',
      emailLabel: 'Tu correo electrónico *',
      emailPlaceholder: 'nombre@correo.com',
      topicLabel: 'Motivo del mensaje *',
      topicSelectPlaceholder: 'Selecciona una opción',
      topicDst: 'Reporte de error horario o DST',
      topicTech: 'Sugerencia técnica o mejora',
      topicBlog: 'Consulta sobre artículo del blog',
      topicPrivacy: 'Privacidad, datos o publicidad',
      topicOther: 'Otro asunto',
      subjectLabel: 'Asunto *',
      subjectPlaceholder: 'Ej. Revisión horario de verano en...',
      messageLabel: 'Detalle de la consulta *',
      messagePlaceholder: 'Describe tu consulta o indica la ciudad, herramienta y detalle que debemos revisar...',
      sending: 'Enviando...',
      sendBtn: 'Enviar Mensaje',
      deliveredTo: (email) => `Se enviará a ${email}`,
      privacyConsent:
        'Al enviar este formulario aceptas el tratamiento de tu consulta conforme a nuestra Política de Privacidad y el envío cifrado a través de Web3Forms.',
      defaultMailTopic: 'Consulta',
      mailFieldName: 'Nombre',
      mailFieldEmail: 'Correo',
      mailFieldTopic: 'Motivo',
      web3formsFromName: 'Time 941 Contacto Directo',
      mailtoStatus: (email) =>
        `Se abrió tu cliente de correo para enviar el mensaje directamente a ${email}. (Cuando configures el access_key de Web3Forms en src/config/siteLegal.ts, se enviará de forma automática sin salir de la página).`,
      successStatus: (email) =>
        `¡Mensaje enviado correctamente! Nuestro equipo lo recibió en ${email} y te responderá pronto.`,
      errorStatus: (email) =>
        `No pudimos enviar el formulario en este momento. Por favor escribe directamente a ${email}.`,
      section3Title: '3. Protocolo de Verificación y Correcciones',
      section3Intro:
        'Cuando recibimos un reporte sobre un cambio de horario (DST), un feriado nacional o una discrepancia astronómica, seguimos un proceso de tres pasos:',
      step1Title: '1. Contraste con fuente oficial primaria:',
      step1Desc:
        'Validamos el cambio frente a la base de datos IANA (tzdb), referencias NTP/UTC y decretos oficiales aplicables.',
      step2Title: '2. Auditoría técnica en calculadoras y guías:',
      step2Desc:
        'Comprobamos el comportamiento en el Reloj Mundial, el Mapa de Husos Horarios, el Planificador de Reuniones y las guías editoriales.',
      step3Title: '3. Corrección y actualización:',
      step3Desc: 'Publicamos el ajuste y actualizamos la fecha de revisión correspondiente.',
      ctaPrivacy: 'Política de Privacidad',
      ctaTerms: 'Términos y Condiciones',
      ctaAbout: 'Sobre Nosotros'
    },
    blog: {
      heroTitle: 'Inteligencia Horaria y Cultura',
      filterCategoryAria: 'Filtrar artículos por categoría',
      breadcrumbAria: 'Ruta de navegación',
      blogTitleSuffix: 'Blog Time 941'
    }
  },

  en: {
    app: {
      homeTitle: 'Time 941 — Time, beautifully simple',
      blogListTitle: 'Time 941 Blog — Time Intelligence & Tech Culture',
      blogPostFallbackTitle: 'Blog — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `Exact time in ${cityName}, ${countryName} — Time 941`,
      tabTitles: {
        'world-clock': 'World Clock — Time 941',
        'compare': 'Meeting Planner — Time 941',
        'tz-map': 'World Time Zone Map — Time 941',
        'tz-converter': 'Time Zone Converter (EST, PST, CET, UTC) — Time 941',
        'city-diff': 'City-to-City Time Difference — Time 941',
        'dst': 'Daylight Saving Time (DST) Countdown — Time 941',
        'unix': 'Unix Timestamp & Epoch Converter — Time 941',
        'date-calc': 'Date & Business Days Calculator — Time 941',
        'calendar': 'Calendar & Public Holidays — Time 941',
        'age': 'Exact Age Calculator — Time 941',
        'sun-moon': 'Sunrise, Golden Hour & Moon Phases — Time 941',
        'stopwatch': 'Stopwatch — Time 941',
        'timer': 'Timer — Time 941',
        'alarm': 'Alarm — Time 941',
        'about': 'About Time 941',
        'privacy': 'Privacy Policy — Time 941',
        'terms': 'Terms & Conditions — Time 941',
        'contact': 'Direct Contact — Time 941'
      },
      alarmAlertAria: 'Active alarm alert',
      alarmDefaultLabel: 'Alarm',
      dismissAlarm: 'Dismiss',
      pinCityModalTitle: 'Pin a city to Home',
      addWorldClockCityModalTitle: 'Add city to World Clock',
      loadingAria: 'Loading view'
    },
    header: {
      brandHomeAria: 'Time 941 — Go to home',
      mainNavAria: 'Main navigation',
      sectionTimeZonesDev: 'Time Zones & Dev',
      sectionDatesAstro: 'Dates & Astronomy',
      tzMap: 'Time Zone Map',
      tzConverter: 'TZ Converter (EST/CET)',
      tzConverterShort: 'TZ Converter',
      cityDiff: 'City Difference',
      dstChange: 'DST Clock Change',
      dateCalc: 'Date & Business Days',
      calendarHolidays: 'Calendar & Holidays',
      ageCalc: 'Age Calculator',
      sunMoon: 'Sun & Moon Phases',
      termsConditions: 'Terms & Conditions',
      directContact: 'Direct Contact',
      searchCity: 'Search city',
      switchTo12hAria: 'Switch to 12-hour format',
      switchTo24hAria: 'Switch to 24-hour format',
      active24hTitle: '24H format active',
      active12hTitle: '12H format active',
      enableLightModeAria: 'Switch to light mode',
      enableDarkModeAria: 'Switch to dark mode',
      lightModeTitle: 'Light mode',
      darkModeTitle: 'Dark mode',
      changeLanguageAria: 'Select language',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu'
    },
    footer: {
      homeAria: 'Time 941 — Home',
      contactPrefix: 'Contact: ',
      tzMap: 'Time Zone Map',
      tzConverter: 'Time Zone Converter',
      cityDiff: 'City Time Difference',
      dstChange: 'DST Clock Change',
      unixConverter: 'Unix / Epoch Converter',
      dateCalc: 'Date & Business Days',
      calendarHolidays: 'Calendar & Holidays',
      ageCalc: 'Exact Age Calculator',
      sunMoon: 'Sun & Moon Phases',
      termsConditions: 'Terms & Conditions',
      directContact: 'Direct Contact',
      disclaimer:
        'Disclaimer: Time 941 is an independent technological platform for informational and educational timekeeping purposes. It is not affiliated with IANA, BIPM, NIST, Apple Inc., or any government agency.',
      allRightsReserved: 'All rights reserved',
      precisionWorldTime: 'Precision World Time'
    },
    hero: {
      primaryClockAria: 'Primary clock',
      compare: 'Compare',
      deskModeTitle: 'Ambient Desk Clock Mode (F)',
      openDeskModeAria: 'Open Desk Clock Mode',
      weekLabel: (n) => `Week ${n}`,
      savedCitiesAria: 'Saved cities',
      removeCityAria: (city) => `Remove ${city}`,
      pinCity: 'Pin city',
      ambientDeskClockAria: 'Ambient Desk Clock',
      exitDeskModeAria: 'Exit Desk Clock Mode'
    },
    searchModal: {
      clearSearchAria: 'Clear search',
      closeSearchAria: 'Close search',
      navigate: 'navigate',
      select: 'select',
      citiesCount: (n) => `${n} ${n === 1 ? 'city' : 'cities'}`
    },
    worldClock: {
      comparingAgainst: (city) => `Comparing against ${city}`,
      addCity: 'Add city',
      focusCityAria: (city) => `Focus ${city}`,
      setPrimaryClockTitle: 'Set as primary clock',
      removeCityAria: (city) => `Remove ${city}`
    },
    globe: {
      ariaLabel: 'Interactive Solar Earth Globe',
      solarTerminator: 'Real-time Solar Terminator',
      stop24h: 'Stop 24h',
      simulate24h: 'Simulate 24h'
    },
    meridian: {
      sectionAria: 'World Meridians Index',
      title: 'World Meridians',
      filterByRegionAria: 'Filter by region',
      regions: {
        all: 'Featured',
        americas: 'Americas',
        europe: 'Europe',
        asia: 'Asia-Pacific',
        mea: 'MEA'
      }
    },
    cityInfo: {
      dstActive: 'DST active',
      dstStandard: 'Standard',
      noDst: 'No DST',
      telemetryForAria: (city) => `Telemetry for ${city}`,
      offsetDst: 'Offset / DST',
      planMeeting: 'Plan meeting'
    },
    errorBoundary: {
      heading: 'Something went wrong while rendering this view.',
      description: 'Reload the page to reset the clock.',
      reloadBtn: 'Reload Time 941'
    },
    about: {
      cardExecLabel: 'Execution',
      cardExecValue: '100% Client-Side',
      cardExecDesc: 'Time calculations and preferences run locally in your browser with zero accounts.',
      cardAccessLabel: 'Access',
      cardAccessValue: 'Always Free',
      cardAccessDesc: 'Every time tool and editorial guide open to everyone with no paywalls.',
      cardPrecisionLabel: 'Precision',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: 'Reference atomic-clock sync paired with verified astronomical equations.',
      sourcesTitle: 'Primary Official Sources & Open Correction Policy',
      sourcesP1:
        'To ensure technical rigor across time zone conversions, Daylight Saving Time (DST) rules, and solar ephemerides, we cross-reference recognized international standards: the IANA Time Zone Database (iana.org/time-zones), NTP/UTC reference servers, and standard astronomical algorithms.',
      sourcesP2: (email) =>
        `We maintain an open correction policy: if you notice a recent time zone change or any discrepancy in a city or utility, you can report it via our Direct Contact page or by emailing ${email}.`,
      editorialTitle: 'Editorial Policy & Sustainability (Google AdSense)',
      editorialP1:
        'Our editorial and engineering team reviews every guide under three principles: verification against current official sources, mathematical validation of every tool, and clear human-readable explanations.',
      editorialP2:
        'Time 941 is sustained through digital advertising managed via Google AdSense, maintaining strict separation between ad placements and the technical accuracy or editorial independence of our tools.',
      contactSectionTitle: 'Contact Us Directly',
      officialEmailLabel: 'Official Email',
      technicalLeadLabel: 'Technical Lead',
      responseTimeLabel: 'Response Time',
      ctaPrivacy: 'Privacy Policy',
      ctaTerms: 'Terms & Conditions',
      ctaContact: 'Direct Contact'
    },
    privacy: {
      lastUpdatedPrefix: 'Last updated:',
      introParagraph: (brand, domain, loc) =>
        `At ${brand} (${domain}), operated from ${loc}, we respect your privacy and adhere to applicable data protection principles and international digital transparency standards.`,
      web3formsRelayParagraph:
        'When you voluntarily use our Direct Contact form, the fields you submit (name, email, topic, subject, and message) are transmitted via encrypted relay through Web3Forms solely to deliver your inquiry to our inbox and reply to you.',
      pwaCacheParagraph:
        'Additionally, as a Progressive Web App (PWA), your browser may cache static interface assets (HTML, CSS, scripts, and icons) via a Service Worker for instant loading and offline resilience without transmitting personal settings.',
      adsSectionTitle: '4. Third-Party Advertising, Google AdSense & Cookies',
      adsSectionP1:
        'To keep Time 941 100% free without subscriptions, we may display ads served by Google AdSense and measure aggregated traffic via Google Analytics 4 (with Google Consent Mode v2 where applicable). Google and its advertising partners may use cookies or identifiers to serve relevant ads based on prior visits to this or other websites.',
      adsSectionP2: 'You can manage or opt out of personalized advertising at any time via:',
      optOutGoogleAdsSettings: 'Google Ads Settings (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'Google My Ad Center (myadcenter.google.com)',
      optOutDaa: 'Digital Advertising Alliance (aboutads.info/choices)',
      optOutNai: 'Network Advertising Initiative (thenai.org)',
      optOutEdaa: 'Your Online Choices — EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: 'You can also review how Google uses data from sites that use its services at ',
      adsPolicySuffix:
        '. In regions where legally required (such as the EEA or UK), Google AdSense automatically displays the appropriate consent messages.',
      childrenTitle: '5. Children’s Privacy',
      childrenBody:
        'Time 941 is a general-purpose informational utility and does not knowingly collect personal information from minors. If a parent or guardian believes a minor submitted personal data via the contact form, they may request immediate deletion by emailing our official address.',
      rightsTitle: '6. User Rights & Data Controller Contact',
      rightsBody: (email) =>
        `You may exercise your rights of access, rectification, or erasure regarding any email inquiry by writing to ${email} or via our Direct Contact page.`,
      section7Prefix: '7.',
      ctaTerms: 'Terms & Conditions',
      ctaAbout: 'About Us',
      ctaContact: 'Direct Contact'
    },
    contact: {
      heroTitle: 'Direct Contact & Data Correction Policy',
      heroSubtitle:
        'Official channels for technical inquiries, time zone discrepancy reports, privacy requests, and editorial contact.',
      section1Title: '1. Support & Editorial Contact Details',
      officialEmailLabel: 'Official Email',
      copied: 'Copied',
      copyEmail: 'Copy email',
      editorialLeadLabel: 'Editorial & Technical Lead',
      responseHoursLabel: 'Response Hours',
      section2Title: '2. Send an Inquiry or Report by Email',
      section2Intro: (email) =>
        `Complete this form to send your message directly to our associated inbox (${email}).`,
      nameLabel: 'Full name *',
      namePlaceholder: 'e.g. Alex Morgan',
      emailLabel: 'Your email address *',
      emailPlaceholder: 'name@email.com',
      topicLabel: 'Reason for message *',
      topicSelectPlaceholder: 'Select an option',
      topicDst: 'Time zone or DST discrepancy report',
      topicTech: 'Technical suggestion or improvement',
      topicBlog: 'Blog article inquiry',
      topicPrivacy: 'Privacy, data, or advertising',
      topicOther: 'Other matter',
      subjectLabel: 'Subject *',
      subjectPlaceholder: 'e.g. DST rule check for...',
      messageLabel: 'Message details *',
      messagePlaceholder: 'Describe your inquiry or specify the city, tool, and details we should review...',
      sending: 'Sending...',
      sendBtn: 'Send Message',
      deliveredTo: (email) => `Delivered to ${email}`,
      privacyConsent:
        'By submitting this form, you agree to the processing of your inquiry under our Privacy Policy and encrypted relay via Web3Forms.',
      defaultMailTopic: 'Inquiry',
      mailFieldName: 'Name',
      mailFieldEmail: 'Email',
      mailFieldTopic: 'Topic',
      web3formsFromName: 'Time 941 Direct Contact',
      mailtoStatus: (email) =>
        `Your email client was opened to send your message directly to ${email}. (Once you set the Web3Forms access_key in src/config/siteLegal.ts, messages will send automatically from this form).`,
      successStatus: (email) =>
        `Message sent successfully! Our team received it at ${email} and will reply shortly.`,
      errorStatus: (email) =>
        `We could not submit the form right now. Please email us directly at ${email}.`,
      section3Title: '3. Verification & Correction Protocol',
      section3Intro:
        'When we receive a report regarding a Daylight Saving Time (DST) change, national holiday, or astronomical discrepancy, we follow a three-step verification protocol:',
      step1Title: '1. Cross-check with primary official sources:',
      step1Desc:
        'We validate the change against the IANA Time Zone Database (tzdb), NTP/UTC references, and applicable official decrees.',
      step2Title: '2. Technical audit across tools and guides:',
      step2Desc:
        'We verify behavior across the World Clock, Time Zone Map, Meeting Planner, and editorial guides.',
      step3Title: '3. Correction and release:',
      step3Desc: 'We deploy the fix and update the corresponding revision date.',
      ctaPrivacy: 'Privacy Policy',
      ctaTerms: 'Terms & Conditions',
      ctaAbout: 'About Us'
    },
    blog: {
      heroTitle: 'Time Intelligence & Culture',
      filterCategoryAria: 'Filter articles by category',
      breadcrumbAria: 'Breadcrumb',
      blogTitleSuffix: 'Time 941 Blog'
    }
  },

  zh: {
    app: {
      homeTitle: 'Time 941 — 精准、优雅、纯粹的世界时间',
      blogListTitle: 'Time 941 博客 — 时间智能与科技文化',
      blogPostFallbackTitle: '博客 — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `${countryName} ${cityName} 精确时间 — Time 941`,
      tabTitles: {
        'world-clock': '世界时钟 — Time 941',
        'compare': '会议时间规划器 — Time 941',
        'tz-map': '世界时区地图 — Time 941',
        'tz-converter': '时区转换器 (EST, PST, CET, UTC) — Time 941',
        'city-diff': '城市间时差计算器 — Time 941',
        'dst': '夏令时 (DST) 变更检测与倒计时 — Time 941',
        'unix': 'Unix 时间戳与 Epoch 转换器 — Time 941',
        'date-calc': '日期与工作日计算器 — Time 941',
        'calendar': '日历与法定节假日 — Time 941',
        'age': '精确年龄计算器 — Time 941',
        'sun-moon': '日出、黄金时刻与月相天文 — Time 941',
        'stopwatch': '秒表 — Time 941',
        'timer': '倒计时器 — Time 941',
        'alarm': '闹钟 — Time 941',
        'about': '关于 Time 941',
        'privacy': '隐私政策 — Time 941',
        'terms': '服务条款与条件 — Time 941',
        'contact': '直接联系 — Time 941'
      },
      alarmAlertAria: '闹钟响铃提醒',
      alarmDefaultLabel: '闹钟',
      dismissAlarm: '停止',
      pinCityModalTitle: '固定城市到首页',
      addWorldClockCityModalTitle: '添加城市到世界时钟',
      loadingAria: '正在加载视图'
    },
    header: {
      brandHomeAria: 'Time 941 — 返回首页',
      mainNavAria: '主导航',
      sectionTimeZonesDev: '时区与开发工具',
      sectionDatesAstro: '日期与天文',
      tzMap: '时区地图',
      tzConverter: '时区转换器 (EST/CET)',
      tzConverterShort: '时区转换器',
      cityDiff: '城市时差',
      dstChange: '夏令时变更 (DST)',
      dateCalc: '日期与工作日',
      calendarHolidays: '日历与节假日',
      ageCalc: '年龄计算器',
      sunMoon: '太阳与月相',
      termsConditions: '条款与条件',
      directContact: '直接联系',
      searchCity: '搜索城市',
      switchTo12hAria: '切换至 12 小时制',
      switchTo24hAria: '切换至 24 小时制',
      active24hTitle: '当前为 24 小时制',
      active12hTitle: '当前为 12 小时制',
      enableLightModeAria: '切换至浅色模式',
      enableDarkModeAria: '切换至深色模式',
      lightModeTitle: '浅色模式',
      darkModeTitle: '深色模式',
      changeLanguageAria: '选择语言',
      openMenuAria: '打开菜单',
      closeMenuAria: '关闭菜单'
    },
    footer: {
      homeAria: 'Time 941 — 首页',
      contactPrefix: '联系邮箱：',
      tzMap: '世界时区地图',
      tzConverter: '时区转换器',
      cityDiff: '城市间时差',
      dstChange: '夏令时变更 (DST)',
      unixConverter: 'Unix / Epoch 转换器',
      dateCalc: '日期与工作日计算',
      calendarHolidays: '日历与节假日',
      ageCalc: '精确年龄计算器',
      sunMoon: '太阳与月相',
      termsConditions: '条款与条件',
      directContact: '直接联系',
      disclaimer:
        '免责声明：Time 941 是一个独立的技术平台，仅用于信息参考与科普计时用途，与 IANA、BIPM、NIST、Apple Inc. 或任何政府机构无任何官方隶属或关联关系。',
      allRightsReserved: '保留所有权利',
      precisionWorldTime: '高精度世界时间'
    },
    hero: {
      primaryClockAria: '主时钟',
      compare: '对比',
      deskModeTitle: '桌面时钟模式 (F)',
      openDeskModeAria: '打开桌面时钟模式',
      weekLabel: (n) => `第 ${n} 周`,
      savedCitiesAria: '已保存的城市',
      removeCityAria: (city) => `移除 ${city}`,
      pinCity: '固定城市',
      ambientDeskClockAria: '环境桌面时钟',
      exitDeskModeAria: '退出桌面时钟模式'
    },
    searchModal: {
      clearSearchAria: '清除搜索内容',
      closeSearchAria: '关闭搜索框',
      navigate: '导航',
      select: '选择',
      citiesCount: (n) => `${n} 座城市`
    },
    worldClock: {
      comparingAgainst: (city) => `当前对比基准：${city}`,
      addCity: '添加城市',
      focusCityAria: (city) => `切换至 ${city}`,
      setPrimaryClockTitle: '设为主时钟',
      removeCityAria: (city) => `移除 ${city}`
    },
    globe: {
      ariaLabel: '交互式太阳光照 3D 地球仪',
      solarTerminator: '实时太阳晨昏线',
      stop24h: '停止 24 小时模拟',
      simulate24h: '模拟 24 小时'
    },
    meridian: {
      sectionAria: '全球子午线城市索引',
      title: '世界子午线时间',
      filterByRegionAria: '按地区筛选',
      regions: {
        all: '精选',
        americas: '美洲',
        europe: '欧洲',
        asia: '亚太',
        mea: '中东与非洲'
      }
    },
    cityInfo: {
      dstActive: '夏令时生效中',
      dstStandard: '标准时间',
      noDst: '无夏令时',
      telemetryForAria: (city) => `${city} 遥测信息`,
      offsetDst: '时差 / DST',
      planMeeting: '安排会议'
    },
    errorBoundary: {
      heading: '渲染此视图时出现错误。',
      description: '请重新加载页面以重置时钟。',
      reloadBtn: '重新加载 Time 941'
    },
    about: {
      cardExecLabel: '运行方式',
      cardExecValue: '100% 本地运行',
      cardExecDesc: '所有时间计算与偏好设置均在您的浏览器本地执行，无需注册或登录。',
      cardAccessLabel: '访问权限',
      cardAccessValue: '永久免费',
      cardAccessDesc: '所有计时工具与科普指南面向公众开放，无任何付费墙。',
      cardPrecisionLabel: '时间精度',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: '结合参考原子钟同步技术与经过验证的天文算法。',
      sourcesTitle: '官方权威数据源与开放纠错政策',
      sourcesP1:
        '为确保时区换算、夏令时 (DST) 规则及太阳历表计算的技术严谨性，我们的数据持续对照国际权威标准：IANA Time Zone Database (iana.org/time-zones)、NTP/UTC 参考时间服务器及标准天文算法。',
      sourcesP2: (email) =>
        `我们坚持开放纠错政策：如果您发现近期某地时区发生调整或任何城市、工具数据存在偏差，欢迎通过“直接联系”页面或发送邮件至 ${email} 向我们反馈。`,
      editorialTitle: '编辑规范与可持续发展 (Google AdSense)',
      editorialP1:
        '我们的编辑与工程团队依据三项准则审核每一篇指南：核对最新官方来源、验证每项工具的数学逻辑，并以清晰易懂的方式呈现给每位用户。',
      editorialP2:
        'Time 941 通过 Google AdSense 管理的数字广告维持运营，并在广告展示与工具的技术精准度及编辑独立性之间保持严格隔离。',
      contactSectionTitle: '直接联系我们',
      officialEmailLabel: '官方邮箱',
      technicalLeadLabel: '技术与编辑团队',
      responseTimeLabel: '回复时间',
      ctaPrivacy: '隐私政策',
      ctaTerms: '条款与条件',
      ctaContact: '直接联系'
    },
    privacy: {
      lastUpdatedPrefix: '最后更新：',
      introParagraph: (brand, domain, loc) =>
        `在由 ${loc} 运营的 ${brand} (${domain})，我们高度重视您的隐私，并遵循适用的个人数据保护法规及国际数字透明度标准。`,
      web3formsRelayParagraph:
        '当您主动使用“直接联系”表单时，您提交的字段（姓名、电子邮箱、主题分类、标题和正文）将通过 Web3Forms 加密中继传输，仅用于将您的咨询发送至我们的关联邮箱以便回复。',
      pwaCacheParagraph:
        '此外，作为渐进式 Web 应用 (PWA)，您的浏览器可能会通过 Service Worker 缓存静态界面资源（HTML、CSS、脚本与图标），以实现秒开加载和离线可用性，期间绝不会上传您的个人设置。',
      adsSectionTitle: '4. 第三方广告、Google AdSense 与 Cookies',
      adsSectionP1:
        '为了保持 Time 941 100% 免费且无需订阅，我们可能会展示由 Google AdSense 提供的广告，并通过 Google Analytics 4（在适用地区配合 Google Consent Mode v2）统计汇总流量。Google 及其广告合作伙伴可能会使用 Cookie 或标识符，根据您此前对本网站或其他网站的访问情况向您展示相关广告。',
      adsSectionP2: '您可以随时通过以下途径管理或退出个性化广告：',
      optOutGoogleAdsSettings: 'Google 广告设置 (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'Google 我的广告中心 (myadcenter.google.com)',
      optOutDaa: '数字广告联盟 DAA (aboutads.info/choices)',
      optOutNai: '网络广告倡议 NAI (thenai.org)',
      optOutEdaa: '欧洲互动数字广告联盟 EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: '您还可以在此处查阅 Google 如何使用来自合作网站的信息：',
      adsPolicySuffix:
        '。在法律有明确要求的地区（如欧洲经济区或英国），Google AdSense 会自动向您显示相应的同意提示弹窗。',
      childrenTitle: '5. 未成年人隐私保护',
      childrenBody:
        'Time 941 是一款面向大众的通用信息工具，不会刻意收集未成年人的个人信息。如果家长或监护人认为未成年人通过联系表单提交了个人数据，可通过官方邮箱联系我们申请立即删除。',
      rightsTitle: '6. 用户权利与数据控制方联系方式',
      rightsBody: (email) =>
        `对于您通过邮件发送的任何咨询，您均可通过发送邮件至 ${email} 或经由“直接联系”页面行使访问、更正或删除个人数据的权利。`,
      section7Prefix: '7.',
      ctaTerms: '条款与条件',
      ctaAbout: '关于我们',
      ctaContact: '直接联系'
    },
    contact: {
      heroTitle: '直接联系与数据纠错政策',
      heroSubtitle: '用于技术咨询、时区误差反馈、隐私权利请求及编辑联系的官方渠道。',
      section1Title: '1. 支持服务与编辑负责人信息',
      officialEmailLabel: '官方邮箱',
      copied: '已复制',
      copyEmail: '复制邮箱',
      editorialLeadLabel: '编辑与技术负责人',
      responseHoursLabel: '服务响应时间',
      section2Title: '2. 通过表单发送咨询或纠错报告',
      section2Intro: (email) => `填写此表单即可将您的消息直接发送至我们的官方关联邮箱 (${email})。`,
      nameLabel: '您的姓名 *',
      namePlaceholder: '例如：张伟',
      emailLabel: '电子邮箱 *',
      emailPlaceholder: 'name@email.com',
      topicLabel: '联系事由 *',
      topicSelectPlaceholder: '请选择一项',
      topicDst: '时区或夏令时 (DST) 误差报告',
      topicTech: '技术建议或功能改进',
      topicBlog: '博客文章相关咨询',
      topicPrivacy: '隐私、数据或广告相关',
      topicOther: '其他事宜',
      subjectLabel: '邮件主题 *',
      subjectPlaceholder: '例如：核查某地区夏令时规则...',
      messageLabel: '详细说明 *',
      messagePlaceholder: '请描述您的问题，或注明需要核查的城市、工具及具体细节...',
      sending: '正在发送...',
      sendBtn: '发送消息',
      deliveredTo: (email) => `将发送至 ${email}`,
      privacyConsent: '提交此表单即表示您同意我们依据隐私政策处理您的咨询，并通过 Web3Forms 进行加密中继传输。',
      defaultMailTopic: '咨询',
      mailFieldName: '姓名',
      mailFieldEmail: '邮箱',
      mailFieldTopic: '主题分类',
      web3formsFromName: 'Time 941 直接联系',
      mailtoStatus: (email) =>
        `已打开您的邮件客户端以直接发送消息至 ${email}。（在 src/config/siteLegal.ts 中配置 Web3Forms access_key 后，表单将支持页面内自动直发）。`,
      successStatus: (email) => `消息发送成功！我们的团队已在 ${email} 收到您的来信，并将尽快回复。`,
      errorStatus: (email) => `暂时无法提交表单，请直接发送邮件至 ${email}。`,
      section3Title: '3. 核验与纠错处理流程',
      section3Intro: '当我们收到有关夏令时 (DST) 调整、法定节假日或天文数据差异的反馈时，会执行以下三步核验流程：',
      step1Title: '1. 对照一级官方数据源：',
      step1Desc: '依据 IANA 时区数据库 (tzdb)、NTP/UTC 参考基准及适用的官方政令进行核实。',
      step2Title: '2. 工具与指南技术审计：',
      step2Desc: '全面检查世界时钟、时区地图、会议规划器及相关编辑指南的运算表现。',
      step3Title: '3. 修正与版本发布：',
      step3Desc: '部署修正数据并更新相应的修订日期。',
      ctaPrivacy: '隐私政策',
      ctaTerms: '条款与条件',
      ctaAbout: '关于我们'
    },
    blog: {
      heroTitle: '时间智能与科技文化',
      filterCategoryAria: '按分类筛选文章',
      breadcrumbAria: '面包屑导航',
      blogTitleSuffix: 'Time 941 博客'
    }
  },

  hi: {
    app: {
      homeTitle: 'Time 941 — सटीक, सुंदर और सरल समय',
      blogListTitle: 'Time 941 ब्लॉग — समय बुद्धिमत्ता और तकनीकी संस्कृति',
      blogPostFallbackTitle: 'ब्लॉग — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `${cityName}, ${countryName} में सटीक समय — Time 941`,
      tabTitles: {
        'world-clock': 'विश्व घड़ी — Time 941',
        'compare': 'मीटिंग प्लानर — Time 941',
        'tz-map': 'विश्व समय क्षेत्र मानचित्र — Time 941',
        'tz-converter': 'समय क्षेत्र कनवर्टर (EST, PST, CET, UTC) — Time 941',
        'city-diff': 'शहर-दर-शहर समय अंतर — Time 941',
        'dst': 'डेलाइट सेविंग टाइम (DST) काउंटडाउन — Time 941',
        'unix': 'Unix टाइमस्टैम्प और Epoch कनवर्टर — Time 941',
        'date-calc': 'तिथि और कार्यदिवस कैलकुलेटर — Time 941',
        'calendar': 'कैलेंडर और सार्वजनिक अवकाश — Time 941',
        'age': 'सटीक आयु कैलकुलेटर — Time 941',
        'sun-moon': 'सूर्योदय, गोल्डन आवर और चंद्र कलाएं — Time 941',
        'stopwatch': 'स्टॉपवॉच — Time 941',
        'timer': 'टाइमर — Time 941',
        'alarm': 'अलार्म — Time 941',
        'about': 'Time 941 के बारे में',
        'privacy': 'गोपनीयता नीति — Time 941',
        'terms': 'नियम और शर्तें — Time 941',
        'contact': 'सीधा संपर्क — Time 941'
      },
      alarmAlertAria: 'सक्रिय अलार्म चेतावनी',
      alarmDefaultLabel: 'अलार्म',
      dismissAlarm: 'बंद करें',
      pinCityModalTitle: 'होम पर शहर पिन करें',
      addWorldClockCityModalTitle: 'विश्व घड़ी में शहर जोड़ें',
      loadingAria: 'दृश्य लोड हो रहा है'
    },
    header: {
      brandHomeAria: 'Time 941 — होम पर जाएं',
      mainNavAria: 'मुख्य नेविगेशन',
      sectionTimeZonesDev: 'समय क्षेत्र और डेव',
      sectionDatesAstro: 'तिथियां और खगोल विज्ञान',
      tzMap: 'समय क्षेत्र मानचित्र',
      tzConverter: 'समय क्षेत्र कनवर्टर (EST/CET)',
      tzConverterShort: 'समय क्षेत्र कनवर्टर',
      cityDiff: 'शहरों में अंतर',
      dstChange: 'DST समय परिवर्तन',
      dateCalc: 'तिथि और कार्यदिवस',
      calendarHolidays: 'कैलेंडर और अवकाश',
      ageCalc: 'आयु कैलकुलेटर',
      sunMoon: 'सूर्य और चंद्र कलाएं',
      termsConditions: 'नियम और शर्तें',
      directContact: 'सीधा संपर्क',
      searchCity: 'शहर खोजें',
      switchTo12hAria: '12-घंटे के प्रारूप पर स्विच करें',
      switchTo24hAria: '24-घंटे के प्रारूप पर स्विच करें',
      active24hTitle: '24-घंटे का प्रारूप सक्रिय',
      active12hTitle: '12-घंटे का प्रारूप सक्रिय',
      enableLightModeAria: 'लाइट मोड चालू करें',
      enableDarkModeAria: 'डार्क मोड चालू करें',
      lightModeTitle: 'लाइट मोड',
      darkModeTitle: 'डार्क मोड',
      changeLanguageAria: 'भाषा चुनें',
      openMenuAria: 'मेनू खोलें',
      closeMenuAria: 'मेनू बंद करें'
    },
    footer: {
      homeAria: 'Time 941 — होम',
      contactPrefix: 'संपर्क: ',
      tzMap: 'समय क्षेत्र मानचित्र',
      tzConverter: 'समय क्षेत्र कनवर्टर',
      cityDiff: 'शहर समय अंतर',
      dstChange: 'DST समय परिवर्तन',
      unixConverter: 'Unix / Epoch कनवर्टर',
      dateCalc: 'तिथि और कार्यदिवस',
      calendarHolidays: 'कैलेंडर और अवकाश',
      ageCalc: 'सटीक आयु कैलकुलेटर',
      sunMoon: 'सूर्य और चंद्र कलाएं',
      termsConditions: 'नियम और शर्तें',
      directContact: 'सीधा संपर्क',
      disclaimer:
        'अस्वीकरण: Time 941 सूचनात्मक और शैक्षिक समय-निर्धारण उद्देश्यों के लिए एक स्वतंत्र तकनीकी मंच है। यह IANA, BIPM, NIST, Apple Inc. या किसी सरकारी एजेंसी से संबद्ध नहीं है।',
      allRightsReserved: 'सर्वाधिकार सुरक्षित',
      precisionWorldTime: 'सटीक विश्व समय'
    },
    hero: {
      primaryClockAria: 'मुख्य घड़ी',
      compare: 'तुलना करें',
      deskModeTitle: 'डेस्क क्लॉक मोड (F)',
      openDeskModeAria: 'डेस्क क्लॉक मोड खोलें',
      weekLabel: (n) => `सप्ताह ${n}`,
      savedCitiesAria: 'सहेजे गए शहर',
      removeCityAria: (city) => `${city} हटाएं`,
      pinCity: 'शहर पिन करें',
      ambientDeskClockAria: 'एम्बिएंट डेस्क क्लॉक',
      exitDeskModeAria: 'डेस्क क्लॉक मोड से बाहर निकलें'
    },
    searchModal: {
      clearSearchAria: 'खोज साफ़ करें',
      closeSearchAria: 'खोज बंद करें',
      navigate: 'नेविगेट करें',
      select: 'चुनें',
      citiesCount: (n) => `${n} शहर`
    },
    worldClock: {
      comparingAgainst: (city) => `${city} के साथ तुलना`,
      addCity: 'शहर जोड़ें',
      focusCityAria: (city) => `${city} पर फ़ोकस करें`,
      setPrimaryClockTitle: 'मुख्य घड़ी के रूप में सेट करें',
      removeCityAria: (city) => `${city} हटाएं`
    },
    globe: {
      ariaLabel: 'इंटरैक्टिव सौर पृथ्वी ग्लोब',
      solarTerminator: 'रीयल-टाइम सौर टर्मिनेटर',
      stop24h: '24 घंटे रोकें',
      simulate24h: '24 घंटे सिमुलेट करें'
    },
    meridian: {
      sectionAria: 'विश्व मेरिडियन सूचकांक',
      title: 'विश्व मेरिडियन',
      filterByRegionAria: 'क्षेत्र के अनुसार फ़िल्टर करें',
      regions: {
        all: 'प्रमुख',
        americas: 'अमेरिका',
        europe: 'यूरोप',
        asia: 'एशिया-प्रशांत',
        mea: 'मध्य पूर्व और अफ्रीका'
      }
    },
    cityInfo: {
      dstActive: 'DST सक्रिय',
      dstStandard: 'मानक समय',
      noDst: 'DST नहीं',
      telemetryForAria: (city) => `${city} के लिए टेलीमेट्री`,
      offsetDst: 'अंतर / DST',
      planMeeting: 'मीटिंग तय करें'
    },
    errorBoundary: {
      heading: 'इस दृश्य को रेंडर करते समय कुछ गड़बड़ हो गई।',
      description: 'घड़ी रीसेट करने के लिए पृष्ठ को पुनः लोड करें।',
      reloadBtn: 'Time 941 पुनः लोड करें'
    },
    about: {
      cardExecLabel: 'निष्पादन',
      cardExecValue: '100% क्लाइंट-साइड',
      cardExecDesc: 'समय की गणना और प्राथमिकताएं बिना किसी खाते के सीधे आपके ब्राउज़र में चलती हैं।',
      cardAccessLabel: 'पहुंच',
      cardAccessValue: 'हमेशा निःशुल्क',
      cardAccessDesc: 'हर समय उपकरण और संपादकीय गाइड बिना किसी शुल्क के सभी के लिए खुले हैं।',
      cardPrecisionLabel: 'सटीकता',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: 'सत्यापित खगोलीय समीकरणों के साथ संदर्भ परमाणु घड़ी सिंक्रोनाइज़ेशन।',
      sourcesTitle: 'प्राथमिक आधिकारिक स्रोत और खुली सुधार नीति',
      sourcesP1:
        'समय क्षेत्र रूपांतरण, डेलाइट सेविंग टाइम (DST) नियमों और सौर पंचांगों में तकनीकी सटीकता सुनिश्चित करने के लिए हम मान्यता प्राप्त अंतर्राष्ट्रीय मानकों का उपयोग करते हैं: IANA Time Zone Database (iana.org/time-zones), NTP/UTC संदर्भ सर्वर और मानक खगोलीय एल्गोरिदम।',
      sourcesP2: (email) =>
        `हम एक खुली सुधार नीति अपनाते हैं: यदि आपको किसी हालिया समय क्षेत्र परिवर्तन या किसी शहर अथवा टूल में कोई विसंगति दिखती है, तो आप हमारे सीधे संपर्क पृष्ठ के माध्यम से या ${email} पर ईमेल करके रिपोर्ट कर सकते हैं।`,
      editorialTitle: 'संपादकीय नीति और स्थिरता (Google AdSense)',
      editorialP1:
        'हमारी संपादकीय और इंजीनियरिंग टीम प्रत्येक गाइड की समीक्षा तीन सिद्धांतों पर करती है: वर्तमान आधिकारिक स्रोतों से सत्यापन, प्रत्येक टूल का गणितीय परीक्षण और स्पष्ट व्याख्या।',
      editorialP2:
        'Time 941 Google AdSense के माध्यम से प्रबंधित डिजिटल विज्ञापन द्वारा संचालित है, और विज्ञापन स्थानों तथा हमारे टूल्स की तकनीकी सटीकता या संपादकीय स्वतंत्रता के बीच सख्त अलगाव रखता है।',
      contactSectionTitle: 'हमसे सीधे संपर्क करें',
      officialEmailLabel: 'आधिकारिक ईमेल',
      technicalLeadLabel: 'तकनीकी नेतृत्व',
      responseTimeLabel: 'प्रतिक्रिया समय',
      ctaPrivacy: 'गोपनीयता नीति',
      ctaTerms: 'नियम और शर्तें',
      ctaContact: 'सीधा संपर्क'
    },
    privacy: {
      lastUpdatedPrefix: 'अंतिम अद्यतन:',
      introParagraph: (brand, domain, loc) =>
        `${loc} से संचालित ${brand} (${domain}) में, हम आपकी गोपनीयता का सम्मान करते हैं और लागू डेटा सुरक्षा सिद्धांतों तथा अंतर्राष्ट्रीय डिजिटल पारदर्शिता मानकों का पालन करते हैं।`,
      web3formsRelayParagraph:
        'जब आप स्वेच्छा से हमारे सीधे संपर्क फ़ॉर्म का उपयोग करते हैं, तो आपके द्वारा दर्ज किए गए विवरण (नाम, ईमेल, विषय श्रेणी, विषय और संदेश) केवल हमारे इनबॉक्स तक आपकी पूछताछ पहुंचाने और उत्तर देने के लिए Web3Forms के माध्यम से एन्क्रिप्टेड रिले द्वारा भेजे जाते हैं।',
      pwaCacheParagraph:
        'इसके अतिरिक्त, एक Progressive Web App (PWA) के रूप में, आपका ब्राउज़र त्वरित लोडिंग और ऑफ़लाइन उपलब्धता के लिए Service Worker के माध्यम से स्थिर इंटरफ़ेस फ़ाइलें (HTML, CSS, स्क्रिप्ट और आइकन) कैश कर सकता है, बिना किसी व्यक्तिगत सेटिंग को प्रसारित किए।',
      adsSectionTitle: '4. तृतीय-पक्ष विज्ञापन, Google AdSense और कुकीज़',
      adsSectionP1:
        'Time 941 को बिना किसी सदस्यता शुल्क के 100% निःशुल्क रखने के लिए, हम Google AdSense द्वारा दिखाए जाने वाले विज्ञापन प्रदर्शित कर सकते हैं और Google Analytics 4 (जहां लागू हो वहां Google Consent Mode v2 के साथ) के माध्यम से समग्र ट्रैफ़िक माप सकते हैं। Google और उसके विज्ञापन भागीदार आपकी पिछली वेबसाइट विज़िट के आधार पर प्रासंगिक विज्ञापन दिखाने के लिए कुकीज़ या पहचानकर्ताओं का उपयोग कर सकते हैं।',
      adsSectionP2: 'आप किसी भी समय वैयक्तिकृत विज्ञापन को प्रबंधित कर सकते हैं या उससे ऑप्ट-आउट कर सकते हैं:',
      optOutGoogleAdsSettings: 'Google विज्ञापन सेटिंग्स (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'Google मेरा विज्ञापन केंद्र (myadcenter.google.com)',
      optOutDaa: 'डिजिटल विज्ञापन गठबंधन — DAA (aboutads.info/choices)',
      optOutNai: 'नेटवर्क विज्ञापन पहल — NAI (thenai.org)',
      optOutEdaa: 'योर ऑनलाइन चॉइसेस — EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: 'आप यह भी देख सकते हैं कि Google अपनी सेवाओं का उपयोग करने वाली साइटों के डेटा का उपयोग कैसे करता है: ',
      adsPolicySuffix:
        '। जिन क्षेत्रों में कानूनी रूप से आवश्यक है (जैसे EEA या UK), वहां Google AdSense स्वचालित रूप से उचित सहमति संदेश दिखाता है।',
      childrenTitle: '5. बच्चों की गोपनीयता',
      childrenBody:
        'Time 941 एक सामान्य-उद्देश्य वाली सूचनात्मक सेवा है और जानबूझकर नाबालिगों से व्यक्तिगत जानकारी एकत्र नहीं करती है। यदि किसी माता-पिता या अभिभावक को लगता है कि किसी नाबालिग ने संपर्क फ़ॉर्म के माध्यम से व्यक्तिगत डेटा भेजा है, तो वे हमारे आधिकारिक ईमेल पर लिखकर तुरंत हटाने का अनुरोध कर सकते हैं।',
      rightsTitle: '6. उपयोगकर्ता अधिकार और डेटा नियंत्रक संपर्क',
      rightsBody: (email) =>
        `आप किसी भी ईमेल पूछताछ के संबंध में अपने डेटा तक पहुंच, सुधार या उसे हटाने के अधिकार का उपयोग ${email} पर लिखकर या हमारे सीधे संपर्क पृष्ठ के माध्यम से कर सकते हैं।`,
      section7Prefix: '7.',
      ctaTerms: 'नियम और शर्तें',
      ctaAbout: 'हमारे बारे में',
      ctaContact: 'सीधा संपर्क'
    },
    contact: {
      heroTitle: 'सीधा संपर्क और डेटा सुधार नीति',
      heroSubtitle:
        'तकनीकी पूछताछ, समय क्षेत्र विसंगति रिपोर्ट, गोपनीयता अनुरोध और संपादकीय संपर्क के लिए आधिकारिक चैनल।',
      section1Title: '1. सहायता और संपादकीय संपर्क विवरण',
      officialEmailLabel: 'आधिकारिक ईमेल',
      copied: 'कॉपी किया गया',
      copyEmail: 'ईमेल कॉपी करें',
      editorialLeadLabel: 'संपादकीय एवं तकनीकी प्रमुख',
      responseHoursLabel: 'प्रतिक्रिया समय',
      section2Title: '2. ईमेल द्वारा पूछताछ या रिपोर्ट भेजें',
      section2Intro: (email) => `सीधे हमारे आधिकारिक इनबॉक्स (${email}) पर संदेश भेजने के लिए यह फ़ॉर्म भरें।`,
      nameLabel: 'पूरा नाम *',
      namePlaceholder: 'उदा. आरव शर्मा',
      emailLabel: 'आपका ईमेल पता *',
      emailPlaceholder: 'name@email.com',
      topicLabel: 'संदेश का कारण *',
      topicSelectPlaceholder: 'एक विकल्प चुनें',
      topicDst: 'समय क्षेत्र या DST विसंगति रिपोर्ट',
      topicTech: 'तकनीकी सुझाव या सुधार',
      topicBlog: 'ब्लॉग लेख से संबंधित पूछताछ',
      topicPrivacy: 'गोपनीयता, डेटा या विज्ञापन',
      topicOther: 'अन्य विषय',
      subjectLabel: 'विषय *',
      subjectPlaceholder: 'उदा. किसी क्षेत्र के DST नियम की जांच...',
      messageLabel: 'संदेश का विवरण *',
      messagePlaceholder: 'अपनी पूछताछ का वर्णन करें या उस शहर, टूल और विवरण का उल्लेख करें जिसकी समीक्षा करनी है...',
      sending: 'भेजा जा रहा है...',
      sendBtn: 'संदेश भेजें',
      deliveredTo: (email) => `${email} पर भेजा जाएगा`,
      privacyConsent:
        'यह फ़ॉर्म सबमिट करके, आप हमारी गोपनीयता नीति के तहत अपनी पूछताछ की प्रोसेसिंग और Web3Forms के माध्यम से एन्क्रिप्टेड रिले के लिए सहमत होते हैं।',
      defaultMailTopic: 'पूछताछ',
      mailFieldName: 'नाम',
      mailFieldEmail: 'ईमेल',
      mailFieldTopic: 'विषय श्रेणी',
      web3formsFromName: 'Time 941 सीधा संपर्क',
      mailtoStatus: (email) =>
        `सीधे ${email} पर संदेश भेजने के लिए आपका ईमेल क्लाइंट खोल दिया गया है। (src/config/siteLegal.ts में Web3Forms access_key सेट करने के बाद संदेश इसी फ़ॉर्म से स्वचालित रूप से भेजे जाएंगे)।`,
      successStatus: (email) =>
        `संदेश सफलतापूर्वक भेजा गया! हमारी टीम को यह ${email} पर प्राप्त हुआ है और शीघ्र ही उत्तर देगी।`,
      errorStatus: (email) =>
        `हम अभी फ़ॉर्म सबमिट नहीं कर सके। कृपया सीधे ${email} पर ईमेल करें।`,
      section3Title: '3. सत्यापन और सुधार प्रोटोकॉल',
      section3Intro:
        'जब हमें डेलाइट सेविंग टाइम (DST) परिवर्तन, राष्ट्रीय अवकाश या खगोलीय विसंगति से संबंधित रिपोर्ट मिलती है, तो हम तीन-चरणीय सत्यापन प्रक्रिया का पालन करते हैं:',
      step1Title: '1. प्राथमिक आधिकारिक स्रोतों से जांच:',
      step1Desc: 'हम IANA Time Zone Database (tzdb), NTP/UTC संदर्भों और लागू आधिकारिक आदेशों के विरुद्ध परिवर्तन की पुष्टि करते हैं।',
      step2Title: '2. टूल्स और गाइड में तकनीकी ऑडिट:',
      step2Desc: 'हम विश्व घड़ी, समय क्षेत्र मानचित्र, मीटिंग प्लानर और संपादकीय गाइड में व्यवहार की जांच करते हैं।',
      step3Title: '3. सुधार और प्रकाशन:',
      step3Desc: 'हम सुधार लागू करते हैं और संबंधित संशोधन तिथि अपडेट करते हैं।',
      ctaPrivacy: 'गोपनीयता नीति',
      ctaTerms: 'नियम और शर्तें',
      ctaAbout: 'हमारे बारे में'
    },
    blog: {
      heroTitle: 'समय बुद्धिमत्ता और संस्कृति',
      filterCategoryAria: 'श्रेणी के अनुसार लेख फ़िल्टर करें',
      breadcrumbAria: 'ब्रेडक्रंब नेविगेशन',
      blogTitleSuffix: 'Time 941 ब्लॉग'
    }
  },

  ar: {
    app: {
      homeTitle: 'Time 941 — وقت دقيق، جميل وبسيط',
      blogListTitle: 'مدونة Time 941 — ذكاء الوقت وثقافة التكنولوجيا',
      blogPostFallbackTitle: 'المدونة — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `الوقت الدقيق في ${cityName}، ${countryName} — Time 941`,
      tabTitles: {
        'world-clock': 'الساعة العالمية — Time 941',
        'compare': 'مخطط الاجتماعات — Time 941',
        'tz-map': 'خريطة المناطق الزمنية العالمية — Time 941',
        'tz-converter': 'محول المناطق الزمنية (EST, PST, CET, UTC) — Time 941',
        'city-diff': 'فارق التوقيت بين المدن — Time 941',
        'dst': 'كاشف التوقيت الصيفي (DST) — Time 941',
        'unix': 'محول الطابع الزمني Unix / Epoch — Time 941',
        'date-calc': 'حاسبة التواريخ وأيام العمل — Time 941',
        'calendar': 'التقويم والعطلات الرسمية — Time 941',
        'age': 'حاسبة العمر الدقيق — Time 941',
        'sun-moon': 'الشروق والساعة الذهبية وأطوار القمر — Time 941',
        'stopwatch': 'ساعة الإيقاف — Time 941',
        'timer': 'المؤقت — Time 941',
        'alarm': 'المنبه — Time 941',
        'about': 'حول Time 941',
        'privacy': 'سياسة الخصوصية — Time 941',
        'terms': 'الشروط والأحكام — Time 941',
        'contact': 'التواصل المباشر — Time 941'
      },
      alarmAlertAria: 'تنبيه منبه نشط',
      alarmDefaultLabel: 'منبه',
      dismissAlarm: 'إيقاف',
      pinCityModalTitle: 'تثبيت مدينة في الرئيسية',
      addWorldClockCityModalTitle: 'إضافة مدينة إلى الساعة العالمية',
      loadingAria: 'جاري تحميل العرض'
    },
    header: {
      brandHomeAria: 'Time 941 — الانتقال إلى الرئيسية',
      mainNavAria: 'التنقل الرئيسي',
      sectionTimeZonesDev: 'المناطق الزمنية والمطورون',
      sectionDatesAstro: 'التواريخ والفلك',
      tzMap: 'خريطة المناطق الزمنية',
      tzConverter: 'محول التوقيت (EST/CET)',
      tzConverterShort: 'محول التوقيت',
      cityDiff: 'فارق التوقيت بين المدن',
      dstChange: 'تغيير التوقيت الصيفي (DST)',
      dateCalc: 'حاسبة التواريخ وأيام العمل',
      calendarHolidays: 'التقويم والعطلات',
      ageCalc: 'حاسبة العمر',
      sunMoon: 'الشمس وأطوار القمر',
      termsConditions: 'الشروط والأحكام',
      directContact: 'التواصل المباشر',
      searchCity: 'البحث عن مدينة',
      switchTo12hAria: 'التبديل إلى تنسيق 12 ساعة',
      switchTo24hAria: 'التبديل إلى تنسيق 24 ساعة',
      active24hTitle: 'تنسيق 24 ساعة نشط',
      active12hTitle: 'تنسيق 12 ساعة نشط',
      enableLightModeAria: 'التبديل إلى الوضع الفاتح',
      enableDarkModeAria: 'التبديل إلى الوضع الداكن',
      lightModeTitle: 'الوضع الفاتح',
      darkModeTitle: 'الوضع الداكن',
      changeLanguageAria: 'تغيير اللغة',
      openMenuAria: 'فتح القائمة',
      closeMenuAria: 'إغلاق القائمة'
    },
    footer: {
      homeAria: 'Time 941 — الرئيسية',
      contactPrefix: 'البريد: ',
      tzMap: 'خريطة المناطق الزمنية',
      tzConverter: 'محول المناطق الزمنية',
      cityDiff: 'فارق التوقيت بين المدن',
      dstChange: 'تغيير التوقيت الصيفي (DST)',
      unixConverter: 'محول Unix / Epoch',
      dateCalc: 'حاسبة التواريخ وأيام العمل',
      calendarHolidays: 'التقويم والعطلات',
      ageCalc: 'حاسبة العمر الدقيق',
      sunMoon: 'الشمس وأطوار القمر',
      termsConditions: 'الشروط والأحكام',
      directContact: 'التواصل المباشر',
      disclaimer:
        'إخلاء المسؤولية: Time 941 منصة تقنية مستقلة لأغراض إعلامية وتعليمية حول التوقيت. وهي ليست تابعة أو مرتبطة رسمياً بـ IANA أو BIPM أو NIST أو Apple Inc. أو أي جهة حكومية.',
      allRightsReserved: 'جميع الحقوق محفوظة',
      precisionWorldTime: 'توقيت عالمي عالي الدقة'
    },
    hero: {
      primaryClockAria: 'الساعة الرئيسية',
      compare: 'مقارنة',
      deskModeTitle: 'وضع ساعة المكتب (F)',
      openDeskModeAria: 'فتح وضع ساعة المكتب',
      weekLabel: (n) => `الأسبوع ${n}`,
      savedCitiesAria: 'المدن المحفوظة',
      removeCityAria: (city) => `إزالة ${city}`,
      pinCity: 'تثبيت مدينة',
      ambientDeskClockAria: 'ساعة المكتب المحيطة',
      exitDeskModeAria: 'الخروج من وضع ساعة المكتب'
    },
    searchModal: {
      clearSearchAria: 'مسح البحث',
      closeSearchAria: 'إغلاق البحث',
      navigate: 'تنقل',
      select: 'اختر',
      citiesCount: (n) => `${n} مدينة`
    },
    worldClock: {
      comparingAgainst: (city) => `المقارنة مع ${city}`,
      addCity: 'إضافة مدينة',
      focusCityAria: (city) => `التركيز على ${city}`,
      setPrimaryClockTitle: 'تعيين كساعة رئيسية',
      removeCityAria: (city) => `إزالة ${city}`
    },
    globe: {
      ariaLabel: 'كرة أرضية شمسية تفاعلية',
      solarTerminator: 'الخط الفاصل الشمسي المباشر',
      stop24h: 'إيقاف 24 ساعة',
      simulate24h: 'محاكاة 24 ساعة'
    },
    meridian: {
      sectionAria: 'فهرس خطوط الطول العالمية',
      title: 'خطوط الطول العالمية',
      filterByRegionAria: 'التصفية حسب المنطقة',
      regions: {
        all: 'المميزة',
        americas: 'الأمريكتان',
        europe: 'أوروبا',
        asia: 'آسيا والمحيط الهادئ',
        mea: 'الشرق الأوسط وأفريقيا'
      }
    },
    cityInfo: {
      dstActive: 'التوقيت الصيفي نشط',
      dstStandard: 'قياسي',
      noDst: 'بلا توقيت صيفي',
      telemetryForAria: (city) => `بيانات القياس لمدينة ${city}`,
      offsetDst: 'الفارق / DST',
      planMeeting: 'تخطيط اجتماع'
    },
    errorBoundary: {
      heading: 'حدث خطأ أثناء عرض هذه الصفحة.',
      description: 'أعد تحميل الصفحة لإعادة ضبط الساعة.',
      reloadBtn: 'إعادة تحميل Time 941'
    },
    about: {
      cardExecLabel: 'التنفيذ',
      cardExecValue: '100% محلياً',
      cardExecDesc: 'تعمل حسابات الوقت والتفضيلات محلياً في متصفحك دون حسابات أو تسجيل.',
      cardAccessLabel: 'الوصول',
      cardAccessValue: 'مجاني دائماً',
      cardAccessDesc: 'جميع أدوات الوقت والأدلة التحريرية متاحة للجميع دون اشتراكات.',
      cardPrecisionLabel: 'الدقة',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: 'مزامنة مرجعية مع الساعة الذرية مقترنة بمعادلات فلكية موثقة.',
      sourcesTitle: 'المصادر الرسمية الأساسية وسياسة التصحيح المفتوحة',
      sourcesP1:
        'لضمان الصرامة التقنية في تحويلات المناطق الزمنية وقواعد التوقيت الصيفي (DST) والحسابات الشمسية، نراجع بياناتنا مقابل المعايير الدولية المعتمدة: قاعدة بيانات IANA Time Zone Database (iana.org/time-zones) وخوادم NTP/UTC المرجعية والخوارزميات الفلكية القياسية.',
      sourcesP2: (email) =>
        `نعتمد سياسة تصحيح مفتوحة: إذا لاحظت تغييراً حديثاً في المنطقة الزمنية أو أي تباين في مدينة أو أداة، يمكنك الإبلاغ عنه عبر صفحة التواصل المباشر أو بمراسلتنا على ${email}.`,
      editorialTitle: 'السياسة التحريرية والاستدامة (Google AdSense)',
      editorialP1:
        'يراجع فريقنا التحريري والهندسي كل دليل وفق ثلاثة مبادئ: التحقق من المصادر الرسمية الحالية، والمراجعة الرياضية لكل أداة، والشرح الواضح للمستخدم.',
      editorialP2:
        'يتم تمويل Time 941 عبر الإعلانات الرقمية المدارة من خلال Google AdSense، مع الحفاظ على فصل تام بين المساحات الإعلانية والدقة التقنية أو الاستقلالية التحريرية لأدواتنا.',
      contactSectionTitle: 'تواصل معنا مباشرة',
      officialEmailLabel: 'البريد الرسمي',
      technicalLeadLabel: 'الإشراف التقني',
      responseTimeLabel: 'وقت الاستجابة',
      ctaPrivacy: 'سياسة الخصوصية',
      ctaTerms: 'الشروط والأحكام',
      ctaContact: 'التواصل المباشر'
    },
    privacy: {
      lastUpdatedPrefix: 'آخر تحديث:',
      introParagraph: (brand, domain, loc) =>
        `في ${brand} (${domain})، المُدار من ${loc}، نحترم خصوصيتك ونلتزم بمبادئ حماية البيانات المعمول بها ومعايير الشفافية الرقمية الدولية.`,
      web3formsRelayParagraph:
        'عند استخدامك الطوعي لنموذج التواصل المباشر، يتم إرسال الحقول التي تدخلها (الاسم، البريد الإلكتروني، السبب، الموضوع، والرسالة) عبر نقل مشفر بواسطة Web3Forms حصرياً لتوصيل استفسارك إلى بريدنا والرد عليك.',
      pwaCacheParagraph:
        'بالإضافة إلى ذلك، وبصفته تطبيق ويب تقدمي (PWA)، قد يقوم متصفحك بتخزين أصول الواجهة الثابتة مؤقتاً (HTML وCSS والنصوص البرمجية والأيقونات) عبر Service Worker لتحميل فوري وعمل دون اتصال بالإنترنت دون إرسال أي إعدادات شخصية.',
      adsSectionTitle: '4. إعلانات الأطراف الثالثة وGoogle AdSense وملفات تعريف الارتباط',
      adsSectionP1:
        'للحفاظ على مجانية Time 941 بنسبة 100% دون اشتراكات، قد نعرض إعلانات مقدمة من Google AdSense ونقيس حركة الزيارات الإجمالية عبر Google Analytics 4 (مع Google Consent Mode v2 حيثما ينطبق). قد تستخدم Google وشركاؤها الإعلانيون ملفات تعريف الارتباط أو المعرفات لتقديم إعلانات ملائمة استناداً إلى زياراتك السابقة لهذا الموقع أو مواقع أخرى.',
      adsSectionP2: 'يمكنك إدارة الإعلانات المخصصة أو إلغاء الاشتراك فيها في أي وقت عبر:',
      optOutGoogleAdsSettings: 'إعدادات إعلانات Google (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'مركز إعلاناتي من Google (myadcenter.google.com)',
      optOutDaa: 'تحالف الإعلان الرقمي DAA (aboutads.info/choices)',
      optOutNai: 'مبادرة الإعلان عبر الشبكة NAI (thenai.org)',
      optOutEdaa: 'خياراتك عبر الإنترنت — EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: 'يمكنك أيضاً الاطلاع على كيفية استخدام Google للبيانات من المواقع التي تستخدم خدماتها عبر ',
      adsPolicySuffix:
        '. في المناطق التي يقتضي فيها القانون ذلك (مثل المنطقة الاقتصادية الأوروبية أو المملكة المتحدة)، يعرض Google AdSense رسائل الموافقة المناسبة تلقائياً.',
      childrenTitle: '5. خصوصية الأطفال',
      childrenBody:
        'Time 941 أداة معلوماتية عامة ولا تجمع عن قصد أي بيانات شخصية من القاصرين. إذا اعتقد أحد الوالدين أو الأوصياء أن قاصراً قد أرسل بيانات شخصية عبر نموذج الاتصال، يمكنه طلب حذفها فوراً عبر مراسلتنا على البريد الرسمي.',
      rightsTitle: '6. حقوق المستخدم والتواصل مع مسؤول البيانات',
      rightsBody: (email) =>
        `يمكنك ممارسة حقوقك في الوصول أو التصحيح أو الحذف بشأن أي استفسار مرسل عبر البريد الإلكتروني بمراسلتنا على ${email} أو عبر صفحة التواصل المباشر.`,
      section7Prefix: '7.',
      ctaTerms: 'الشروط والأحكام',
      ctaAbout: 'عن المشروع',
      ctaContact: 'التواصل المباشر'
    },
    contact: {
      heroTitle: 'التواصل المباشر وسياسة تصحيح البيانات',
      heroSubtitle: 'قنوات رسمية للاستفسارات التقنية، وبلاغات المناطق الزمنية، وطلبات الخصوصية، والتواصل التحريري.',
      section1Title: '1. بيانات الدعم والمسؤول التحريري',
      officialEmailLabel: 'البريد الرسمي',
      copied: 'تم النسخ',
      copyEmail: 'نسخ البريد',
      editorialLeadLabel: 'المسؤول التحريري والتقني',
      responseHoursLabel: 'ساعات الاستجابة',
      section2Title: '2. إرسال استفسار أو بلاغ عبر البريد',
      section2Intro: (email) => `أكمل هذا النموذج لإرسال رسالتك مباشرة إلى بريدنا المرتبط (${email}).`,
      nameLabel: 'الاسم الكامل *',
      namePlaceholder: 'مثال: سارة أحمد',
      emailLabel: 'بريدك الإلكتروني *',
      emailPlaceholder: 'name@email.com',
      topicLabel: 'سبب الرسالة *',
      topicSelectPlaceholder: 'اختر خياراً',
      topicDst: 'بلاغ عن خطأ توقيت أو التوقيت الصيفي (DST)',
      topicTech: 'اقتراح تقني أو تحسين',
      topicBlog: 'استفسار حول مقال في المدونة',
      topicPrivacy: 'الخصوصية أو البيانات أو الإعلانات',
      topicOther: 'موضوع آخر',
      subjectLabel: 'الموضوع *',
      subjectPlaceholder: 'مثال: مراجعة قاعدة التوقيت الصيفي في...',
      messageLabel: 'تفاصيل الرسالة *',
      messagePlaceholder: 'صف استفسارك أو حدد المدينة والأداة والتفاصيل التي ينبغي لنا مراجعتها...',
      sending: 'جارٍ الإرسال...',
      sendBtn: 'إرسال الرسالة',
      deliveredTo: (email) => `سيُرسل إلى ${email}`,
      privacyConsent:
        'بإرسال هذا النموذج، فإنك توافق على معالجة استفسارك وفق سياسة الخصوصية والنقل المشفر عبر Web3Forms.',
      defaultMailTopic: 'استفسار',
      mailFieldName: 'الاسم',
      mailFieldEmail: 'البريد الإلكتروني',
      mailFieldTopic: 'السبب',
      web3formsFromName: 'Time 941 التواصل المباشر',
      mailtoStatus: (email) =>
        `تم فتح برنامج البريد الإلكتروني الخاص بك لإرسال رسالتك مباشرة إلى ${email}. (عند إعداد مفتاح access_key الخاص بـ Web3Forms في src/config/siteLegal.ts، سيتم الإرسال تلقائياً من هذا النموذج).`,
      successStatus: (email) => `تم إرسال الرسالة بنجاح! استلم فريقنا رسالتك على ${email} وسيرد عليك قريباً.`,
      errorStatus: (email) => `تعذر إرسال النموذج حالياً. يرجى مراسلتنا مباشرة على ${email}.`,
      section3Title: '3. بروتوكول التحقق والتصحيحات',
      section3Intro:
        'عندما نتلقى بلاغاً بشأن تغيير التوقيت الصيفي (DST) أو عطلة رسمية أو تباين فلكي، نتبع عملية تحقق من ثلاث خطوات:',
      step1Title: '1. المطابقة مع المصادر الرسمية الأساسية:',
      step1Desc: 'نتحقق من التغيير مقابل قاعدة بيانات IANA (tzdb) ومراجع NTP/UTC والمراسيم الرسمية المعمول بها.',
      step2Title: '2. تدقيق تقني عبر الأدوات والأدلة:',
      step2Desc: 'نفحص السلوك في الساعة العالمية وخريطة المناطق الزمنية ومخطط الاجتماعات والأدلة التحريرية.',
      step3Title: '3. التصحيح والنشر:',
      step3Desc: 'ننشر التعديل ونحدّث تاريخ المراجعة المقابل.',
      ctaPrivacy: 'سياسة الخصوصية',
      ctaTerms: 'الشروط والأحكام',
      ctaAbout: 'عن المشروع'
    },
    blog: {
      heroTitle: 'ذكاء الوقت والثقافة',
      filterCategoryAria: 'تصفية المقالات حسب الفئة',
      breadcrumbAria: 'مسار التنقل',
      blogTitleSuffix: 'مدونة Time 941'
    }
  },

  fr: {
    app: {
      homeTitle: 'Time 941 — L’heure exacte, belle et simple',
      blogListTitle: 'Blog Time 941 — Intelligence Temporelle & Culture Tech',
      blogPostFallbackTitle: 'Blog — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `Heure exacte à ${cityName}, ${countryName} — Time 941`,
      tabTitles: {
        'world-clock': 'Horloge Mondiale — Time 941',
        'compare': 'Planificateur de Réunions — Time 941',
        'tz-map': 'Carte des Fuseaux Horaires — Time 941',
        'tz-converter': 'Convertisseur de Fuseaux Horaires (EST, PST, CET, UTC) — Time 941',
        'city-diff': 'Décalage Horaire entre Villes — Time 941',
        'dst': 'Détecteur de Changement d’Heure (DST) — Time 941',
        'unix': 'Convertisseur Unix Timestamp / Epoch — Time 941',
        'date-calc': 'Calculateur de Dates et Jours Ouvrés — Time 941',
        'calendar': 'Calendrier et Jours Fériés — Time 941',
        'age': 'Calculateur d’Âge Exact — Time 941',
        'sun-moon': 'Lever du Soleil, Heure Dorée & Phases Lunaires — Time 941',
        'stopwatch': 'Chronomètre — Time 941',
        'timer': 'Minuteur — Time 941',
        'alarm': 'Alarme — Time 941',
        'about': 'À propos de Time 941',
        'privacy': 'Politique de Confidentialité — Time 941',
        'terms': 'Conditions Générales d’Utilisation — Time 941',
        'contact': 'Contact Direct — Time 941'
      },
      alarmAlertAria: 'Alerte d’alarme active',
      alarmDefaultLabel: 'Alarme',
      dismissAlarm: 'Arrêter',
      pinCityModalTitle: 'Épingler une ville à l’accueil',
      addWorldClockCityModalTitle: 'Ajouter une ville à l’horloge mondiale',
      loadingAria: 'Chargement de la vue'
    },
    header: {
      brandHomeAria: 'Time 941 — Retour à l’accueil',
      mainNavAria: 'Navigation principale',
      sectionTimeZonesDev: 'Fuseaux & Dev',
      sectionDatesAstro: 'Dates & Astronomie',
      tzMap: 'Carte des Fuseaux',
      tzConverter: 'Convertisseur (EST/CET)',
      tzConverterShort: 'Convertisseur',
      cityDiff: 'Décalage Villes',
      dstChange: 'Changement d’Heure (DST)',
      dateCalc: 'Dates & Jours Ouvrés',
      calendarHolidays: 'Calendrier & Jours Fériés',
      ageCalc: 'Calculateur d’Âge',
      sunMoon: 'Soleil & Phases Lunaires',
      termsConditions: 'Conditions d’Utilisation',
      directContact: 'Contact Direct',
      searchCity: 'Rechercher une ville',
      switchTo12hAria: 'Passer au format 12 heures',
      switchTo24hAria: 'Passer au format 24 heures',
      active24hTitle: 'Format 24H actif',
      active12hTitle: 'Format 12H actif',
      enableLightModeAria: 'Activer le mode clair',
      enableDarkModeAria: 'Activer le mode sombre',
      lightModeTitle: 'Mode clair',
      darkModeTitle: 'Mode sombre',
      changeLanguageAria: 'Choisir la langue',
      openMenuAria: 'Ouvrir le menu',
      closeMenuAria: 'Fermer le menu'
    },
    footer: {
      homeAria: 'Time 941 — Accueil',
      contactPrefix: 'Contact : ',
      tzMap: 'Carte des Fuseaux Horaires',
      tzConverter: 'Convertisseur de Fuseaux',
      cityDiff: 'Décalage entre Villes',
      dstChange: 'Changement d’Heure (DST)',
      unixConverter: 'Convertisseur Unix / Epoch',
      dateCalc: 'Dates & Jours Ouvrés',
      calendarHolidays: 'Calendrier & Jours Fériés',
      ageCalc: 'Calculateur d’Âge Exact',
      sunMoon: 'Soleil & Phases Lunaires',
      termsConditions: 'Conditions d’Utilisation',
      directContact: 'Contact Direct',
      disclaimer:
        'Avertissement : Time 941 est une plateforme technologique indépendante à vocation informative et éducative. Elle n’est affiliée ni à l’IANA, ni au BIPM, ni au NIST, ni à Apple Inc., ni à aucune agence gouvernementale.',
      allRightsReserved: 'Tous droits réservés',
      precisionWorldTime: 'Heure Mondiale de Précision'
    },
    hero: {
      primaryClockAria: 'Horloge principale',
      compare: 'Comparer',
      deskModeTitle: 'Mode Horloge de Bureau (F)',
      openDeskModeAria: 'Ouvrir le mode Horloge de Bureau',
      weekLabel: (n) => `Semaine ${n}`,
      savedCitiesAria: 'Villes enregistrées',
      removeCityAria: (city) => `Retirer ${city}`,
      pinCity: 'Épingler une ville',
      ambientDeskClockAria: 'Horloge de bureau ambiante',
      exitDeskModeAria: 'Quitter le mode Horloge de Bureau'
    },
    searchModal: {
      clearSearchAria: 'Effacer la recherche',
      closeSearchAria: 'Fermer la recherche',
      navigate: 'naviguer',
      select: 'sélectionner',
      citiesCount: (n) => `${n} ${n <= 1 ? 'ville' : 'villes'}`
    },
    worldClock: {
      comparingAgainst: (city) => `Comparaison par rapport à ${city}`,
      addCity: 'Ajouter une ville',
      focusCityAria: (city) => `Afficher ${city}`,
      setPrimaryClockTitle: 'Définir comme horloge principale',
      removeCityAria: (city) => `Retirer ${city}`
    },
    globe: {
      ariaLabel: 'Globe Terrestre Solaire Interactif',
      solarTerminator: 'Terminateur solaire en direct',
      stop24h: 'Arrêter 24h',
      simulate24h: 'Simuler 24h'
    },
    meridian: {
      sectionAria: 'Index des Méridiens Mondiaux',
      title: 'Méridiens du Monde',
      filterByRegionAria: 'Filtrer par région',
      regions: {
        all: 'En vedette',
        americas: 'Amériques',
        europe: 'Europe',
        asia: 'Asie-Pacifique',
        mea: 'MEA'
      }
    },
    cityInfo: {
      dstActive: 'Heure d’été active',
      dstStandard: 'Standard',
      noDst: 'Sans DST',
      telemetryForAria: (city) => `Télémétrie pour ${city}`,
      offsetDst: 'Décalage / DST',
      planMeeting: 'Planifier'
    },
    errorBoundary: {
      heading: 'Une erreur est survenue lors du rendu de cette vue.',
      description: 'Rechargez la page pour réinitialiser l’horloge.',
      reloadBtn: 'Recharger Time 941'
    },
    about: {
      cardExecLabel: 'Exécution',
      cardExecValue: '100 % Côté Client',
      cardExecDesc: 'Les calculs horaires et préférences s’exécutent localement dans votre navigateur, sans compte.',
      cardAccessLabel: 'Accès',
      cardAccessValue: 'Toujours Gratuit',
      cardAccessDesc: 'Tous les outils temporels et guides éditoriaux ouverts à tous sans abonnement.',
      cardPrecisionLabel: 'Précision',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: 'Synchronisation atomique de référence alliée à des équations astronomiques vérifiées.',
      sourcesTitle: 'Sources Officielles Primaires & Politique de Correction Ouverte',
      sourcesP1:
        'Pour garantir la rigueur technique de nos conversions de fuseaux horaires, règles d’heure d’été (DST) et éphémérides solaires, nous croisons nos données avec des standards internationaux reconnus : l’IANA Time Zone Database (iana.org/time-zones), des serveurs de référence NTP/UTC et des algorithmes astronomiques standards.',
      sourcesP2: (email) =>
        `Nous appliquons une politique de correction ouverte : si vous remarquez un changement récent de fuseau horaire ou toute incohérence dans une ville ou un outil, vous pouvez nous le signaler via notre page Contact Direct ou par e-mail à ${email}.`,
      editorialTitle: 'Politique Éditoriale & Pérennité (Google AdSense)',
      editorialP1:
        'Notre équipe éditoriale et technique vérifie chaque guide selon trois principes : vérification auprès des sources officielles en vigueur, validation mathématique de chaque outil et explications claires.',
      editorialP2:
        'Time 941 est financé par la publicité numérique gérée via Google AdSense, en maintenant une séparation stricte entre les espaces publicitaires et la précision technique ou l’indépendance éditoriale de nos outils.',
      contactSectionTitle: 'Nous Contacter Directement',
      officialEmailLabel: 'E-mail Officiel',
      technicalLeadLabel: 'Direction Technique',
      responseTimeLabel: 'Délai de Réponse',
      ctaPrivacy: 'Politique de Confidentialité',
      ctaTerms: 'Conditions d’Utilisation',
      ctaContact: 'Contact Direct'
    },
    privacy: {
      lastUpdatedPrefix: 'Dernière mise à jour :',
      introParagraph: (brand, domain, loc) =>
        `Chez ${brand} (${domain}), opéré depuis ${loc}, nous respectons votre vie privée et nous conformons aux principes applicables de protection des données et aux normes internationales de transparence numérique.`,
      web3formsRelayParagraph:
        'Lorsque vous utilisez volontairement notre formulaire de Contact Direct, les champs saisis (nom, e-mail, motif, objet et message) sont transmis via un relais chiffré par Web3Forms uniquement pour acheminer votre demande vers notre boîte de réception et vous répondre.',
      pwaCacheParagraph:
        'De plus, en tant que Progressive Web App (PWA), votre navigateur peut mettre en cache des ressources d’interface statiques (HTML, CSS, scripts et icônes) via un Service Worker pour un chargement instantané et une disponibilité hors ligne, sans transmettre vos paramètres personnels.',
      adsSectionTitle: '4. Publicité Tierce, Google AdSense & Cookies',
      adsSectionP1:
        'Pour maintenir Time 941 100 % gratuit et sans abonnement, nous pouvons afficher des annonces diffusées par Google AdSense et mesurer le trafic agrégé via Google Analytics 4 (avec Google Consent Mode v2 le cas échéant). Google et ses partenaires publicitaires peuvent utiliser des cookies ou des identifiants pour diffuser des annonces pertinentes selon vos visites précédentes sur ce site ou d’autres.',
      adsSectionP2: 'Vous pouvez gérer ou désactiver la publicité personnalisée à tout moment via :',
      optOutGoogleAdsSettings: 'Paramètres des annonces Google (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'Mon centre d’annonces Google (myadcenter.google.com)',
      optOutDaa: 'Digital Advertising Alliance (aboutads.info/choices)',
      optOutNai: 'Network Advertising Initiative (thenai.org)',
      optOutEdaa: 'Your Online Choices — EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: 'Vous pouvez également consulter la manière dont Google utilise les données des sites utilisant ses services sur ',
      adsPolicySuffix:
        '. Dans les régions où la loi l’exige (comme l’EEE ou le Royaume-Uni), Google AdSense affiche automatiquement les messages de consentement appropriés.',
      childrenTitle: '5. Protection des Mineurs',
      childrenBody:
        'Time 941 est un utilitaire d’information grand public et ne collecte pas sciemment de données personnelles auprès de mineurs. Si un parent ou tuteur estime qu’un mineur a transmis des données personnelles via le formulaire de contact, il peut en demander la suppression immédiate en écrivant à notre adresse officielle.',
      rightsTitle: '6. Droits des Utilisateurs & Contact',
      rightsBody: (email) =>
        `Vous pouvez exercer vos droits d’accès, de rectification ou d’effacement concernant toute demande envoyée par e-mail en écrivant à ${email} ou via notre page Contact Direct.`,
      section7Prefix: '7.',
      ctaTerms: 'Conditions d’Utilisation',
      ctaAbout: 'À Propos',
      ctaContact: 'Contact Direct'
    },
    contact: {
      heroTitle: 'Contact Direct & Politique de Correction',
      heroSubtitle:
        'Canaux officiels pour demandes techniques, signalements de fuseaux horaires, droits à la vie privée et contact éditorial.',
      section1Title: '1. Coordonnées de Support & Responsable Éditorial',
      officialEmailLabel: 'E-mail Officiel',
      copied: 'Copié',
      copyEmail: 'Copier l’e-mail',
      editorialLeadLabel: 'Responsable Éditorial & Technique',
      responseHoursLabel: 'Horaires de Réponse',
      section2Title: '2. Envoyer une Demande ou un Signalement par E-mail',
      section2Intro: (email) =>
        `Remplissez ce formulaire pour envoyer votre message directement à notre boîte de réception associée (${email}).`,
      nameLabel: 'Nom complet *',
      namePlaceholder: 'Ex. Camille Laurent',
      emailLabel: 'Votre adresse e-mail *',
      emailPlaceholder: 'nom@email.com',
      topicLabel: 'Motif du message *',
      topicSelectPlaceholder: 'Sélectionnez une option',
      topicDst: 'Signalement d’erreur horaire ou DST',
      topicTech: 'Suggestion technique ou amélioration',
      topicBlog: 'Question sur un article du blog',
      topicPrivacy: 'Confidentialité, données ou publicité',
      topicOther: 'Autre sujet',
      subjectLabel: 'Objet *',
      subjectPlaceholder: 'Ex. Vérification de l’heure d’été pour...',
      messageLabel: 'Détails de la demande *',
      messagePlaceholder: 'Décrivez votre demande ou indiquez la ville, l’outil et les détails à vérifier...',
      sending: 'Envoi en cours...',
      sendBtn: 'Envoyer le Message',
      deliveredTo: (email) => `Envoyé à ${email}`,
      privacyConsent:
        'En envoyant ce formulaire, vous acceptez le traitement de votre demande conformément à notre Politique de Confidentialité et la transmission chiffrée via Web3Forms.',
      defaultMailTopic: 'Demande',
      mailFieldName: 'Nom',
      mailFieldEmail: 'E-mail',
      mailFieldTopic: 'Motif',
      web3formsFromName: 'Time 941 Contact Direct',
      mailtoStatus: (email) =>
        `Votre client de messagerie s’est ouvert pour envoyer votre message directement à ${email}. (Une fois l’access_key Web3Forms configuré dans src/config/siteLegal.ts, les messages seront envoyés automatiquement depuis ce formulaire).`,
      successStatus: (email) =>
        `Message envoyé avec succès ! Notre équipe l’a reçu sur ${email} et vous répondra rapidement.`,
      errorStatus: (email) =>
        `Impossible d’envoyer le formulaire pour le moment. Veuillez nous écrire directement à ${email}.`,
      section3Title: '3. Protocole de Vérification et de Correction',
      section3Intro:
        'Lorsque nous recevons un signalement concernant un changement d’heure (DST), un jour férié national ou une divergence astronomique, nous suivons un processus en trois étapes :',
      step1Title: '1. Vérification auprès des sources officielles primaires :',
      step1Desc:
        'Nous validons le changement à partir de la base IANA (tzdb), des références NTP/UTC et des décrets officiels applicables.',
      step2Title: '2. Audit technique des outils et guides :',
      step2Desc:
        'Nous contrôlons le comportement dans l’Horloge Mondiale, la Carte des Fuseaux, le Planificateur de Réunions et les guides éditoriaux.',
      step3Title: '3. Correction et publication :',
      step3Desc: 'Nous déployons le correctif et mettons à jour la date de révision correspondante.',
      ctaPrivacy: 'Politique de Confidentialité',
      ctaTerms: 'Conditions d’Utilisation',
      ctaAbout: 'À Propos'
    },
    blog: {
      heroTitle: 'Intelligence Temporelle & Culture',
      filterCategoryAria: 'Filtrer les articles par catégorie',
      breadcrumbAria: 'Fil d’Ariane',
      blogTitleSuffix: 'Blog Time 941'
    }
  },

  bn: {
    app: {
      homeTitle: 'Time 941 — নিখুঁত, সুন্দর ও সহজ সময়',
      blogListTitle: 'Time 941 ব্লগ — সময় বুদ্ধিমত্তা ও প্রযুক্তি সংস্কৃতি',
      blogPostFallbackTitle: 'ব্লগ — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `${cityName}, ${countryName}-এর সঠিক সময় — Time 941`,
      tabTitles: {
        'world-clock': 'বিশ্ব ঘড়ি — Time 941',
        'compare': 'মিটিং প্ল্যানার — Time 941',
        'tz-map': 'বিশ্ব সময় অঞ্চল মানচিত্র — Time 941',
        'tz-converter': 'সময় অঞ্চল কনভার্টার (EST, PST, CET, UTC) — Time 941',
        'city-diff': 'শহর থেকে শহরের সময়ের পার্থক্য — Time 941',
        'dst': 'দিবালোক সংরক্ষণ সময় (DST) কাউন্টডাউন — Time 941',
        'unix': 'Unix টাইমস্ট্যাম্প ও Epoch কনভার্টার — Time 941',
        'date-calc': 'তারিখ ও কর্মদিবস ক্যালকুলেটর — Time 941',
        'calendar': 'ক্যালেন্ডার ও সরকারি ছুটি — Time 941',
        'age': 'নিখুঁত বয়স ক্যালকুলেটর — Time 941',
        'sun-moon': 'সূর্যোদয়, গোল্ডেন আওয়ার ও চন্দ্রকলা — Time 941',
        'stopwatch': 'স্টপওয়াচ — Time 941',
        'timer': 'টাইমার — Time 941',
        'alarm': 'অ্যালার্ম — Time 941',
        'about': 'Time 941 সম্পর্কে',
        'privacy': 'গোপনীয়তা নীতি — Time 941',
        'terms': 'শর্তাবলী — Time 941',
        'contact': 'সরাসরি যোগাযোগ — Time 941'
      },
      alarmAlertAria: 'সক্রিয় অ্যালার্ম সতর্কতা',
      alarmDefaultLabel: 'অ্যালার্ম',
      dismissAlarm: 'বন্ধ করুন',
      pinCityModalTitle: 'হোমে একটি শহর পিন করুন',
      addWorldClockCityModalTitle: 'বিশ্ব ঘড়িতে শহর যোগ করুন',
      loadingAria: 'ভিউ লোড হচ্ছে'
    },
    header: {
      brandHomeAria: 'Time 941 — হোমে যান',
      mainNavAria: 'প্রধান নেভিগেশন',
      sectionTimeZonesDev: 'সময় অঞ্চল ও ডেভ',
      sectionDatesAstro: 'তারিখ ও জ্যোতির্বিজ্ঞান',
      tzMap: 'সময় অঞ্চল মানচিত্র',
      tzConverter: 'সময় অঞ্চল কনভার্টার (EST/CET)',
      tzConverterShort: 'সময় অঞ্চল কনভার্টার',
      cityDiff: 'শহরের সময়ের পার্থক্য',
      dstChange: 'DST সময় পরিবর্তন',
      dateCalc: 'তারিখ ও কর্মদিবস',
      calendarHolidays: 'ক্যালেন্ডার ও ছুটি',
      ageCalc: 'বয়স ক্যালকুলেটর',
      sunMoon: 'সূর্য ও চন্দ্রকলা',
      termsConditions: 'শর্তাবলী',
      directContact: 'সরাসরি যোগাযোগ',
      searchCity: 'শহর খুঁজুন',
      switchTo12hAria: '১২-ঘণ্টার ফরম্যাটে যান',
      switchTo24hAria: '২৪-ঘণ্টার ফরম্যাটে যান',
      active24hTitle: '২৪-ঘণ্টার ফরম্যাট সক্রিয়',
      active12hTitle: '১২-ঘণ্টার ফরম্যাট সক্রিয়',
      enableLightModeAria: 'লাইট মোড চালু করুন',
      enableDarkModeAria: 'ডার্ক মোড চালু করুন',
      lightModeTitle: 'লাইট মোড',
      darkModeTitle: 'ডার্ক মোড',
      changeLanguageAria: 'ভাষা নির্বাচন করুন',
      openMenuAria: 'মেনু খুলুন',
      closeMenuAria: 'মেনু বন্ধ করুন'
    },
    footer: {
      homeAria: 'Time 941 — হোম',
      contactPrefix: 'যোগাযোগ: ',
      tzMap: 'সময় অঞ্চল মানচিত্র',
      tzConverter: 'সময় অঞ্চল কনভার্টার',
      cityDiff: 'শহরের সময়ের পার্থক্য',
      dstChange: 'DST সময় পরিবর্তন',
      unixConverter: 'Unix / Epoch কনভার্টার',
      dateCalc: 'তারিখ ও কর্মদিবস',
      calendarHolidays: 'ক্যালেন্ডার ও ছুটি',
      ageCalc: 'নিখুঁত বয়স ক্যালকুলেটর',
      sunMoon: 'সূর্য ও চন্দ্রকলা',
      termsConditions: 'শর্তাবলী',
      directContact: 'সরাসরি যোগাযোগ',
      disclaimer:
        'দায়মুক্তি: Time 941 তথ্যমূলক ও শিক্ষামূলক সময়-সংক্রান্ত উদ্দেশ্যে নির্মিত একটি স্বাধীন প্রযুক্তিগত প্ল্যাটফর্ম। এটি IANA, BIPM, NIST, Apple Inc. বা কোনো সরকারি সংস্থার সাথে যুক্ত নয়।',
      allRightsReserved: 'সর্বস্বত্ব সংরক্ষিত',
      precisionWorldTime: 'নির্ভুল বিশ্ব সময়'
    },
    hero: {
      primaryClockAria: 'প্রধান ঘড়ি',
      compare: 'তুলনা করুন',
      deskModeTitle: 'ডেস্ক ক্লক মোড (F)',
      openDeskModeAria: 'ডেস্ক ক্লক মোড খুলুন',
      weekLabel: (n) => `সপ্তাহ ${n}`,
      savedCitiesAria: 'সংরক্ষিত শহরসমূহ',
      removeCityAria: (city) => `${city} সরান`,
      pinCity: 'শহর পিন করুন',
      ambientDeskClockAria: 'অ্যাম্বিয়েন্ট ডেস্ক ক্লক',
      exitDeskModeAria: 'ডেস্ক ক্লক মোড থেকে বের হন'
    },
    searchModal: {
      clearSearchAria: 'অনুসন্ধান মুছুন',
      closeSearchAria: 'অনুসন্ধান বন্ধ করুন',
      navigate: 'নেভিগেট',
      select: 'নির্বাচন',
      citiesCount: (n) => `${n}টি শহর`
    },
    worldClock: {
      comparingAgainst: (city) => `${city}-এর সাথে তুলনা`,
      addCity: 'শহর যোগ করুন',
      focusCityAria: (city) => `${city} দেখুন`,
      setPrimaryClockTitle: 'প্রধান ঘড়ি হিসেবে সেট করুন',
      removeCityAria: (city) => `${city} সরান`
    },
    globe: {
      ariaLabel: 'ইন্টারেক্টিভ সৌর পৃথিবী গ্লোব',
      solarTerminator: 'রিয়েল-টাইম সৌর সীমারেখা',
      stop24h: '২৪ ঘণ্টা থামান',
      simulate24h: '২৪ ঘণ্টা সিমুলেট করুন'
    },
    meridian: {
      sectionAria: 'বিশ্ব মধ্যরেখা সূচি',
      title: 'বিশ্ব মধ্যরেখা',
      filterByRegionAria: 'অঞ্চল অনুযায়ী ফিল্টার করুন',
      regions: {
        all: 'বিশেষ',
        americas: 'আমেরিকা',
        europe: 'ইউরোপ',
        asia: 'এশিয়া-প্যাসিফিক',
        mea: 'মধ্যপ্রাচ্য ও আফ্রিকা'
      }
    },
    cityInfo: {
      dstActive: 'DST সক্রিয়',
      dstStandard: 'মানক সময়',
      noDst: 'DST নেই',
      telemetryForAria: (city) => `${city}-এর টেলিমেট্রি`,
      offsetDst: 'অফসেট / DST',
      planMeeting: 'মিটিং পরিকল্পনা'
    },
    errorBoundary: {
      heading: 'এই দৃশ্যটি রেন্ডার করার সময় একটি ত্রুটি ঘটেছে।',
      description: 'ঘড়িটি রিসেট করতে পৃষ্ঠাটি পুনরায় লোড করুন।',
      reloadBtn: 'Time 941 পুনরায় লোড করুন'
    },
    about: {
      cardExecLabel: 'কার্যকারিতা',
      cardExecValue: '১০০% ক্লায়েন্ট-সাইড',
      cardExecDesc: 'সমস্ত সময়ের গণনা ও পছন্দ কোনো অ্যাকাউন্ট ছাড়াই সরাসরি আপনার ব্রাউজারে চলে।',
      cardAccessLabel: 'প্রবেশাধিকার',
      cardAccessValue: 'সর্বদা বিনামূল্যে',
      cardAccessDesc: 'সকল সময়ের টুল ও সম্পাদকীয় গাইড কোনো সাবস্ক্রিপশন ছাড়াই সবার জন্য উন্মুক্ত।',
      cardPrecisionLabel: 'নির্ভুলতা',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: 'যাচাইকৃত জ্যোতির্বিজ্ঞান সমীকরণের সাথে রেফারেন্স পারমাণবিক ঘড়ির সিঙ্ক।',
      sourcesTitle: 'প্রাথমিক সরকারি উৎস ও উন্মুক্ত সংশোধন নীতি',
      sourcesP1:
        'সময় অঞ্চল রূপান্তর, দিবালোক সংরক্ষণ সময় (DST) নিয়ম এবং সৌর গণনায় প্রযুক্তিগত নির্ভুলতা নিশ্চিত করতে আমরা স্বীকৃত আন্তর্জাতিক মানদণ্ডের সাথে তথ্য যাচাই করি: IANA Time Zone Database (iana.org/time-zones), NTP/UTC রেফারেন্স সার্ভার এবং প্রমিত জ্যোতির্বিজ্ঞান অ্যালগরিদম।',
      sourcesP2: (email) =>
        `আমরা একটি উন্মুক্ত সংশোধন নীতি বজায় রাখি: আপনি যদি কোনো সাম্প্রতিক সময় অঞ্চল পরিবর্তন বা কোনো শহর কিংবা টুলে অসঙ্গতি লক্ষ্য করেন, তবে সরাসরি যোগাযোগ পৃষ্ঠার মাধ্যমে অথবা ${email} ঠিকানায় ইমেইল করে জানাতে পারেন।`,
      editorialTitle: 'সম্পাদকীয় নীতি ও স্থায়িত্ব (Google AdSense)',
      editorialP1:
        'আমাদের সম্পাদকীয় ও প্রকৌশল দল তিনটি নীতির অধীনে প্রতিটি গাইড পর্যালোচনা করে: বর্তমান সরকারি উৎসের সাথে যাচাই, প্রতিটি টুলের গাণিতিক পরীক্ষণ এবং সবার জন্য সহজবোধ্য ব্যাখ্যা।',
      editorialP2:
        'Time 941 Google AdSense দ্বারা পরিচালিত ডিজিটাল বিজ্ঞাপনের মাধ্যমে পরিচালিত হয় এবং বিজ্ঞাপনের স্থান ও আমাদের টুলের প্রযুক্তিগত নির্ভুলতা বা সম্পাদকীয় স্বাধীনতার মধ্যে কঠোর পৃথকীকরণ বজায় রাখে।',
      contactSectionTitle: 'আমাদের সাথে সরাসরি যোগাযোগ করুন',
      officialEmailLabel: 'অফিশিয়াল ইমেইল',
      technicalLeadLabel: 'প্রযুক্তিগত নেতৃত্ব',
      responseTimeLabel: 'উত্তরের সময়',
      ctaPrivacy: 'গোপনীয়তা নীতি',
      ctaTerms: 'শর্তাবলী',
      ctaContact: 'সরাসরি যোগাযোগ'
    },
    privacy: {
      lastUpdatedPrefix: 'সর্বশেষ হালনাগাদ:',
      introParagraph: (brand, domain, loc) =>
        `${loc} থেকে পরিচালিত ${brand} (${domain})-এ আমরা আপনার গোপনীয়তাকে সম্মান করি এবং প্রযোজ্য ডেটা সুরক্ষা নীতি ও আন্তর্জাতিক ডিজিটাল স্বচ্ছতার মানদণ্ড মেনে চলি।`,
      web3formsRelayParagraph:
        'আপনি যখন স্বেচ্ছায় আমাদের সরাসরি যোগাযোগ ফর্ম ব্যবহার করেন, তখন আপনার জমা দেওয়া তথ্য (নাম, ইমেইল, বিষয়বস্তু, শিরোনাম এবং বার্তা) কেবল আমাদের ইনবক্সে আপনার প্রশ্ন পৌঁছে দিতে এবং আপনাকে উত্তর দিতে Web3Forms-এর মাধ্যমে এনক্রিপ্টেড রিলে হয়ে প্রেরিত হয়।',
      pwaCacheParagraph:
        'উপরন্তু, একটি Progressive Web App (PWA) হিসেবে, আপনার ব্যক্তিগত সেটিংস প্রেরণ না করেই তাৎক্ষণিক লোডিং এবং অফলাইন ব্যবহারের সুবিধার্থে আপনার ব্রাউজার Service Worker-এর মাধ্যমে স্ট্যাটিক ইন্টারফেস ফাইল (HTML, CSS, স্ক্রিপ্ট ও আইকন) ক্যাশ করতে পারে।',
      adsSectionTitle: '৪. তৃতীয়-পক্ষের বিজ্ঞাপন, Google AdSense ও কুকিজ',
      adsSectionP1:
        'কোনো সাবস্ক্রিপশন ছাড়াই Time 941 ১০০% বিনামূল্যে রাখতে, আমরা Google AdSense দ্বারা পরিবেশিত বিজ্ঞাপন প্রদর্শন করতে পারি এবং Google Analytics 4 (প্রযোজ্য ক্ষেত্রে Google Consent Mode v2 সহ)-এর মাধ্যমে সামগ্রিক ট্র্যাফিক পরিমাপ করতে পারি। এই বা অন্যান্য ওয়েবসাইটে আপনার পূর্ববর্তী ভিজিটের ওপর ভিত্তি করে প্রাসঙ্গিক বিজ্ঞাপন দেখাতে Google এবং তার বিজ্ঞাপন অংশীদাররা কুকিজ বা শনাক্তকারী ব্যবহার করতে পারে।',
      adsSectionP2: 'আপনি যেকোনো সময় ব্যক্তিগতকৃত বিজ্ঞাপন পরিচালনা বা বন্ধ করতে পারেন:',
      optOutGoogleAdsSettings: 'Google বিজ্ঞাপন সেটিংস (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'Google আমার বিজ্ঞাপন কেন্দ্র (myadcenter.google.com)',
      optOutDaa: 'ডিজিটাল অ্যাডভার্টাইজিং অ্যালায়েন্স — DAA (aboutads.info/choices)',
      optOutNai: 'নেটওয়ার্ক অ্যাডভার্টাইজিং ইনিশিয়েটিভ — NAI (thenai.org)',
      optOutEdaa: 'ইয়োর অনলাইন চয়েসেস — EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: 'Google তার পরিষেবা ব্যবহারকারী সাইটগুলোর ডেটা কীভাবে ব্যবহার করে তা এখানে দেখতে পারেন: ',
      adsPolicySuffix:
        '। যেখানে আইনগতভাবে প্রয়োজন (যেমন EEA বা যুক্তরাজ্য), সেখানে Google AdSense স্বয়ংক্রিয়ভাবে উপযুক্ত সম্মতি বার্তা প্রদর্শন করে।',
      childrenTitle: '৫. শিশুদের গোপনীয়তা',
      childrenBody:
        'Time 941 একটি সাধারণ-উদ্দেশ্যমূলক তথ্যমূলক টুল এবং সজ্ঞানে অপ্রাপ্তবয়স্কদের ব্যক্তিগত তথ্য সংগ্রহ করে না। কোনো অভিভাবক যদি মনে করেন যে কোনো অপ্রাপ্তবয়স্ক যোগাযোগ ফর্মের মাধ্যমে ব্যক্তিগত তথ্য পাঠিয়েছে, তবে আমাদের অফিশিয়াল ঠিকানায় ইমেইল করে তাৎক্ষণিক মুছে ফেলার অনুরোধ করতে পারেন।',
      rightsTitle: '৬. ব্যবহারকারীর অধিকার ও ডেটা নিয়ন্ত্রকের যোগাযোগ',
      rightsBody: (email) =>
        `ইমেইলের মাধ্যমে পাঠানো যেকোনো অনুসন্ধানের বিষয়ে আপনি ${email} ঠিকানায় লিখে অথবা আমাদের সরাসরি যোগাযোগ পৃষ্ঠার মাধ্যমে তথ্য প্রাপ্তি, সংশোধন বা মুছে ফেলার অধিকার প্রয়োগ করতে পারেন।`,
      section7Prefix: '৭.',
      ctaTerms: 'শর্তাবলী',
      ctaAbout: 'আমাদের সম্পর্কে',
      ctaContact: 'সরাসরি যোগাযোগ'
    },
    contact: {
      heroTitle: 'সরাসরি যোগাযোগ ও তথ্য সংশোধন নীতি',
      heroSubtitle:
        'প্রযুক্তিগত জিজ্ঞাসা, সময় অঞ্চলের অসঙ্গতি প্রতিবেদন, গোপনীয়তা অনুরোধ ও সম্পাদকীয় যোগাযোগের অফিশিয়াল মাধ্যম।',
      section1Title: '১. সহায়তা ও সম্পাদকীয় যোগাযোগের বিবরণ',
      officialEmailLabel: 'অফিশিয়াল ইমেইল',
      copied: 'কপি হয়েছে',
      copyEmail: 'ইমেইল কপি করুন',
      editorialLeadLabel: 'সম্পাদকীয় ও প্রযুক্তিগত প্রধান',
      responseHoursLabel: 'উত্তরের সময়সূচী',
      section2Title: '২. ইমেইলের মাধ্যমে জিজ্ঞাসা বা প্রতিবেদন পাঠান',
      section2Intro: (email) => `সরাসরি আমাদের সংশ্লিষ্ট ইনবক্সে (${email}) আপনার বার্তা পাঠাতে এই ফর্মটি পূরণ করুন।`,
      nameLabel: 'পূর্ণ নাম *',
      namePlaceholder: 'যেমন: তানভীর আহমেদ',
      emailLabel: 'আপনার ইমেইল ঠিকানা *',
      emailPlaceholder: 'name@email.com',
      topicLabel: 'বার্তার কারণ *',
      topicSelectPlaceholder: 'একটি বিকল্প নির্বাচন করুন',
      topicDst: 'সময় অঞ্চল বা DST ত্রুটির প্রতিবেদন',
      topicTech: 'প্রযুক্তিগত পরামর্শ বা উন্নতি',
      topicBlog: 'ব্লগ নিবন্ধ সম্পর্কিত জিজ্ঞাসা',
      topicPrivacy: 'গোপনীয়তা, ডেটা বা বিজ্ঞাপন',
      topicOther: 'অন্যান্য বিষয়',
      subjectLabel: 'বিষয় *',
      subjectPlaceholder: 'যেমন: কোনো অঞ্চলের DST নিয়ম যাচাই...',
      messageLabel: 'বার্তার বিবরণ *',
      messagePlaceholder: 'আপনার জিজ্ঞাসা বর্ণনা করুন অথবা কোন শহর, টুল ও তথ্য পর্যালোচনা করতে হবে তা উল্লেখ করুন...',
      sending: 'পাঠানো হচ্ছে...',
      sendBtn: 'বার্তা পাঠান',
      deliveredTo: (email) => `${email}-এ পাঠানো হবে`,
      privacyConsent:
        'এই ফর্মটি জমা দিয়ে আপনি আমাদের গোপনীয়তা নীতির অধীনে আপনার জিজ্ঞাসার প্রক্রিয়াকরণ এবং Web3Forms-এর মাধ্যমে এনক্রিপ্টেড রিলেতে সম্মত হচ্ছেন।',
      defaultMailTopic: 'জিজ্ঞাসা',
      mailFieldName: 'নাম',
      mailFieldEmail: 'ইমেইল',
      mailFieldTopic: 'বিষয়',
      web3formsFromName: 'Time 941 সরাসরি যোগাযোগ',
      mailtoStatus: (email) =>
        `সরাসরি ${email}-এ আপনার বার্তা পাঠাতে আপনার ইমেইল ক্লায়েন্ট খোলা হয়েছে। (src/config/siteLegal.ts-এ Web3Forms access_key সেট করলে এই ফর্ম থেকেই স্বয়ংক্রিয়ভাবে বার্তা পাঠানো যাবে)।`,
      successStatus: (email) =>
        `বার্তা সফলভাবে পাঠানো হয়েছে! আমাদের দল এটি ${email}-এ পেয়েছে এবং শীঘ্রই উত্তর দেবে।`,
      errorStatus: (email) =>
        `এই মুহূর্তে ফর্মটি জমা দেওয়া যায়নি। অনুগ্রহ করে সরাসরি ${email}-এ ইমেইল করুন।`,
      section3Title: '৩. যাচাইকরণ ও সংশোধন প্রোটোকল',
      section3Intro:
        'দিবালোক সংরক্ষণ সময় (DST) পরিবর্তন, সরকারি ছুটি বা জ্যোতির্বিজ্ঞান-সংক্রান্ত কোনো অসঙ্গতির প্রতিবেদন পেলে আমরা তিন-ধাপের যাচাইকরণ প্রক্রিয়া অনুসরণ করি:',
      step1Title: '১. প্রাথমিক সরকারি উৎসের সাথে মিলিয়ে দেখা:',
      step1Desc: 'আমরা IANA Time Zone Database (tzdb), NTP/UTC রেফারেন্স এবং প্রযোজ্য সরকারি নির্দেশিকার সাথে পরিবর্তনটি যাচাই করি।',
      step2Title: '২. টুল ও গাইডে প্রযুক্তিগত নিরীক্ষা:',
      step2Desc: 'আমরা বিশ্ব ঘড়ি, সময় অঞ্চল মানচিত্র, মিটিং প্ল্যানার এবং সম্পাদকীয় গাইডে কার্যকারিতা পরীক্ষা করি।',
      step3Title: '৩. সংশোধন ও প্রকাশ:',
      step3Desc: 'আমরা সংশোধনটি প্রকাশ করি এবং সংশ্লিষ্ট হালনাগাদের তারিখ আপডেট করি।',
      ctaPrivacy: 'গোপনীয়তা নীতি',
      ctaTerms: 'শর্তাবলী',
      ctaAbout: 'আমাদের সম্পর্কে'
    },
    blog: {
      heroTitle: 'সময় বুদ্ধিমত্তা ও সংস্কৃতি',
      filterCategoryAria: 'বিভাগ অনুযায়ী নিবন্ধ ফিল্টার করুন',
      breadcrumbAria: 'ব্রেডক্রাম্ব নেভিগেশন',
      blogTitleSuffix: 'Time 941 ব্লগ'
    }
  },

  pt: {
    app: {
      homeTitle: 'Time 941 — Hora exata, bela e simples',
      blogListTitle: 'Blog Time 941 — Inteligência Temporal & Cultura Tech',
      blogPostFallbackTitle: 'Blog — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `Hora exata em ${cityName}, ${countryName} — Time 941`,
      tabTitles: {
        'world-clock': 'Relógio Mundial — Time 941',
        'compare': 'Planejador de Reuniões — Time 941',
        'tz-map': 'Mapa de Fusos Horários — Time 941',
        'tz-converter': 'Conversor de Fusos Horários (EST, PST, CET, UTC) — Time 941',
        'city-diff': 'Diferença de Horário entre Cidades — Time 941',
        'dst': 'Detector de Horário de Verão (DST) — Time 941',
        'unix': 'Conversor Unix Timestamp / Epoch — Time 941',
        'date-calc': 'Calculadora de Datas e Dias Úteis — Time 941',
        'calendar': 'Calendário e Feriados Oficiais — Time 941',
        'age': 'Calculadora de Idade Exata — Time 941',
        'sun-moon': 'Nascer do Sol, Hora Dourada e Fases da Lua — Time 941',
        'stopwatch': 'Cronômetro — Time 941',
        'timer': 'Temporizador — Time 941',
        'alarm': 'Alarme — Time 941',
        'about': 'Sobre o Time 941',
        'privacy': 'Política de Privacidade — Time 941',
        'terms': 'Termos e Condições — Time 941',
        'contact': 'Contato Direto — Time 941'
      },
      alarmAlertAria: 'Alerta de alarme ativo',
      alarmDefaultLabel: 'Alarme',
      dismissAlarm: 'Desativar',
      pinCityModalTitle: 'Fixar cidade no início',
      addWorldClockCityModalTitle: 'Adicionar cidade ao Relógio Mundial',
      loadingAria: 'Carregando visualização'
    },
    header: {
      brandHomeAria: 'Time 941 — Ir para o início',
      mainNavAria: 'Navegação principal',
      sectionTimeZonesDev: 'Fusos e Dev',
      sectionDatesAstro: 'Datas e Astronomia',
      tzMap: 'Mapa de Fusos',
      tzConverter: 'Conversor (EST/CET)',
      tzConverterShort: 'Conversor (EST/CET)',
      cityDiff: 'Diferença entre Cidades',
      dstChange: 'Mudança de Horário (DST)',
      dateCalc: 'Datas e Dias Úteis',
      calendarHolidays: 'Calendário e Feriados',
      ageCalc: 'Calculadora de Idade',
      sunMoon: 'Sol e Fases da Lua',
      termsConditions: 'Termos e Condições',
      directContact: 'Contato Direto',
      searchCity: 'Buscar cidade',
      switchTo12hAria: 'Alternar para formato 12 horas',
      switchTo24hAria: 'Alternar para formato 24 horas',
      active24hTitle: 'Formato 24H ativo',
      active12hTitle: 'Formato 12H ativo',
      enableLightModeAria: 'Ativar modo claro',
      enableDarkModeAria: 'Ativar modo escuro',
      lightModeTitle: 'Modo claro',
      darkModeTitle: 'Modo escuro',
      changeLanguageAria: 'Selecionar idioma',
      openMenuAria: 'Abrir menu',
      closeMenuAria: 'Fechar menu'
    },
    footer: {
      homeAria: 'Time 941 — Início',
      contactPrefix: 'Contato: ',
      tzMap: 'Mapa de Fusos Horários',
      tzConverter: 'Conversor de Fusos',
      cityDiff: 'Diferença entre Cidades',
      dstChange: 'Mudança de Horário (DST)',
      unixConverter: 'Conversor Unix / Epoch',
      dateCalc: 'Datas e Dias Úteis',
      calendarHolidays: 'Calendário e Feriados',
      ageCalc: 'Calculadora de Idade Exata',
      sunMoon: 'Sol e Fases da Lua',
      termsConditions: 'Termos e Condições',
      directContact: 'Contato Direto',
      disclaimer:
        'Aviso Legal: O Time 941 é uma plataforma tecnológica independente com fins informativos e educativos. Não possui vínculo oficial com IANA, BIPM, NIST, Apple Inc. ou qualquer órgão governamental.',
      allRightsReserved: 'Todos os direitos reservados',
      precisionWorldTime: 'Hora Mundial de Precisão'
    },
    hero: {
      primaryClockAria: 'Relógio principal',
      compare: 'Comparar',
      deskModeTitle: 'Modo Relógio de Mesa (F)',
      openDeskModeAria: 'Abrir Modo Relógio de Mesa',
      weekLabel: (n) => `Semana ${n}`,
      savedCitiesAria: 'Cidades salvas',
      removeCityAria: (city) => `Remover ${city}`,
      pinCity: 'Fixar cidade',
      ambientDeskClockAria: 'Relógio de mesa ambiente',
      exitDeskModeAria: 'Sair do Modo Relógio de Mesa'
    },
    searchModal: {
      clearSearchAria: 'Limpar busca',
      closeSearchAria: 'Fechar busca',
      navigate: 'navegar',
      select: 'selecionar',
      citiesCount: (n) => `${n} ${n === 1 ? 'cidade' : 'cidades'}`
    },
    worldClock: {
      comparingAgainst: (city) => `Comparando com ${city}`,
      addCity: 'Adicionar cidade',
      focusCityAria: (city) => `Focar ${city}`,
      setPrimaryClockTitle: 'Definir como relógio principal',
      removeCityAria: (city) => `Remover ${city}`
    },
    globe: {
      ariaLabel: 'Globo Terrestre Solar Interativo',
      solarTerminator: 'Terminador solar em tempo real',
      stop24h: 'Parar 24h',
      simulate24h: 'Simular 24h'
    },
    meridian: {
      sectionAria: 'Índice de Meridianos Mundiais',
      title: 'Meridianos do Mundo',
      filterByRegionAria: 'Filtrar por região',
      regions: {
        all: 'Destaques',
        americas: 'Américas',
        europe: 'Europa',
        asia: 'Ásia-Pacífico',
        mea: 'MEA'
      }
    },
    cityInfo: {
      dstActive: 'DST ativo',
      dstStandard: 'Padrão',
      noDst: 'Sem DST',
      telemetryForAria: (city) => `Telemetria de ${city}`,
      offsetDst: 'Fuso / DST',
      planMeeting: 'Planejar reunião'
    },
    errorBoundary: {
      heading: 'Algo deu errado ao renderizar esta visualização.',
      description: 'Recarregue a página para redefinir o relógio.',
      reloadBtn: 'Recarregar Time 941'
    },
    about: {
      cardExecLabel: 'Execução',
      cardExecValue: '100% no Navegador',
      cardExecDesc: 'Cálculos de horário e preferências rodam localmente no seu navegador, sem contas.',
      cardAccessLabel: 'Acesso',
      cardAccessValue: 'Sempre Gratuito',
      cardAccessDesc: 'Todas as ferramentas e guias editoriais abertos ao público sem assinaturas.',
      cardPrecisionLabel: 'Precisão',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: 'Sincronização atômica de referência combinada a equações astronômicas verificadas.',
      sourcesTitle: 'Fontes Oficiais Primárias e Política de Correção Aberta',
      sourcesP1:
        'Para garantir rigor técnico nas conversões de fusos horários, regras de horário de verão (DST) e efemérides solares, confrontamos nossos dados com referências internacionais reconhecidas: a base IANA Time Zone Database (iana.org/time-zones), servidores de referência NTP/UTC e algoritmos astronômicos padrão.',
      sourcesP2: (email) =>
        `Mantemos uma política de correção aberta: se você notar uma mudança recente de fuso horário ou qualquer discrepância em uma cidade ou ferramenta, pode reportar pela nossa página de Contato Direto ou enviando um e-mail para ${email}.`,
      editorialTitle: 'Política Editorial e Sustentabilidade (Google AdSense)',
      editorialP1:
        'Nossa equipe editorial e de engenharia revisa cada guia sob três princípios: verificação em fontes oficiais vigentes, validação matemática de cada ferramenta e explicações claras.',
      editorialP2:
        'O Time 941 se sustenta por meio de publicidade digital gerenciada via Google AdSense, mantendo separação estrita entre os espaços publicitários e a precisão técnica ou independência editorial das ferramentas.',
      contactSectionTitle: 'Entre em Contato Diretamente',
      officialEmailLabel: 'E-mail Oficial',
      technicalLeadLabel: 'Responsável Técnico',
      responseTimeLabel: 'Tempo de Resposta',
      ctaPrivacy: 'Política de Privacidade',
      ctaTerms: 'Termos e Condições',
      ctaContact: 'Contato Direto'
    },
    privacy: {
      lastUpdatedPrefix: 'Última atualização:',
      introParagraph: (brand, domain, loc) =>
        `No ${brand} (${domain}), operado a partir de ${loc}, respeitamos a sua privacidade e seguimos os princípios aplicáveis de proteção de dados e os padrões internacionais de transparência digital.`,
      web3formsRelayParagraph:
        'Ao utilizar voluntariamente nosso formulário de Contato Direto, os dados enviados (nome, e-mail, motivo, assunto e mensagem) são transmitidos de forma criptografada via Web3Forms exclusivamente para entregar sua solicitação à nossa caixa de entrada e responder a você.',
      pwaCacheParagraph:
        'Além disso, como Progressive Web App (PWA), seu navegador pode armazenar em cache recursos estáticos de interface (HTML, CSS, scripts e ícones) via Service Worker para carregamento instantâneo e uso offline, sem transmitir suas configurações pessoais.',
      adsSectionTitle: '4. Publicidade de Terceiros, Google AdSense e Cookies',
      adsSectionP1:
        'Para manter o Time 941 100% gratuito e sem assinaturas, podemos exibir anúncios gerenciados pelo Google AdSense e medir o tráfego agregado por meio do Google Analytics 4 (com Google Consent Mode v2 quando aplicável). O Google e seus parceiros de publicidade podem usar cookies ou identificadores para exibir anúncios relevantes com base em visitas anteriores a este ou a outros sites.',
      adsSectionP2: 'Você pode gerenciar ou desativar a publicidade personalizada a qualquer momento em:',
      optOutGoogleAdsSettings: 'Configurações de anúncios do Google (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'Minha Central de Anúncios do Google (myadcenter.google.com)',
      optOutDaa: 'Digital Advertising Alliance (aboutads.info/choices)',
      optOutNai: 'Network Advertising Initiative (thenai.org)',
      optOutEdaa: 'Your Online Choices — EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: 'Você também pode consultar como o Google utiliza dados de sites que usam seus serviços em ',
      adsPolicySuffix:
        '. Em regiões onde a legislação exige (como o EEE ou o Reino Unido), o Google AdSense exibe automaticamente os avisos de consentimento adequados.',
      childrenTitle: '5. Privacidade de Menores',
      childrenBody:
        'O Time 941 é uma ferramenta informativa de uso geral e não coleta intencionalmente dados pessoais de menores de idade. Se um pai, mãe ou responsável acreditar que um menor enviou dados pessoais pelo formulário de contato, poderá solicitar a exclusão imediata escrevendo para nosso e-mail oficial.',
      rightsTitle: '6. Direitos do Usuário e Contato',
      rightsBody: (email) =>
        `Você pode exercer seus direitos de acesso, retificação ou exclusão em relação a qualquer consulta enviada por e-mail escrevendo para ${email} ou por meio da nossa página de Contato Direto.`,
      section7Prefix: '7.',
      ctaTerms: 'Termos e Condições',
      ctaAbout: 'Sobre Nós',
      ctaContact: 'Contato Direto'
    },
    contact: {
      heroTitle: 'Contato Direto e Política de Correções',
      heroSubtitle:
        'Canais oficiais para dúvidas técnicas, relatos de fusos horários, solicitações de privacidade e contato editorial.',
      section1Title: '1. Dados de Atendimento e Responsável Editorial',
      officialEmailLabel: 'E-mail Oficial',
      copied: 'Copiado',
      copyEmail: 'Copiar e-mail',
      editorialLeadLabel: 'Responsável Editorial e Técnico',
      responseHoursLabel: 'Horário de Atendimento',
      section2Title: '2. Enviar Dúvida ou Relato por E-mail',
      section2Intro: (email) =>
        `Preencha este formulário para enviar sua mensagem diretamente para nossa caixa de entrada associada (${email}).`,
      nameLabel: 'Nome completo *',
      namePlaceholder: 'Ex. Mariana Silva',
      emailLabel: 'Seu e-mail *',
      emailPlaceholder: 'nome@email.com',
      topicLabel: 'Motivo da mensagem *',
      topicSelectPlaceholder: 'Selecione uma opção',
      topicDst: 'Relato de erro de fuso horário ou DST',
      topicTech: 'Sugestão técnica ou melhoria',
      topicBlog: 'Dúvida sobre artigo do blog',
      topicPrivacy: 'Privacidade, dados ou publicidade',
      topicOther: 'Outro assunto',
      subjectLabel: 'Assunto *',
      subjectPlaceholder: 'Ex. Verificação de horário de verão em...',
      messageLabel: 'Detalhes da mensagem *',
      messagePlaceholder: 'Descreva sua dúvida ou informe a cidade, ferramenta e detalhes que devemos revisar...',
      sending: 'Enviando...',
      sendBtn: 'Enviar Mensagem',
      deliveredTo: (email) => `Enviado para ${email}`,
      privacyConsent:
        'Ao enviar este formulário, você concorda com o processamento da sua solicitação conforme nossa Política de Privacidade e envio criptografado via Web3Forms.',
      defaultMailTopic: 'Consulta',
      mailFieldName: 'Nome',
      mailFieldEmail: 'E-mail',
      mailFieldTopic: 'Motivo',
      web3formsFromName: 'Time 941 Contato Direto',
      mailtoStatus: (email) =>
        `Seu cliente de e-mail foi aberto para enviar a mensagem diretamente para ${email}. (Quando configurar a access_key do Web3Forms em src/config/siteLegal.ts, as mensagens serão enviadas automaticamente por este formulário).`,
      successStatus: (email) =>
        `Mensagem enviada com sucesso! Nossa equipe a recebeu em ${email} e responderá em breve.`,
      errorStatus: (email) =>
        `Não foi possível enviar o formulário neste momento. Por favor, envie um e-mail diretamente para ${email}.`,
      section3Title: '3. Protocolo de Verificação e Correções',
      section3Intro:
        'Quando recebemos um relato sobre alteração de horário de verão (DST), feriado nacional ou divergência astronômica, seguimos um processo em três etapas:',
      step1Title: '1. Conferência com fontes oficiais primárias:',
      step1Desc:
        'Validamos a alteração na base IANA (tzdb), referências NTP/UTC e decretos oficiais aplicáveis.',
      step2Title: '2. Auditoria técnica em ferramentas e guias:',
      step2Desc:
        'Verificamos o comportamento no Relógio Mundial, Mapa de Fusos Horários, Planejador de Reuniões e guias editoriais.',
      step3Title: '3. Correção e publicação:',
      step3Desc: 'Publicamos o ajuste e atualizamos a respectiva data de revisão.',
      ctaPrivacy: 'Política de Privacidade',
      ctaTerms: 'Termos e Condições',
      ctaAbout: 'Sobre Nós'
    },
    blog: {
      heroTitle: 'Inteligência Temporal e Cultura',
      filterCategoryAria: 'Filtrar artigos por categoria',
      breadcrumbAria: 'Trilha de navegação',
      blogTitleSuffix: 'Blog Time 941'
    }
  },

  ru: {
    app: {
      homeTitle: 'Time 941 — Точное, красивое и простое время',
      blogListTitle: 'Блог Time 941 — Аналитика времени и IT-культура',
      blogPostFallbackTitle: 'Блог — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `Точное время: ${cityName}, ${countryName} — Time 941`,
      tabTitles: {
        'world-clock': 'Мировое время — Time 941',
        'compare': 'Планировщик встреч — Time 941',
        'tz-map': 'Карта часовых поясов мира — Time 941',
        'tz-converter': 'Конвертер часовых поясов (EST, PST, CET, UTC) — Time 941',
        'city-diff': 'Разница во времени между городами — Time 941',
        'dst': 'Трекер перехода на летнее время (DST) — Time 941',
        'unix': 'Конвертер Unix Timestamp / Epoch — Time 941',
        'date-calc': 'Калькулятор дат и рабочих дней — Time 941',
        'calendar': 'Календарь и официальные праздники — Time 941',
        'age': 'Калькулятор точного возраста — Time 941',
        'sun-moon': 'Восход, золотой час и фазы Луны — Time 941',
        'stopwatch': 'Секундомер — Time 941',
        'timer': 'Таймер — Time 941',
        'alarm': 'Будильник — Time 941',
        'about': 'О проекте Time 941',
        'privacy': 'Политика конфиденциальности — Time 941',
        'terms': 'Условия использования — Time 941',
        'contact': 'Прямая связь — Time 941'
      },
      alarmAlertAria: 'Сигнал активного будильника',
      alarmDefaultLabel: 'Будильник',
      dismissAlarm: 'Выключить',
      pinCityModalTitle: 'Закрепить город на главной',
      addWorldClockCityModalTitle: 'Добавить город в Мировое время',
      loadingAria: 'Загрузка раздела'
    },
    header: {
      brandHomeAria: 'Time 941 — На главную',
      mainNavAria: 'Основная навигация',
      sectionTimeZonesDev: 'Часовые пояса и Dev',
      sectionDatesAstro: 'Даты и астрономия',
      tzMap: 'Карта поясов',
      tzConverter: 'Конвертер (EST/CET)',
      tzConverterShort: 'Конвертер (EST/CET)',
      cityDiff: 'Разница городов',
      dstChange: 'Перевод часов (DST)',
      dateCalc: 'Даты и рабочие дни',
      calendarHolidays: 'Календарь и праздники',
      ageCalc: 'Калькулятор возраста',
      sunMoon: 'Солнце и фазы Луны',
      termsConditions: 'Условия использования',
      directContact: 'Прямая связь',
      searchCity: 'Поиск города',
      switchTo12hAria: 'Переключить на 12-часовой формат',
      switchTo24hAria: 'Переключить на 24-часовой формат',
      active24hTitle: 'Активен 24-часовой формат',
      active12hTitle: 'Активен 12-часовой формат',
      enableLightModeAria: 'Включить светлую тему',
      enableDarkModeAria: 'Включить тёмную тему',
      lightModeTitle: 'Светлая тема',
      darkModeTitle: 'Тёмная тема',
      changeLanguageAria: 'Выбрать язык',
      openMenuAria: 'Открыть меню',
      closeMenuAria: 'Закрыть меню'
    },
    footer: {
      homeAria: 'Time 941 — Главная',
      contactPrefix: 'Контакты: ',
      tzMap: 'Карта часовых поясов',
      tzConverter: 'Конвертер часовых поясов',
      cityDiff: 'Разница между городами',
      dstChange: 'Перевод часов (DST)',
      unixConverter: 'Конвертер Unix / Epoch',
      dateCalc: 'Даты и рабочие дни',
      calendarHolidays: 'Календарь и праздники',
      ageCalc: 'Калькулятор точного возраста',
      sunMoon: 'Солнце и фазы Луны',
      termsConditions: 'Условия использования',
      directContact: 'Прямая связь',
      disclaimer:
        'Отказ от ответственности: Time 941 — независимая технологическая платформа для информационных и образовательных целей. Она не аффилирована с IANA, BIPM, NIST, Apple Inc. или какими-либо государственными органами.',
      allRightsReserved: 'Все права защищены',
      precisionWorldTime: 'Точное мировое время'
    },
    hero: {
      primaryClockAria: 'Основные часы',
      compare: 'Сравнить',
      deskModeTitle: 'Настольный режим часов (F)',
      openDeskModeAria: 'Открыть настольный режим часов',
      weekLabel: (n) => `Неделя ${n}`,
      savedCitiesAria: 'Сохранённые города',
      removeCityAria: (city) => `Удалить ${city}`,
      pinCity: 'Закрепить город',
      ambientDeskClockAria: 'Настольные часы',
      exitDeskModeAria: 'Выйти из настольного режима'
    },
    searchModal: {
      clearSearchAria: 'Очистить поиск',
      closeSearchAria: 'Закрыть поиск',
      navigate: 'навигация',
      select: 'выбрать',
      citiesCount: (n) => {
        const mod10 = n % 10;
        const mod100 = n % 100;
        if (mod10 === 1 && mod100 !== 11) return `${n} город`;
        if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} города`;
        return `${n} городов`;
      }
    },
    worldClock: {
      comparingAgainst: (city) => `Сравнение относительно: ${city}`,
      addCity: 'Добавить город',
      focusCityAria: (city) => `Перейти к ${city}`,
      setPrimaryClockTitle: 'Сделать основными часами',
      removeCityAria: (city) => `Удалить ${city}`
    },
    globe: {
      ariaLabel: 'Интерактивный солнечный глобус Земли',
      solarTerminator: 'Солнечный терминатор в реальном времени',
      stop24h: 'Остановить 24 ч',
      simulate24h: 'Симуляция 24 ч'
    },
    meridian: {
      sectionAria: 'Индекс мировых меридианов',
      title: 'Меридианы мира',
      filterByRegionAria: 'Фильтр по региону',
      regions: {
        all: 'Избранные',
        americas: 'Америка',
        europe: 'Европа',
        asia: 'Азия и Океания',
        mea: 'Ближний Восток и Африка'
      }
    },
    cityInfo: {
      dstActive: 'DST активен',
      dstStandard: 'Стандарт',
      noDst: 'Без DST',
      telemetryForAria: (city) => `Телеметрия: ${city}`,
      offsetDst: 'Смещение / DST',
      planMeeting: 'Запланировать'
    },
    errorBoundary: {
      heading: 'Произошла ошибка при отображении этого экрана.',
      description: 'Перезагрузите страницу, чтобы сбросить часы.',
      reloadBtn: 'Перезагрузить Time 941'
    },
    about: {
      cardExecLabel: 'Выполнение',
      cardExecValue: '100% локально',
      cardExecDesc: 'Расчёты времени и настройки выполняются в вашем браузере без учётных записей.',
      cardAccessLabel: 'Доступ',
      cardAccessValue: 'Всегда бесплатно',
      cardAccessDesc: 'Все инструменты времени и редакционные руководства открыты без подписок.',
      cardPrecisionLabel: 'Точность',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: 'Эталонная синхронизация с атомными часами и проверенные астрономические уравнения.',
      sourcesTitle: 'Первичные официальные источники и политика открытых исправлений',
      sourcesP1:
        'Для технической точности конвертации часовых поясов, правил летнего времени (DST) и солнечных эфемерид мы сверяем данные с признанными международными стандартами: IANA Time Zone Database (iana.org/time-zones), эталонными серверами NTP/UTC и стандартными астрономическими алгоритмами.',
      sourcesP2: (email) =>
        `Мы придерживаемся политики открытых исправлений: если вы заметили недавнее изменение часового пояса или неточность в городе или инструменте, сообщите нам через страницу «Прямая связь» или по адресу ${email}.`,
      editorialTitle: 'Редакционная политика и устойчивость (Google AdSense)',
      editorialP1:
        'Наша редакционная и инженерная команда проверяет каждое руководство по трём принципам: сверка с актуальными официальными источниками, математическая проверка каждого инструмента и ясное изложение.',
      editorialP2:
        'Time 941 поддерживается за счёт цифровой рекламы через Google AdSense при строгом разделении рекламных блоков и технической точности или редакционной независимости инструментов.',
      contactSectionTitle: 'Свяжитесь с нами напрямую',
      officialEmailLabel: 'Официальная почта',
      technicalLeadLabel: 'Техническое руководство',
      responseTimeLabel: 'Время ответа',
      ctaPrivacy: 'Политика конфиденциальности',
      ctaTerms: 'Условия использования',
      ctaContact: 'Прямая связь'
    },
    privacy: {
      lastUpdatedPrefix: 'Последнее обновление:',
      introParagraph: (brand, domain, loc) =>
        `На платформе ${brand} (${domain}), управляемой из ${loc}, мы уважаем вашу конфиденциальность и соблюдаем применимые принципы защиты персональных данных и международные стандарты цифровой прозрачности.`,
      web3formsRelayParagraph:
        'При добровольном использовании формы прямой связи введённые данные (имя, электронная почта, причина, тема и сообщение) передаются в зашифрованном виде через Web3Forms исключительно для доставки вашего запроса на наш почтовый ящик и подготовки ответа.',
      pwaCacheParagraph:
        'Кроме того, как Progressive Web App (PWA), ваш браузер может кэшировать статические ресурсы интерфейса (HTML, CSS, скрипты и значки) через Service Worker для мгновенной загрузки и работы офлайн без передачи ваших личных настроек.',
      adsSectionTitle: '4. Сторонняя реклама, Google AdSense и файлы cookie',
      adsSectionP1:
        'Чтобы Time 941 оставался на 100% бесплатным без подписок, мы можем показывать объявления Google AdSense и анализировать агрегированный трафик с помощью Google Analytics 4 (с поддержкой Google Consent Mode v2 там, где это применимо). Google и рекламные партнёры могут использовать cookie или идентификаторы для показа релевантной рекламы на основе ваших предыдущих посещений.',
      adsSectionP2: 'Вы можете в любой момент управлять персонализированной рекламой или отказаться от неё:',
      optOutGoogleAdsSettings: 'Настройки рекламы Google (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'Мой центр рекламы Google (myadcenter.google.com)',
      optOutDaa: 'Digital Advertising Alliance (aboutads.info/choices)',
      optOutNai: 'Network Advertising Initiative (thenai.org)',
      optOutEdaa: 'Your Online Choices — EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: 'Вы также можете узнать, как Google использует данные сайтов, применяющих его сервисы, на странице ',
      adsPolicySuffix:
        '. В регионах, где это требуется законом (например, в ЕЭЗ и Великобритании), Google AdSense автоматически показывает соответствующие запросы согласия.',
      childrenTitle: '5. Конфиденциальность детей',
      childrenBody:
        'Time 941 — информационный сервис общего назначения и намеренно не собирает персональные данные несовершеннолетних. Если родитель или опекун считает, что несовершеннолетний отправил личные данные через форму связи, он может запросить их немедленное удаление, написав на наш официальный адрес.',
      rightsTitle: '6. Права пользователей и контакты',
      rightsBody: (email) =>
        `Вы можете реализовать права на доступ, исправление или удаление данных в отношении любых обращений по электронной почте, написав на ${email} или через нашу страницу «Прямая связь».`,
      section7Prefix: '7.',
      ctaTerms: 'Условия использования',
      ctaAbout: 'О проекте',
      ctaContact: 'Прямая связь'
    },
    contact: {
      heroTitle: 'Прямая связь и политика исправлений',
      heroSubtitle:
        'Официальные каналы для технических вопросов, сообщений о часовых поясах, запросов о конфиденциальности и связи с редакцией.',
      section1Title: '1. Контакты поддержки и редакции',
      officialEmailLabel: 'Официальная почта',
      copied: 'Скопировано',
      copyEmail: 'Копировать почту',
      editorialLeadLabel: 'Редакция и технический руководитель',
      responseHoursLabel: 'Часы ответа',
      section2Title: '2. Отправить вопрос или сообщение на почту',
      section2Intro: (email) =>
        `Заполните эту форму, чтобы отправить сообщение напрямую на наш официальный ящик (${email}).`,
      nameLabel: 'Полное имя *',
      namePlaceholder: 'Например, Алексей Иванов',
      emailLabel: 'Ваш адрес эл. почты *',
      emailPlaceholder: 'name@email.com',
      topicLabel: 'Причина обращения *',
      topicSelectPlaceholder: 'Выберите вариант',
      topicDst: 'Ошибка часового пояса или DST',
      topicTech: 'Техническое предложение или улучшение',
      topicBlog: 'Вопрос по статье блога',
      topicPrivacy: 'Конфиденциальность, данные или реклама',
      topicOther: 'Другой вопрос',
      subjectLabel: 'Тема *',
      subjectPlaceholder: 'Например, проверка правил DST для...',
      messageLabel: 'Подробности сообщения *',
      messagePlaceholder: 'Опишите ваш вопрос или укажите город, инструмент и детали для проверки...',
      sending: 'Отправка...',
      sendBtn: 'Отправить сообщение',
      deliveredTo: (email) => `Будет доставлено на ${email}`,
      privacyConsent:
        'Отправляя эту форму, вы соглашаетесь на обработку вашего обращения в соответствии с Политикой конфиденциальности и зашифрованную передачу через Web3Forms.',
      defaultMailTopic: 'Обращение',
      mailFieldName: 'Имя',
      mailFieldEmail: 'Эл. почта',
      mailFieldTopic: 'Тема обращения',
      web3formsFromName: 'Time 941 Прямая связь',
      mailtoStatus: (email) =>
        `Открыт ваш почтовый клиент для отправки сообщения напрямую на ${email}. (После указания access_key Web3Forms в src/config/siteLegal.ts сообщения будут отправляться автоматически с этой страницы).`,
      successStatus: (email) =>
        `Сообщение успешно отправлено! Наша команда получила его на ${email} и скоро ответит.`,
      errorStatus: (email) =>
        `Сейчас не удалось отправить форму. Пожалуйста, напишите нам напрямую на ${email}.`,
      section3Title: '3. Протокол проверки и исправлений',
      section3Intro:
        'Получив сообщение об изменении летнего времени (DST), государственном празднике или астрономической неточности, мы выполняем трёхэтапную проверку:',
      step1Title: '1. Сверка с первичными официальными источниками:',
      step1Desc:
        'Мы проверяем изменения по базе IANA (tzdb), эталонам NTP/UTC и действующим официальным постановлениям.',
      step2Title: '2. Технический аудит инструментов и руководств:',
      step2Desc:
        'Мы проверяем поведение в Мировом времени, на Карте часовых поясов, в Планировщике встреч и в редакционных материалах.',
      step3Title: '3. Исправление и публикация:',
      step3Desc: 'Мы публикуем исправление и обновляем соответствующую дату пересмотра.',
      ctaPrivacy: 'Политика конфиденциальности',
      ctaTerms: 'Условия использования',
      ctaAbout: 'О проекте'
    },
    blog: {
      heroTitle: 'Аналитика времени и культура',
      filterCategoryAria: 'Фильтровать статьи по категории',
      breadcrumbAria: 'Навигационная цепочка',
      blogTitleSuffix: 'Блог Time 941'
    }
  },

  ja: {
    app: {
      homeTitle: 'Time 941 — 正確で美しく、シンプルな時間',
      blogListTitle: 'Time 941 ブログ — 時間の知性とテックカルチャー',
      blogPostFallbackTitle: 'ブログ — Time 941',
      exactTimeInCityTitle: (cityName, countryName) => `${countryName}・${cityName}の正確な現在時刻 — Time 941`,
      tabTitles: {
        'world-clock': '世界時計 — Time 941',
        'compare': 'ミーティングプランナー — Time 941',
        'tz-map': '世界タイムゾーンマップ — Time 941',
        'tz-converter': 'タイムゾーン変換 (EST, PST, CET, UTC) — Time 941',
        'city-diff': '都市間の時差計算 — Time 941',
        'dst': 'サマータイム (DST) カウントダウン — Time 941',
        'unix': 'Unix タイムスタンプ / Epoch 変換 — Time 941',
        'date-calc': '日付・営業日計算機 — Time 941',
        'calendar': 'カレンダーと祝日 — Time 941',
        'age': '正確な年齢計算機 — Time 941',
        'sun-moon': '日の出・ゴールデンアワー・月齢 — Time 941',
        'stopwatch': 'ストップウォッチ — Time 941',
        'timer': 'タイマー — Time 941',
        'alarm': 'アラーム — Time 941',
        'about': 'Time 941 について',
        'privacy': 'プライバシーポリシー — Time 941',
        'terms': '利用規約 — Time 941',
        'contact': 'お問い合わせ — Time 941'
      },
      alarmAlertAria: 'アラーム鳴動中',
      alarmDefaultLabel: 'アラーム',
      dismissAlarm: '停止',
      pinCityModalTitle: 'ホームに都市をピン留め',
      addWorldClockCityModalTitle: '世界時計に都市を追加',
      loadingAria: 'ビューを読み込み中'
    },
    header: {
      brandHomeAria: 'Time 941 — ホームへ戻る',
      mainNavAria: 'メインナビゲーション',
      sectionTimeZonesDev: 'タイムゾーン & Dev',
      sectionDatesAstro: '日付 & 天文',
      tzMap: 'タイムゾーンマップ',
      tzConverter: '時差変換 (EST/CET)',
      tzConverterShort: '時差変換',
      cityDiff: '都市間の時差',
      dstChange: 'サマータイム (DST)',
      dateCalc: '日付・営業日計算',
      calendarHolidays: 'カレンダー・祝日',
      ageCalc: '年齢計算機',
      sunMoon: '太陽と月齢',
      termsConditions: '利用規約',
      directContact: 'お問い合わせ',
      searchCity: '都市を検索',
      switchTo12hAria: '12時間表示に切り替え',
      switchTo24hAria: '24時間表示に切り替え',
      active24hTitle: '24時間表示が有効',
      active12hTitle: '12時間表示が有効',
      enableLightModeAria: 'ライトモードに切り替え',
      enableDarkModeAria: 'ダークモードに切り替え',
      lightModeTitle: 'ライトモード',
      darkModeTitle: 'ダークモード',
      changeLanguageAria: '言語を選択',
      openMenuAria: 'メニューを開く',
      closeMenuAria: 'メニューを閉じる'
    },
    footer: {
      homeAria: 'Time 941 — ホーム',
      contactPrefix: '連絡先: ',
      tzMap: 'タイムゾーンマップ',
      tzConverter: 'タイムゾーン変換',
      cityDiff: '都市間の時差',
      dstChange: 'サマータイム (DST)',
      unixConverter: 'Unix / Epoch 変換',
      dateCalc: '日付・営業日計算',
      calendarHolidays: 'カレンダーと祝日',
      ageCalc: '正確な年齢計算機',
      sunMoon: '太陽と月齢',
      termsConditions: '利用規約',
      directContact: 'お問い合わせ',
      disclaimer:
        '免責事項：Time 941 は情報提供および教育目的の独立した技術プラットフォームです。IANA、BIPM、NIST、Apple Inc.、およびいかなる政府機関とも公式な提携関係にはありません。',
      allRightsReserved: '無断転載を禁じます',
      precisionWorldTime: '高精度世界時計'
    },
    hero: {
      primaryClockAria: 'メイン時計',
      compare: '比較',
      deskModeTitle: 'デスククロックモード (F)',
      openDeskModeAria: 'デスククロックモードを開く',
      weekLabel: (n) => `第${n}週`,
      savedCitiesAria: '保存済みの都市',
      removeCityAria: (city) => `${city}を削除`,
      pinCity: '都市をピン留め',
      ambientDeskClockAria: 'アンビエントデスククロック',
      exitDeskModeAria: 'デスククロックモードを終了'
    },
    searchModal: {
      clearSearchAria: '検索をクリア',
      closeSearchAria: '検索を閉じる',
      navigate: '移動',
      select: '選択',
      citiesCount: (n) => `${n}都市`
    },
    worldClock: {
      comparingAgainst: (city) => `${city}を基準に比較中`,
      addCity: '都市を追加',
      focusCityAria: (city) => `${city}にフォーカス`,
      setPrimaryClockTitle: 'メイン時計に設定',
      removeCityAria: (city) => `${city}を削除`
    },
    globe: {
      ariaLabel: 'インタラクティブ太陽地球儀',
      solarTerminator: 'リアルタイム昼夜境界線',
      stop24h: '24時間シミュレーション停止',
      simulate24h: '24時間シミュレーション'
    },
    meridian: {
      sectionAria: '世界子午線インデックス',
      title: '世界の子午線',
      filterByRegionAria: '地域で絞り込む',
      regions: {
        all: '注目',
        americas: 'アメリカ大陸',
        europe: 'ヨーロッパ',
        asia: 'アジア太平洋',
        mea: '中東・アフリカ'
      }
    },
    cityInfo: {
      dstActive: 'DST 適用中',
      dstStandard: '標準時',
      noDst: 'DST なし',
      telemetryForAria: (city) => `${city}のテレメトリ`,
      offsetDst: '時差 / DST',
      planMeeting: '会議を計画'
    },
    errorBoundary: {
      heading: 'このビューの描画中にエラーが発生しました。',
      description: 'ページを再読み込みして時計をリセットしてください。',
      reloadBtn: 'Time 941 を再読み込み'
    },
    about: {
      cardExecLabel: '実行環境',
      cardExecValue: '100% クライアント処理',
      cardExecDesc: '時刻計算と設定はアカウント登録不要でお使いのブラウザ内で完結します。',
      cardAccessLabel: '利用料金',
      cardAccessValue: '完全無料',
      cardAccessDesc: 'すべての時間ツールと解説ガイドは課金壁なしで公開されています。',
      cardPrecisionLabel: '精度',
      cardPrecisionValue: 'IANA + NTP (±14 ms)',
      cardPrecisionDesc: '検証済みの天文方程式と参照原子時計同期を組み合わせています。',
      sourcesTitle: '主要な公式情報源とオープン訂正ポリシー',
      sourcesP1:
        'タイムゾーン変換、サマータイム (DST) 規則、太陽暦計算の技術的厳密性を保証するため、IANA Time Zone Database (iana.org/time-zones)、NTP/UTC 参照サーバー、標準的な天文学アルゴリズムといった国際基準と照合しています。',
      sourcesP2: (email) =>
        `オープン訂正ポリシーを採用しています。最近のタイムゾーン変更や都市・ツールの不整合にお気づきの際は、お問い合わせページまたは ${email} までご報告ください。`,
      editorialTitle: '編集方針と持続可能性 (Google AdSense)',
      editorialP1:
        '編集およびエンジニアリングチームは、最新の公式情報源との照合、各ツールの数学的検証、分かりやすい解説の3原則に基づきすべてのガイドを審査しています。',
      editorialP2:
        'Time 941 は Google AdSense を通じたデジタル広告により運営されており、広告枠とツールの技術的精度や編集上の独立性を厳格に分離しています。',
      contactSectionTitle: '直接のお問い合わせ',
      officialEmailLabel: '公式メールアドレス',
      technicalLeadLabel: '技術責任',
      responseTimeLabel: '返信目安',
      ctaPrivacy: 'プライバシーポリシー',
      ctaTerms: '利用規約',
      ctaContact: 'お問い合わせ'
    },
    privacy: {
      lastUpdatedPrefix: '最終更新日：',
      introParagraph: (brand, domain, loc) =>
        `${loc} から運営されている ${brand} (${domain}) は、お客様のプライバシーを尊重し、適用される個人情報保護原則および国際的なデジタル透明性基準を遵守します。`,
      web3formsRelayParagraph:
        'お問い合わせフォームをご自身の意思でご利用いただく場合、入力された情報（お名前、メールアドレス、要件、件名、本文）は、受信トレイへお問い合わせをお届けし返信する目的のみに、Web3Forms の暗号化リレーを通じて送信されます。',
      pwaCacheParagraph:
        'さらに、Progressive Web App (PWA) として、お使いのブラウザは Service Worker 経由で静的なインターフェース資産（HTML、CSS、スクリプト、アイコン）をキャッシュし、個人設定を送信することなく高速読み込みとオフライン動作を実現します。',
      adsSectionTitle: '4. 第三者広告、Google AdSense および Cookie',
      adsSectionP1:
        'Time 941 を登録不要・完全無料で提供し続けるため、Google AdSense による広告配信および Google Analytics 4（該当地域では Google Consent Mode v2 を併用）による集計トラフィック測定を行う場合があります。Google およびその広告パートナーは、本サイトや他サイトへの過去の訪問履歴に基づき適切な広告を表示するため Cookie や識別子を使用することがあります。',
      adsSectionP2: 'パーソナライズ広告はいつでも以下のリンクから管理または無効化できます：',
      optOutGoogleAdsSettings: 'Google 広告設定 (adssettings.google.com)',
      optOutGoogleMyAdCenter: 'Google マイ アド センター (myadcenter.google.com)',
      optOutDaa: 'Digital Advertising Alliance (aboutads.info/choices)',
      optOutNai: 'Network Advertising Initiative (thenai.org)',
      optOutEdaa: 'Your Online Choices — EDAA (youronlinechoices.eu)',
      adsPolicyPrefix: 'Google のサービスを利用するサイトからのデータ利用方法については、',
      adsPolicySuffix:
        ' もご確認いただけます。法的に必要な地域（EEA や英国など）では、Google AdSense が適切な同意メッセージを自動的に表示します。',
      childrenTitle: '5. お子様のプライバシー',
      childrenBody:
        'Time 941 は一般的な情報ユーティリティであり、未成年者から故意に個人情報を収集することはありません。保護者の方が、お子様がお問い合わせフォームから個人情報を送信したとお考えの場合は、公式メールアドレス宛にご連絡いただければ速やかに削除いたします。',
      rightsTitle: '6. ユーザーの権利とデータ管理者への連絡先',
      rightsBody: (email) =>
        `メールで送信されたお問い合わせに関して、${email} 宛てのご連絡またはお問い合わせページを通じて、開示・訂正・削除の権利を行使いただけます。`,
      section7Prefix: '7.',
      ctaTerms: '利用規約',
      ctaAbout: 'Time 941 について',
      ctaContact: 'お問い合わせ'
    },
    contact: {
      heroTitle: 'お問い合わせ・データ訂正ポリシー',
      heroSubtitle:
        '技術的なご質問、タイムゾーンの誤り報告、プライバシーに関するご要望、編集チームへのご連絡用公式窓口です。',
      section1Title: '1. サポートおよび編集窓口情報',
      officialEmailLabel: '公式メールアドレス',
      copied: 'コピーしました',
      copyEmail: 'メールをコピー',
      editorialLeadLabel: '編集・技術責任',
      responseHoursLabel: '対応時間',
      section2Title: '2. メールでお問い合わせ・ご報告を送る',
      section2Intro: (email) => `以下のフォームにご記入いただくと、公式受信トレイ (${email}) へ直接メッセージが送信されます。`,
      nameLabel: 'お名前 *',
      namePlaceholder: '例：山田 太郎',
      emailLabel: 'メールアドレス *',
      emailPlaceholder: 'name@email.com',
      topicLabel: 'お問い合わせ種別 *',
      topicSelectPlaceholder: '選択してください',
      topicDst: 'タイムゾーンまたは DST の誤り報告',
      topicTech: '技術的なご提案・改善要望',
      topicBlog: 'ブログ記事に関するお問い合わせ',
      topicPrivacy: 'プライバシー・データ・広告について',
      topicOther: 'その他',
      subjectLabel: '件名 *',
      subjectPlaceholder: '例：〇〇地域のサマータイム規則について',
      messageLabel: 'お問い合わせ内容 *',
      messagePlaceholder: 'ご質問内容、または確認が必要な都市・ツール・詳細をご記入ください...',
      sending: '送信中...',
      sendBtn: 'メッセージを送信',
      deliveredTo: (email) => `送信先: ${email}`,
      privacyConsent:
        'このフォームを送信することで、プライバシーポリシーに基づくお問い合わせの処理および Web3Forms 経由の暗号化送信に同意したものとみなされます。',
      defaultMailTopic: 'お問い合わせ',
      mailFieldName: 'お名前',
      mailFieldEmail: 'メールアドレス',
      mailFieldTopic: '種別',
      web3formsFromName: 'Time 941 お問い合わせ',
      mailtoStatus: (email) =>
        `${email} へ直接メッセージを送信するためメールソフトを起動しました。（src/config/siteLegal.ts に Web3Forms の access_key を設定すると、このフォームから自動送信されます）。`,
      successStatus: (email) =>
        `メッセージを送信しました！チームは ${email} にて受信しており、追ってご返信いたします。`,
      errorStatus: (email) =>
        `現在フォームを送信できませんでした。お手数ですが ${email} まで直接メールをお送りください。`,
      section3Title: '3. 検証および訂正プロトコル',
      section3Intro:
        'サマータイム (DST) の変更、祝日、天文計算の差異に関するご報告を受け取った際は、以下の3ステップで検証を行います：',
      step1Title: '1. 一次公式ソースとの照合：',
      step1Desc: 'IANA Time Zone Database (tzdb)、NTP/UTC 参照値、および関連する公式法令と照合して変更を確認します。',
      step2Title: '2. ツールおよびガイドの技術監査：',
      step2Desc: '世界時計、タイムゾーンマップ、ミーティングプランナー、および解説ガイド全体の動作を検証します。',
      step3Title: '3. 訂正と公開：',
      step3Desc: '修正内容を反映し、該当する改訂日を更新します。',
      ctaPrivacy: 'プライバシーポリシー',
      ctaTerms: '利用規約',
      ctaAbout: 'Time 941 について'
    },
    blog: {
      heroTitle: '時間の知性とカルチャー',
      filterCategoryAria: 'カテゴリー別に記事を絞り込む',
      breadcrumbAria: 'パンくずリスト',
      blogTitleSuffix: 'Time 941 ブログ'
    }
  }
};
