import React, { useState, useEffect, useRef, lazy, Suspense, useCallback, useMemo } from 'react';
import { BellRing } from 'lucide-react';
import { Header } from './components/Header';
import { HeroClock } from './components/HeroClock';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { MeridianIndex } from './components/MeridianIndex';
import { CityInfoSection } from './components/CityInfoSection';
import { CitySeoSection } from './components/CitySeoSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CITIES_DATABASE, City, getDetectedUserCity } from './data/cities';
import { resolveCanonicalBlogSlug } from './lib/blogSlugs';
import { detectUserCityByIp } from './lib/geoIp';
import { useTimeTools, formatTimerCompact } from './lib/useTimeTools';
import {
  LanguageProvider,
  useLanguage,
  getTranslatedCity,
  getTranslatedCountry
} from './lib/i18n.tsx';
import { trackPageView, trackCitySelect, trackToolUsage, trackTimeFormatToggle } from './lib/firebase';
import { EN_ROUTE_SEO, buildMetaDescription, syncDocumentMeta } from './lib/seoMeta';
import {
  TabType,
  TAB_TO_PATH,
  getCityPath,
  getBlogPostPath,
  getTzPairPath,
  getCityDiffPairPath,
  toCanonicalUrl,
  parseRoute,
  ParsedRoute
} from './lib/routes';
import { UI_SHELL_TRANSLATIONS } from './data/uiShellTranslations';
import './styles/appShell.css';

// Deferred Three.js Globe (loads on idle/visibility without blocking initial bundle)
import { DeferredEarthGlobe } from './components/DeferredEarthGlobe';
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

export type { TabType };

function parseRouteFromLocation(): ParsedRoute {
  if (typeof window === 'undefined') {
    return {
      tab: 'home',
      blogSlug: null,
      city: null,
      isSpecificCity: false,
      tzPair: null,
      cityDiffPair: null,
      canonicalPath: '/',
      needsReplace: false,
      migratedSearch: ''
    };
  }
  return parseRoute(
    window.location.pathname,
    window.location.hash,
    window.location.search,
    CITIES_DATABASE,
    resolveCanonicalBlogSlug
  );
}

function pushPath(path: string): void {
  if (typeof window === 'undefined') return;
  if (window.location.pathname + window.location.search !== path || window.location.hash) {
    window.history.pushState(null, '', path);
  }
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
  const [activeTzPair, setActiveTzPair] = useState<{ fromId: string; toId: string } | null>(
    initialRoute.tzPair
  );
  const [activeCityDiffPair, setActiveCityDiffPair] = useState<{
    cityAId: string;
    cityBId: string;
  } | null>(initialRoute.cityDiffPair);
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
  const basePageTitleRef = useRef<string>(EN_ROUTE_SEO.home.title);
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

  // Normalize legacy hash URLs or non-trailing-slash URLs on initial mount
  useEffect(() => {
    if (initialRoute.needsReplace) {
      const target = `${initialRoute.canonicalPath}${initialRoute.migratedSearch || ''}`;
      if (window.location.pathname + window.location.search !== target || window.location.hash) {
        window.history.replaceState(null, '', target);
      }
    }
  }, [initialRoute]);

  // Dynamic SEO Title, Canonical & Meta sync (never triggered on timer ticks)
  useEffect(() => {
    if (activeTab === 'blog' && activeBlogSlug) {
      // Delegated to BlogPostPage so it sets the exact article title, canonical, and analytics once
      return;
    }

    let pageTitle =
      languageInfo.code === 'en' ? EN_ROUTE_SEO.home.title : ui.homeTitle;
    let cityName: string | undefined;
    let countryName: string | undefined;
    let canonicalPath = '/';

    let pageDescriptionOverride: string | undefined;

    if (activeTab === 'blog') {
      canonicalPath = '/blog/';
      pageTitle =
        languageInfo.code === 'en' ? EN_ROUTE_SEO.blog.title : ui.blogListTitle;
    } else if (activeTab === 'tz-converter' && activeTzPair) {
      canonicalPath = getTzPairPath(activeTzPair.fromId, activeTzPair.toId);
      const fromLabel = activeTzPair.fromId.toUpperCase();
      const toLabel = activeTzPair.toId.toUpperCase();
      pageTitle =
        languageInfo.code === 'en'
          ? `${fromLabel} to ${toLabel} Time Zone Converter — Time 941`
          : `${fromLabel} → ${toLabel} — ${ui.tabTitles['tz-converter']}`;
      if (languageInfo.code === 'en') {
        pageDescriptionOverride = `Convert ${fromLabel} to ${toLabel} instantly with a live 24-hour conversion table, automatic Daylight Saving Time adjustment, and business hour overlap on Time 941.`;
      }
    } else if (activeTab === 'city-diff' && activeCityDiffPair) {
      canonicalPath = getCityDiffPairPath(activeCityDiffPair.cityAId, activeCityDiffPair.cityBId);
      const cA = CITIES_DATABASE.find((c) => c.id === activeCityDiffPair.cityAId);
      const cB = CITIES_DATABASE.find((c) => c.id === activeCityDiffPair.cityBId);
      const nA = cA ? getTranslatedCity(cA, languageInfo.code) : activeCityDiffPair.cityAId;
      const nB = cB ? getTranslatedCity(cB, languageInfo.code) : activeCityDiffPair.cityBId;
      pageTitle =
        languageInfo.code === 'en'
          ? `Time Difference Between ${nA} and ${nB} | Time 941`
          : `${nA} ↔ ${nB} — ${ui.tabTitles['city-diff']}`;
      if (languageInfo.code === 'en') {
        pageDescriptionOverride = `Check the exact time difference between ${nA} and ${nB}, live local times, 24-hour overlap table, flight distance, and meeting planner on Time 941.`;
      }
    } else if (activeTab !== 'home') {
      canonicalPath = TAB_TO_PATH[activeTab];
      pageTitle =
        languageInfo.code === 'en'
          ? EN_ROUTE_SEO[activeTab].title
          : ui.tabTitles[activeTab];
    } else if (isSpecificCitySelected && primaryCity) {
      cityName = getTranslatedCity(primaryCity, languageInfo.code);
      countryName = getTranslatedCountry(
        primaryCity.countryCode,
        languageInfo.locale,
        primaryCity.country
      );
      canonicalPath = getCityPath(primaryCity.id);
      pageTitle =
        languageInfo.code === 'en'
          ? `Current Local Time in ${cityName}, ${countryName} — Time 941`
          : ui.exactTimeInCityTitle(cityName, countryName);
    }

    const metaDescription =
      pageDescriptionOverride ||
      buildMetaDescription({
        language: languageInfo.code,
        activeTab,
        isSpecificCitySelected,
        cityName,
        countryName,
        pageTitle
      });
    const canonicalUrl = toCanonicalUrl(canonicalPath);
    syncDocumentMeta(pageTitle, metaDescription, canonicalUrl);
    basePageTitleRef.current = pageTitle;

    if (!timeTools.timerRunning) {
      document.title = pageTitle;
    }

    const routeKey = `${canonicalPath}|${languageInfo.code}`;
    if (lastTrackedRouteRef.current !== routeKey) {
      lastTrackedRouteRef.current = routeKey;
      trackPageView(pageTitle, canonicalPath);
    }
  }, [
    primaryCity,
    activeTab,
    activeBlogSlug,
    activeTzPair,
    activeCityDiffPair,
    languageInfo,
    ui,
    isSpecificCitySelected,
    timeTools.timerRunning
  ]);

  // Dedicated tab-title countdown effect for running Timer (does not touch meta/canonical/analytics)
  useEffect(() => {
    if (timeTools.timerRunning) {
      document.title = `⏱ ${formatTimerCompact(timeTools.timerRemainingMs)} · Time 941`;
    } else if (!(activeTab === 'blog' && activeBlogSlug)) {
      document.title = basePageTitleRef.current;
    }
  }, [timeTools.timerRunning, timeTools.timerRemainingMs, activeTab, activeBlogSlug]);

  // Browser Back/Forward + legacy hashchange sync
  useEffect(() => {
    const syncFromLocation = () => {
      const route = parseRouteFromLocation();
      setActiveTab(route.tab);
      setActiveBlogSlug(route.blogSlug);
      setActiveTzPair(route.tzPair);
      setActiveCityDiffPair(route.cityDiffPair);
      if (route.isSpecificCity && route.city) {
        isManuallySelectedRef.current = true;
        setIsSpecificCitySelected(true);
        setPrimaryCity(route.city);
      } else if (route.tab === 'home' && !route.isSpecificCity) {
        setIsSpecificCitySelected(false);
      }
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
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
    setActiveTzPair(null);
    setActiveCityDiffPair(null);
    if (tab === 'home') {
      setIsSpecificCitySelected(false);
    }
    pushPath(TAB_TO_PATH[tab]);
    trackToolUsage(tab, 'navigate');
  }, []);

  const handleSelectTzPair = useCallback((fromId: string, toId: string) => {
    setActiveTab('tz-converter');
    setActiveBlogSlug(null);
    setActiveTzPair({ fromId, toId });
    pushPath(getTzPairPath(fromId, toId));
    trackToolUsage('tz-converter', `${fromId}_to_${toId}`);
  }, []);

  const handleSelectCityDiffPair = useCallback((cityAId: string, cityBId: string) => {
    const [first, second] = cityAId.localeCompare(cityBId) <= 0 ? [cityAId, cityBId] : [cityBId, cityAId];
    setActiveTab('city-diff');
    setActiveBlogSlug(null);
    setActiveCityDiffPair({ cityAId: first, cityBId: second });
    pushPath(getCityDiffPairPath(first, second));
    trackToolUsage('city-diff', `${first}_and_${second}`);
  }, []);

  const handleSelectCity = useCallback((city: City, source: string = 'direct') => {
    isManuallySelectedRef.current = true;
    setIsSpecificCitySelected(true);
    setPrimaryCity(city);
    setActiveTab('home');
    setActiveBlogSlug(null);
    pushPath(getCityPath(city.id));
    trackCitySelect(city.name, city.country, source);

    setIsCityTransitioning(true);
    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
    }
    transitionTimeoutRef.current = window.setTimeout(() => {
      setIsCityTransitioning(false);
    }, 220);
  }, []);

  const handleLogoClick = useCallback(() => {
    isManuallySelectedRef.current = false;
    setIsSpecificCitySelected(false);
    setPrimaryCity(detectedUserCityRef.current);
    setActiveTab('home');
    setActiveBlogSlug(null);
    pushPath('/');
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
    const resolvedSlug = resolveCanonicalBlogSlug(slug) || slug;
    setActiveBlogSlug(resolvedSlug);
    setActiveTab('blog');
    pushPath(getBlogPostPath(resolvedSlug));
  }, []);

  const handleSetIs24Hour = useCallback((val: boolean) => {
    setIs24Hour(val);
    trackTimeFormatToggle(val ? '24h' : '12h');
  }, []);

  const handleCompareCities = useCallback((cityA: City, cityB: City) => {
    pushPath(`/meeting-planner/?c=${cityA.id},${cityB.id}`);
    setActiveTab('compare');
    setActiveBlogSlug(null);
    trackToolUsage('compare', 'navigate');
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
        setIs24Hour={handleSetIs24Hour}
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
              <DeferredEarthGlobe
                city={primaryCity}
                onSelectCity={handleSelectCity}
              />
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

            {isSpecificCitySelected && (
              <CitySeoSection
                city={primaryCity}
                is24Hour={is24Hour}
                onSelectCity={handleSelectCity}
                onCompareWithCity={handleCompareCities}
              />
            )}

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
          {activeTab === 'tz-converter' && (
            <TzConverter
              is24Hour={is24Hour}
              initialFromId={activeTzPair?.fromId}
              initialToId={activeTzPair?.toId}
              onSelectPairRoute={handleSelectTzPair}
            />
          )}
          {activeTab === 'city-diff' && (
            <CityDifference
              is24Hour={is24Hour}
              initialCityA={
                activeCityDiffPair
                  ? CITIES_DATABASE.find((c) => c.id === activeCityDiffPair.cityAId) || primaryCity
                  : primaryCity
              }
              initialCityB={
                activeCityDiffPair
                  ? CITIES_DATABASE.find((c) => c.id === activeCityDiffPair.cityBId)
                  : undefined
              }
              onSelectPairRoute={handleSelectCityDiffPair}
              onOpenInPlanner={(cityIds) => {
                setActiveTab('compare');
                setActiveBlogSlug(null);
                pushPath(`/meeting-planner/?c=${cityIds.join(',')}`);
                trackToolUsage('compare', 'navigate');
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
                  pushPath('/blog/');
                }}
                onSelectPost={handleSelectBlogPost}
                onNavigate={handleNavigate}
                onSelectCity={handleSelectCity}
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
