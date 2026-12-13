import React, { useState, useEffect, useRef, lazy, Suspense, useCallback, useMemo } from 'react';
import { BellRing } from 'lucide-react';
import { Header } from './components/Header';
import { HeroClock } from './components/HeroClock';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { MeridianIndex } from './components/MeridianIndex';
import { CityInfoSection } from './components/CityInfoSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CITIES_DATABASE, City, getDetectedUserCity } from './data/cities';
import { detectUserCityByIp } from './lib/geoIp';
import { useTimeTools, formatTimerCompact } from './lib/useTimeTools';
import {
  LanguageProvider,
  useLanguage,
  getTranslatedCity,
  getTranslatedCountry,
  getCitySeoSlug
} from './lib/i18n.tsx';
import { trackPageView, trackCitySelect, trackToolUsage } from './lib/firebase';
import { buildMetaDescription, syncDocumentMeta } from './lib/seoMeta';
import { UI_SHELL_TRANSLATIONS } from './data/uiShellTranslations';
import './styles/appShell.css';

// Lazy-loaded heavy modules (Three.js Globe + Blog + secondary tools)
const RealisticEarthGlobe = lazy(() =>
  import('./components/RealisticEarthGlobe').then((m) => ({ default: m.RealisticEarthGlobe }))
);
const WorldClock = lazy(() =>
  import('./components/WorldClock').then((m) => ({ default: m.WorldClock }))
);
const TimeComparator = lazy(() =>
  import('./components/TimeComparator').then((m) => ({ default: m.TimeComparator }))
);
const Stopwatch = lazy(() =>
  import('./components/Stopwatch').then((m) => ({ default: m.Stopwatch }))
);
const Timer = lazy(() =>
  import('./components/Timer').then((m) => ({ default: m.Timer }))
);
const Alarm = lazy(() =>
  import('./components/Alarm').then((m) => ({ default: m.Alarm }))
);
const AboutPage = lazy(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const PrivacyPage = lazy(() =>
  import('./components/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./components/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const BlogListPage = lazy(() =>
  import('./components/BlogListPage').then((m) => ({ default: m.BlogListPage }))
);
const BlogPostPage = lazy(() =>
  import('./components/BlogPostPage').then((m) => ({ default: m.BlogPostPage }))
);
const TzConverter = lazy(() =>
  import('./components/TzConverter').then((m) => ({ default: m.TzConverter }))
);
const CityDifference = lazy(() =>
  import('./components/CityDifference').then((m) => ({ default: m.CityDifference }))
);
const DstTracker = lazy(() =>
  import('./components/DstTracker').then((m) => ({ default: m.DstTracker }))
);
const UnixConverter = lazy(() =>
  import('./components/UnixConverter').then((m) => ({ default: m.UnixConverter }))
);
const DateCalculator = lazy(() =>
  import('./components/DateCalculator').then((m) => ({ default: m.DateCalculator }))
);
const CalendarHolidays = lazy(() =>
  import('./components/CalendarHolidays').then((m) => ({ default: m.CalendarHolidays }))
);
const AgeCalculator = lazy(() =>
  import('./components/AgeCalculator').then((m) => ({ default: m.AgeCalculator }))
);
const SunMoonAstronomy = lazy(() =>
  import('./components/SunMoonAstronomy').then((m) => ({ default: m.SunMoonAstronomy }))
);
const TimeZoneMap = lazy(() =>
  import('./components/TimeZoneMap').then((m) => ({ default: m.TimeZoneMap }))
);

export type TabType =
  | 'home'
  | 'world-clock'
  | 'compare'
  | 'tz-map'
  | 'tz-converter'
  | 'city-diff'
  | 'dst'
  | 'unix'
  | 'date-calc'
  | 'calendar'
  | 'age'
  | 'sun-moon'
  | 'stopwatch'
  | 'timer'
  | 'alarm'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'contact'
  | 'blog';

interface ParsedRoute {
  tab: TabType;
  blogSlug: string | null;
  city: City | null;
  isSpecificCity: boolean;
}

const HASH_TO_TAB: Record<string, TabType> = {
  'world-clock': 'world-clock',
  'reloj-mundial': 'world-clock',
  'meeting-planner': 'compare',
  'compare': 'compare',
  'comparador': 'compare',
  'time-zone-map': 'tz-map',
  'tz-map': 'tz-map',
  'mapa-husos': 'tz-map',
  'tz-converter': 'tz-converter',
  'converter': 'tz-converter',
  'convertidor': 'tz-converter',
  'time-difference': 'city-diff',
  'diferencia-horaria': 'city-diff',
  'city-diff': 'city-diff',
  'dst': 'dst',
  'cambio-de-hora': 'dst',
  'unix': 'unix',
  'epoch': 'unix',
  'timestamp': 'unix',
  'date-calculator': 'date-calc',
  'calculadora-fechas': 'date-calc',
  'business-days': 'date-calc',
  'calendar': 'calendar',
  'calendario': 'calendar',
  'holidays': 'calendar',
  'feriados': 'calendar',
  'age-calculator': 'age',
  'edad': 'age',
  'sun-moon': 'sun-moon',
  'amanecer': 'sun-moon',
  'astronomy': 'sun-moon',
  'stopwatch': 'stopwatch',
  'cronometro': 'stopwatch',
  'timer': 'timer',
  'temporizador': 'timer',
  'alarm': 'alarm',
  'alarma': 'alarm',
  'about': 'about',
  'acerca-de': 'about',
  'sobre-nosotros': 'about',
  'privacy': 'privacy',
  'privacidad': 'privacy',
  'terms': 'terms',
  'terminos': 'terms',
  'contact': 'contact',
  'contacto': 'contact',
  'blog': 'blog'
};

const TAB_TO_HASH: Record<TabType, string | null> = {
  'home': null,
  'world-clock': 'world-clock',
  'compare': 'meeting-planner',
  'tz-map': 'time-zone-map',
  'tz-converter': 'tz-converter',
  'city-diff': 'time-difference',
  'dst': 'dst',
  'unix': 'unix',
  'date-calc': 'date-calculator',
  'calendar': 'calendar',
  'age': 'age-calculator',
  'sun-moon': 'sun-moon',
  'stopwatch': 'stopwatch',
  'timer': 'timer',
  'alarm': 'alarm',
  'about': 'about',
  'privacy': 'privacy',
  'terms': 'terms',
  'contact': 'contact',
  'blog': 'blog'
};

function parseRouteFromLocation(): ParsedRoute {
  if (typeof window === 'undefined') {
    return { tab: 'home', blogSlug: null, city: null, isSpecificCity: false };
  }

  // Strip query params (e.g. #meeting-planner?c=madrid,tokyo&t=...) before matching tab
  const rawHashWithQuery = window.location.hash.replace(/^#\/?/, '').trim();
  const rawHash = rawHashWithQuery.split('?')[0].trim();
  if (!rawHash) {
    return { tab: 'home', blogSlug: null, city: null, isSpecificCity: false };
  }

  if (rawHash === 'blog') {
    return { tab: 'blog', blogSlug: null, city: null, isSpecificCity: false };
  }

  if (rawHash.startsWith('blog/')) {
    const slug = rawHash.replace('blog/', '').trim();
    return { tab: 'blog', blogSlug: slug || null, city: null, isSpecificCity: false };
  }

  if (HASH_TO_TAB[rawHash]) {
    return { tab: HASH_TO_TAB[rawHash], blogSlug: null, city: null, isSpecificCity: false };
  }

  const cleanSlug = rawHash.replace(/^hora-en-/, '').replace(/^time-in-/, '');
  const matched = CITIES_DATABASE.find(
    (c) =>
      c.seoSlug === rawHash ||
      c.id === cleanSlug ||
      c.id === rawHash ||
      c.seoSlug === `hora-en-${cleanSlug}`
  );

  if (matched) {
    return { tab: 'home', blogSlug: null, city: matched, isSpecificCity: true };
  }

  return { tab: 'home', blogSlug: null, city: null, isSpecificCity: false };
}

const ViewFallback: React.FC<{ label?: string }> = ({ label }) => (
  <div
    role="status"
    aria-label={label}
    style={{
      maxWidth: 'var(--max-width)',
      margin: '2rem auto',
      padding: '3rem 1.25rem',
      textAlign: 'center',
      color: 'var(--ink-muted)',
      fontSize: '0.875rem'
    }}
  >
    …
  </div>
);

const AppContent: React.FC = () => {
  const { language, languageInfo } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).app;
  const initialRoute = useRef<ParsedRoute>(parseRouteFromLocation()).current;

  const [activeTab, setActiveTab] = useState<TabType>(initialRoute.tab);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(initialRoute.blogSlug);
  const detectedUserCityRef = useRef<City>(getDetectedUserCity());
  const [primaryCity, setPrimaryCity] = useState<City>(() => initialRoute.city || detectedUserCityRef.current);
  const [isSpecificCitySelected, setIsSpecificCitySelected] = useState<boolean>(initialRoute.isSpecificCity);
  const [isCityTransitioning, setIsCityTransitioning] = useState(false);

  // Persistent global Timer & Alarm engine (survives tab switches!)
  const timeTools = useTimeTools();

  const [is24Hour, setIs24Hour] = useState<boolean>(() => {
    try {
      return localStorage.getItem('941_is24h') === 'true';
    } catch {
      return false;
    }
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('941_theme');
      if (saved === 'light' || saved === 'dark') return saved;
      if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // Default light
    }
    return 'light';
  });

  // Unified saved cities source of truth (Home shows top 5, World Clock shows all up to 10)
  const [savedCityIds, setSavedCityIds] = useState<string[]>(() => {
    try {
      const unified = localStorage.getItem('941_saved_cities');
      if (unified) {
        const parsed = JSON.parse(unified);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed.slice(0, 10);
      }
      const legacyStrip = localStorage.getItem('941_strip_cities');
      const legacyWorld = localStorage.getItem('941_world_clock');
      const merged = [
        ...(legacyStrip ? JSON.parse(legacyStrip) : []),
        ...(legacyWorld ? JSON.parse(legacyWorld) : [])
      ];
      const unique = Array.from(new Set(merged)).filter((id): id is string => typeof id === 'string');
      if (unique.length > 0) return unique.slice(0, 10);
    } catch {
      // Default
    }
    return ['new-york', 'london', 'madrid', 'tokyo'];
  });

  const worldClockCities = useMemo(() => {
    const map = new Map(CITIES_DATABASE.map((c) => [c.id, c]));
    return savedCityIds.map((id) => map.get(id)).filter((c): c is City => Boolean(c));
  }, [savedCityIds]);

  const [searchModalState, setSearchModalState] = useState<{
    isOpen: boolean;
    title?: string;
    onPick?: (city: City) => void;
  }>({ isOpen: false });

  const isManuallySelectedRef = useRef<boolean>(initialRoute.isSpecificCity);
  const transitionTimeoutRef = useRef<number | null>(null);
  const lastTrackedRouteRef = useRef<string>('');
  const showSeconds = true;

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('941_theme', theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  // Sync <html lang="..." dir="...">
  useEffect(() => {
    document.documentElement.lang = languageInfo.code;
    document.documentElement.dir = languageInfo.code === 'ar' ? 'rtl' : 'ltr';
  }, [languageInfo.code]);

  // Persist preferences
  useEffect(() => {
    try {
      localStorage.setItem('941_is24h', String(is24Hour));
    } catch {
      // Ignore
    }
  }, [is24Hour]);

  useEffect(() => {
    try {
      localStorage.setItem('941_saved_cities', JSON.stringify(savedCityIds));
    } catch {
      // Ignore
    }
  }, [savedCityIds]);

  // Global ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalState((prev) => (prev.isOpen ? { isOpen: false } : { isOpen: true }));
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  // Dynamic SEO Title (including live Timer countdown in tab title!) & Hash sync
  useEffect(() => {
    let pageTitle = ui.homeTitle;
    let cityName: string | undefined;
    let countryName: string | undefined;

    if (activeTab === 'blog') {
      if (activeBlogSlug) {
        const targetHash = `blog/${activeBlogSlug}`;
        if (window.location.hash !== `#${targetHash}`) window.location.hash = targetHash;
        pageTitle = ui.blogPostFallbackTitle;
      } else {
        if (window.location.hash !== '#blog') window.location.hash = 'blog';
        pageTitle = ui.blogListTitle;
      }
    } else if (activeTab !== 'home') {
      const targetHash = TAB_TO_HASH[activeTab];
      const currentBaseHash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
      if (targetHash && currentBaseHash !== targetHash) {
        window.location.hash = targetHash;
      }
      pageTitle = ui.tabTitles[activeTab];
    } else if (isSpecificCitySelected && primaryCity) {
      cityName = getTranslatedCity(primaryCity, languageInfo.code);
      countryName = getTranslatedCountry(primaryCity.countryCode, languageInfo.locale, primaryCity.country);
      const slug = getCitySeoSlug(primaryCity, languageInfo.code);
      if (slug && window.location.hash !== `#${slug}`) {
        window.location.hash = slug;
      }
      pageTitle = ui.exactTimeInCityTitle(cityName, countryName);
    } else {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      pageTitle = ui.homeTitle;
    }

    const metaDescription = buildMetaDescription({
      language: languageInfo.code,
      activeTab,
      isSpecificCitySelected,
      cityName,
      countryName,
      pageTitle
    });
    syncDocumentMeta(pageTitle, metaDescription);

    if (timeTools.timerRunning) {
      document.title = `⏱ ${formatTimerCompact(timeTools.timerRemainingMs)} · Time 941`;
    } else {
      document.title = pageTitle;
    }

    const routeKey = `${activeTab}|${activeBlogSlug ?? ''}|${isSpecificCitySelected ? primaryCity.id : ''}|${languageInfo.code}`;
    if (lastTrackedRouteRef.current !== routeKey) {
      lastTrackedRouteRef.current = routeKey;
      trackPageView(pageTitle);
    }
  }, [
    primaryCity,
    activeTab,
    activeBlogSlug,
    languageInfo,
    ui,
    isSpecificCitySelected,
    timeTools.timerRunning,
    timeTools.timerRemainingMs
  ]);

  // Browser Back/Forward sync
  useEffect(() => {
    const handleHashChange = () => {
      const route = parseRouteFromLocation();
      setActiveTab(route.tab);
      setActiveBlogSlug(route.blogSlug);
      if (route.isSpecificCity && route.city) {
        isManuallySelectedRef.current = true;
        setIsSpecificCitySelected(true);
        setPrimaryCity(route.city);
      } else if (route.tab === 'home' && !route.isSpecificCity) {
        setIsSpecificCitySelected(false);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeTab, activeBlogSlug]);

  // Background IP Geolocation
  useEffect(() => {
    const route = parseRouteFromLocation();
    if (route.isSpecificCity) return;

    detectUserCityByIp().then((ipCity) => {
      if (ipCity) {
        detectedUserCityRef.current = ipCity;
        if (!isManuallySelectedRef.current) {
          setPrimaryCity((prev) => (prev.id !== ipCity.id ? ipCity : prev));
        }
      }
    });
  }, []);

  const handleNavigate = useCallback((tab: TabType) => {
    setActiveTab(tab);
    if (tab !== 'blog') setActiveBlogSlug(null);
    if (tab === 'home') {
      setIsSpecificCitySelected(false);
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } else {
      const targetHash = TAB_TO_HASH[tab];
      const currentBase = window.location.hash.replace(/^#\/?/, '').split('?')[0];
      if (targetHash && currentBase !== targetHash) {
        window.location.hash = targetHash;
      }
    }
    trackToolUsage(tab, 'navigate');
  }, []);

  const handleSelectCity = useCallback(
    (city: City, source: string = 'direct') => {
      isManuallySelectedRef.current = true;
      setIsSpecificCitySelected(true);
      setPrimaryCity(city);
      setActiveTab('home');
      const slug = getCitySeoSlug(city, languageInfo.code);
      if (slug && window.location.hash !== `#${slug}`) {
        window.location.hash = slug;
      }
      trackCitySelect(city.name, city.country, source);

      setIsCityTransitioning(true);
      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
      }
      transitionTimeoutRef.current = window.setTimeout(() => {
        setIsCityTransitioning(false);
      }, 220);
    },
    [languageInfo.code]
  );

  const handleLogoClick = useCallback(() => {
    isManuallySelectedRef.current = false;
    setIsSpecificCitySelected(false);
    setPrimaryCity(detectedUserCityRef.current);
    setActiveTab('home');
    setActiveBlogSlug(null);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const handleAddSavedCity = useCallback((city: City) => {
    setSavedCityIds((prev) => {
      if (prev.length >= 10 || prev.includes(city.id)) return prev;
      return [...prev, city.id];
    });
  }, []);

  const handleRemoveSavedCity = useCallback((cityId: string) => {
    setSavedCityIds((prev) => (prev.length > 1 ? prev.filter((id) => id !== cityId) : prev));
  }, []);

  const handleSelectBlogPost = useCallback((slug: string) => {
    setActiveBlogSlug(slug);
    setActiveTab('blog');
    window.location.hash = `blog/${slug}`;
  }, []);

  const enabledAlarmCount = timeTools.alarms.filter((a) => a.enabled).length;

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface-canvas)',
        width: '100%'
      }}
    >
      <Header
        city={primaryCity}
        activeTab={activeTab}
        setActiveTab={handleNavigate}
        onOpenSearch={() => setSearchModalState({ isOpen: true })}
        is24Hour={is24Hour}
        setIs24Hour={setIs24Hour}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onLogoClick={handleLogoClick}
        activeTimerMs={timeTools.timerRunning ? timeTools.timerRemainingMs : null}
        activeAlarmCount={enabledAlarmCount}
      />

      {/* Global Background Alarm Banner (fires even when user is on Home / Comparator / Blog) */}
      {timeTools.ringingAlarm && activeTab !== 'alarm' && (
        <div
          role="alert"
          aria-label={ui.alarmAlertAria}
          style={{
            position: 'fixed',
            bottom: '1.25rem',
            right: '1.25rem',
            zIndex: 600,
            maxWidth: '340px',
            padding: '1rem 1.15rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--surface-card)',
            border: '1px solid var(--status-danger)',
            boxShadow: 'var(--shadow-modal)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem'
          }}
        >
          <BellRing size={20} style={{ color: 'var(--status-danger)', flexShrink: 0, animation: 'pulse 1s infinite' }} aria-hidden="true" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--ink-primary)' }}>
              {timeTools.ringingAlarm.label || ui.alarmDefaultLabel}
            </div>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
              {timeTools.ringingAlarm.hours.toString().padStart(2, '0')}:
              {timeTools.ringingAlarm.minutes.toString().padStart(2, '0')}
            </div>
          </div>
          <button
            type="button"
            className="btn-primary"
            style={{ minHeight: 34, padding: '0 0.85rem', fontSize: '0.8rem' }}
            onClick={timeTools.dismissAlarm}
          >
            {ui.dismissAlarm}
          </button>
        </div>
      )}

      <main style={{ flex: 1, width: '100%' }}>
        {activeTab === 'home' && (
          <>
            <HeroClock
              city={primaryCity}
              is24Hour={is24Hour}
              showSeconds={showSeconds}
              onSelectCity={handleSelectCity}
              onOpenAddPin={() =>
                setSearchModalState({
                  isOpen: true,
                  title: ui.pinCityModalTitle,
                  onPick: handleAddSavedCity
                })
              }
              onOpenCompare={() => handleNavigate('compare')}
              pinnedCityIds={savedCityIds.slice(0, 5)}
              onRemovePinnedCity={handleRemoveSavedCity}
              isSpecificCitySelected={isSpecificCitySelected}
              isTransitioning={isCityTransitioning}
            />

            <ErrorBoundary fallback={null}>
              <Suspense fallback={<ViewFallback label={ui.loadingAria} />}>
                <RealisticEarthGlobe
                  city={primaryCity}
                  onSelectCity={handleSelectCity}
                />
              </Suspense>
            </ErrorBoundary>

            <CityInfoSection
              city={primaryCity}
              is24Hour={is24Hour}
              onSelectCity={handleSelectCity}
              onOpenMeetingPlanner={(selectedCity) => {
                setPrimaryCity(selectedCity);
                handleNavigate('compare');
              }}
            />

            <MeridianIndex onSelectCity={handleSelectCity} is24Hour={is24Hour} />
          </>
        )}

        <Suspense fallback={<ViewFallback label={ui.loadingAria} />}>
          {activeTab === 'world-clock' && (
            <WorldClock
              primaryCity={primaryCity}
              worldClockCities={worldClockCities}
              onRemoveCity={handleRemoveSavedCity}
              onAddCity={handleAddSavedCity}
              onSelectCity={handleSelectCity}
              onRequestAddCity={() =>
                setSearchModalState({
                  isOpen: true,
                  title: ui.addWorldClockCityModalTitle,
                  onPick: handleAddSavedCity
                })
              }
              is24Hour={is24Hour}
              showSeconds={showSeconds}
            />
          )}

          {activeTab === 'compare' && (
            <TimeComparator
              initialCityA={primaryCity}
              initialCityB={CITIES_DATABASE[4]}
              is24Hour={is24Hour}
              onRequestCityPicker={(onPick, title) =>
                setSearchModalState({ isOpen: true, title, onPick })
              }
            />
          )}

          {activeTab === 'tz-map' && (
            <TimeZoneMap
              is24Hour={is24Hour}
              activeCity={primaryCity}
              onSelectCity={(c, src) => handleSelectCity(c, src)}
            />
          )}
          {activeTab === 'tz-converter' && <TzConverter is24Hour={is24Hour} />}
          {activeTab === 'city-diff' && (
            <CityDifference
              is24Hour={is24Hour}
              initialCityA={primaryCity}
              onOpenInPlanner={(cityIds) => {
                window.location.hash = `meeting-planner?c=${cityIds.join(',')}`;
                handleNavigate('compare');
              }}
            />
          )}
          {activeTab === 'dst' && <DstTracker initialCity={primaryCity} />}
          {activeTab === 'unix' && <UnixConverter />}
          {activeTab === 'date-calc' && <DateCalculator />}
          {activeTab === 'calendar' && <CalendarHolidays />}
          {activeTab === 'age' && <AgeCalculator />}
          {activeTab === 'sun-moon' && <SunMoonAstronomy initialCity={primaryCity} />}

          {activeTab === 'stopwatch' && <Stopwatch />}
          {activeTab === 'timer' && <Timer tools={timeTools} />}
          {activeTab === 'alarm' && <Alarm is24Hour={is24Hour} tools={timeTools} />}

          {activeTab === 'blog' &&
            (activeBlogSlug ? (
              <BlogPostPage
                slug={activeBlogSlug}
                onBackToBlog={() => {
                  setActiveBlogSlug(null);
                  window.location.hash = 'blog';
                }}
                onSelectPost={handleSelectBlogPost}
                is24Hour={is24Hour}
              />
            ) : (
              <BlogListPage
                onSelectPost={handleSelectBlogPost}
                onGoHome={() => handleNavigate('home')}
              />
            ))}

          {activeTab === 'about' && <AboutPage onGoHome={() => handleNavigate('home')} onNavigate={handleNavigate} />}
          {activeTab === 'privacy' && <PrivacyPage onGoHome={() => handleNavigate('home')} onNavigate={handleNavigate} />}
          {activeTab === 'terms' && <TermsPage onGoHome={() => handleNavigate('home')} onNavigate={handleNavigate} />}
          {activeTab === 'contact' && <ContactPage onGoHome={() => handleNavigate('home')} onNavigate={handleNavigate} />}
        </Suspense>
      </main>

      <Footer onNavigate={handleNavigate} />

      <SearchModal
        isOpen={searchModalState.isOpen}
        onClose={() => setSearchModalState({ isOpen: false })}
        onSelectCity={(city) => {
          if (searchModalState.onPick) {
            searchModalState.onPick(city);
          } else {
            handleSelectCity(city, 'search_modal');
          }
        }}
        is24Hour={is24Hour}
        title={searchModalState.title}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ErrorBoundary>
  );
};

export default App;
