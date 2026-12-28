import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported, logEvent, Analytics } from 'firebase/analytics';

/**
 * Configuración oficial de Firebase para el proyecto 941 Time Platform (platform-941-app).
 * El measurementId se obtiene automáticamente al habilitar Google Analytics en Firebase Console.
 */
const env = (import.meta as any).env || {};

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || "",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || "platform-941-app.firebaseapp.com",
  projectId: env.VITE_FIREBASE_PROJECT_ID || "platform-941-app",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || "platform-941-app.firebasestorage.app",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1018514208706",
  appId: env.VITE_FIREBASE_APP_ID || "1:1018514208706:web:c6f6d07b9905e31746885b",
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID || "G-XKKDHKL6Y0"
};

// Inicialización segura de la aplicación Firebase
export const app = firebaseConfig.apiKey ? initializeApp(firebaseConfig) : null;

// Instancia segura de Analytics (se activa si el entorno lo soporta y existe un measurementId configurado)
export let analytics: Analytics | null = null;
let analyticsResolved = false;
const pendingEvents: Array<{ name: string; params: Record<string, any> }> = [];

const emitAnalyticsEvent = (eventName: string, params: Record<string, any>) => {
  if (analytics) {
    try {
      logEvent(analytics, eventName, params);
    } catch (e) {
      console.warn(`Firebase Analytics ${eventName} error:`, e);
    }
  } else if (!analyticsResolved && app && pendingEvents.length < 25) {
    pendingEvents.push({ name: eventName, params });
  }
};

if (typeof window !== 'undefined' && app) {
  isSupported()
    .then((supported) => {
      if (supported && firebaseConfig.measurementId) {
        try {
          analytics = getAnalytics(app);
          for (const evt of pendingEvents) {
            try {
              logEvent(analytics, evt.name, evt.params);
            } catch (e) {
              console.warn(`Firebase Analytics ${evt.name} flush error:`, e);
            }
          }
        } catch (err) {
          console.warn('[Firebase] Analytics init notice:', err);
        }
      }
    })
    .catch(() => {})
    .finally(() => {
      analyticsResolved = true;
      pendingEvents.length = 0;
    });
}

// Registro en consola en modo desarrollo para verificar telemetría en vivo
const logDev = (eventName: string, params?: Record<string, any>) => {
  if ((import.meta as any).env?.DEV) {
    console.log(`%c[941 Analytics] %c${eventName}`, 'color: #0284C7; font-weight: bold;', 'color: #071A33; font-weight: 600;', params || {});
  }
};

/**
 * Registra vistas de página y cambios de sección (Inicio, Reloj Mundial, Blog, etc.)
 */
export const trackPageView = (pageName: string, path?: string) => {
  const currentPath =
    path ||
    (typeof window !== 'undefined'
      ? `${window.location.pathname}${window.location.search}` || '/'
      : '/');
  logDev('page_view', { page_title: pageName, page_path: currentPath });
  emitAnalyticsEvent('page_view', {
    page_title: pageName,
    page_location: typeof window !== 'undefined' ? window.location.href : '',
    page_path: currentPath
  });
};

/**
 * Registra cuando el usuario selecciona o consulta una ciudad
 */
export const trackCitySelect = (cityName: string, country: string, source: string = 'direct') => {
  logDev('select_city', { city: cityName, country, source });
  emitAnalyticsEvent('select_content', {
    content_type: 'city',
    item_id: cityName,
    country,
    source
  });
};

/**
 * Registra búsquedas de ciudades y husos horarios realizadas en el buscador
 */
export const trackCitySearch = (searchTerm: string, resultsCount: number) => {
  logDev('search_city', { search_term: searchTerm, results_count: resultsCount });
  emitAnalyticsEvent('search', {
    search_term: searchTerm,
    number_of_results: resultsCount
  });
};

/**
 * Registra cambios de idioma de la plataforma
 */
export const trackLanguageChange = (languageCode: string) => {
  logDev('change_language', { language: languageCode });
  emitAnalyticsEvent('select_content', {
    content_type: 'language',
    item_id: languageCode
  });
};

/**
 * Registra alternancia del formato horario (12 horas AM/PM vs 24 horas)
 */
export const trackTimeFormatToggle = (format: '12h' | '24h') => {
  logDev('toggle_time_format', { format });
  emitAnalyticsEvent('select_content', {
    content_type: 'time_format',
    item_id: format
  });
};

/**
 * Registra interacciones con herramientas del tiempo (Comparador, Cronómetro, Temporizador, Alarma)
 */
export const trackToolUsage = (toolName: string, action: string = 'view') => {
  logDev('use_tool', { tool: toolName, action });
  emitAnalyticsEvent('tool_interaction', {
    tool_name: toolName,
    action
  });
};

/**
 * Registra interacciones con la instalación de la Progressive Web App (PWA)
 */
export const trackPWAInstall = (action: 'prompt_shown' | 'accepted' | 'dismissed' | 'guide_opened') => {
  logDev('pwa_install_action', { action });
  emitAnalyticsEvent('pwa_interaction', {
    action
  });
};
