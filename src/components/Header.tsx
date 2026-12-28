import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Sun,
  Moon,
  Globe,
  Menu,
  X,
  ChevronDown,
  Clock,
  ArrowLeftRight,
  Timer as TimerIcon,
  AlarmClock,
  Gauge,
  BookOpen,
  Info,
  Shield,
  Terminal,
  Compass,
  CalendarDays,
  Calendar,
  Cake,
  Sunrise,
  FileText,
  Mail
} from 'lucide-react';
import { TabType, TAB_TO_PATH, isModifiedClick } from '../lib/routes';
import { City } from '../data/cities';
import { getTimeInTimezoneAt } from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { formatTimerCompact } from '../lib/useTimeTools';
import { useLanguage, SUPPORTED_LANGUAGES, getTranslatedCity } from '../lib/i18n.tsx';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';

interface HeaderProps {
  city: City;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenSearch: () => void;
  is24Hour: boolean;
  setIs24Hour: (val: boolean) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onLogoClick?: () => void;
  activeTimerMs?: number | null;
  activeAlarmCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  city,
  activeTab,
  setActiveTab,
  onOpenSearch,
  is24Hour,
  setIs24Hour,
  theme,
  onToggleTheme,
  onLogoClick,
  activeTimerMs = null,
  activeAlarmCount = 0
}) => {
  const { t, language, setLanguage, languageInfo } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).header;
  const nowTs = useClock();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'none' | 'tools' | 'lang' | 'mobile'>('none');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 180);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu('none');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu('none');
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const showMiniClock = activeTab !== 'home' || isScrolled;
  const timeInfo = showMiniClock
    ? getTimeInTimezoneAt(city.timezone, new Date(nowTs), is24Hour, true, languageInfo.locale)
    : null;

  const isToolActive =
    activeTab === 'alarm' ||
    activeTab === 'timer' ||
    activeTab === 'stopwatch' ||
    activeTab === 'tz-map' ||
    activeTab === 'tz-converter' ||
    activeTab === 'city-diff' ||
    activeTab === 'dst' ||
    activeTab === 'unix' ||
    activeTab === 'date-calc' ||
    activeTab === 'calendar' ||
    activeTab === 'age' ||
    activeTab === 'sun-moon';

  const navigate = (tab: TabType) => {
    setActiveTab(tab);
    setOpenMenu('none');
  };

  return (
    <header ref={headerRef} className="app-header">
      <div className="app-header-inner">
        {/* Brand + Contextual Live Mini Clock */}
        <a
          href="/"
          className="brand-btn"
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            setOpenMenu('none');
            if (onLogoClick) onLogoClick();
            else setActiveTab('home');
          }}
          aria-label={ui.brandHomeAria}
        >
          <span className="brand-time-prefix">Time</span>
          <img
            src={`${import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`}941am.PNG`}
            alt="Time 941"
            className="brand-logo-img"
            width={38}
            height={38}
          />
          <span className="brand-wordmark">
            {timeInfo ? (
              <span className="brand-live-time tabular-nums">
                {getTranslatedCity(city, language)} · {timeInfo.timeDigits}
                {!is24Hour && timeInfo.period ? ` ${timeInfo.period}` : ''}
              </span>
            ) : (
              <span className="brand-tagline">
                Time, beautifully simple
              </span>
            )}
          </span>
        </a>

        {/* Primary Navigation — Visible 1-click access */}
        <nav className="header-nav-desktop" aria-label={ui.mainNavAria}>
          <div className="segmented-control">
            <a
              href={TAB_TO_PATH.home}
              className="segmented-item"
              data-active={activeTab === 'home'}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                navigate('home');
              }}
            >
              {t.nav.home}
            </a>
            <a
              href={TAB_TO_PATH['world-clock']}
              className="segmented-item"
              data-active={activeTab === 'world-clock'}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                navigate('world-clock');
              }}
            >
              {t.nav.worldClock}
            </a>
            <a
              href={TAB_TO_PATH.compare}
              className="segmented-item"
              data-active={activeTab === 'compare'}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                navigate('compare');
              }}
            >
              {t.nav.compare}
            </a>

            <div className="header-dropdown-wrap">
              <button
                type="button"
                className="segmented-item"
                data-active={isToolActive || openMenu === 'tools'}
                aria-expanded={openMenu === 'tools'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu(openMenu === 'tools' ? 'none' : 'tools')}
                style={{ gap: '0.3rem' }}
              >
                <span>{t.nav.tools}</span>
                <ChevronDown size={13} className="dropdown-chevron" aria-hidden="true" />
              </button>

              {openMenu === 'tools' && (
                <div className="header-popover" role="menu" style={{ minWidth: '470px', padding: '0.65rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem 0.65rem' }}>
                    <div>
                      <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-muted)', padding: '0.3rem 0.7rem' }}>
                        {ui.sectionTimeZonesDev}
                      </div>
                      <a href={TAB_TO_PATH['tz-map']} role="menuitem" className="popover-item" data-active={activeTab === 'tz-map'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('tz-map'); } }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Globe size={14} aria-hidden="true" />
                          {ui.tzMap}
                        </span>
                      </a>
                      <a href={TAB_TO_PATH['tz-converter']} role="menuitem" className="popover-item" data-active={activeTab === 'tz-converter'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('tz-converter'); } }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <ArrowLeftRight size={14} aria-hidden="true" />
                          {ui.tzConverter}
                        </span>
                      </a>
                      <a href={TAB_TO_PATH['city-diff']} role="menuitem" className="popover-item" data-active={activeTab === 'city-diff'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('city-diff'); } }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Compass size={14} aria-hidden="true" />
                          {ui.cityDiff}
                        </span>
                      </a>
                      <a href={TAB_TO_PATH.dst} role="menuitem" className="popover-item" data-active={activeTab === 'dst'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('dst'); } }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Sun size={14} aria-hidden="true" />
                          {ui.dstChange}
                        </span>
                      </a>
                      <a href={TAB_TO_PATH.unix} role="menuitem" className="popover-item" data-active={activeTab === 'unix'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('unix'); } }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Terminal size={14} aria-hidden="true" />
                          Unix / Epoch
                        </span>
                      </a>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-muted)', padding: '0.3rem 0.7rem' }}>
                        {ui.sectionDatesAstro}
                      </div>
                      <a href={TAB_TO_PATH['date-calc']} role="menuitem" className="popover-item" data-active={activeTab === 'date-calc'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('date-calc'); } }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <CalendarDays size={14} aria-hidden="true" />
                          {ui.dateCalc}
                        </span>
                      </a>
                      <a href={TAB_TO_PATH.calendar} role="menuitem" className="popover-item" data-active={activeTab === 'calendar'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('calendar'); } }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Calendar size={14} aria-hidden="true" />
                          {ui.calendarHolidays}
                        </span>
                      </a>
                      <a href={TAB_TO_PATH.age} role="menuitem" className="popover-item" data-active={activeTab === 'age'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('age'); } }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Cake size={14} aria-hidden="true" />
                          {ui.ageCalc}
                        </span>
                      </a>
                      <a href={TAB_TO_PATH['sun-moon']} role="menuitem" className="popover-item" data-active={activeTab === 'sun-moon'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('sun-moon'); } }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Sunrise size={14} aria-hidden="true" />
                          {ui.sunMoon}
                        </span>
                      </a>
                    </div>
                  </div>

                  <div className="popover-divider" />
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.25rem' }}>
                    <a href={TAB_TO_PATH.alarm} role="menuitem" className="popover-item" data-active={activeTab === 'alarm'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('alarm'); } }} style={{ justifyContent: 'center', padding: '0.45rem 0.5rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
                        <AlarmClock size={14} aria-hidden="true" />
                        {t.tools.alarm}
                      </span>
                    </a>
                    <a href={TAB_TO_PATH.timer} role="menuitem" className="popover-item" data-active={activeTab === 'timer'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('timer'); } }} style={{ justifyContent: 'center', padding: '0.45rem 0.5rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
                        <TimerIcon size={14} aria-hidden="true" />
                        {t.tools.timer}
                      </span>
                    </a>
                    <a href={TAB_TO_PATH.stopwatch} role="menuitem" className="popover-item" data-active={activeTab === 'stopwatch'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('stopwatch'); } }} style={{ justifyContent: 'center', padding: '0.45rem 0.5rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
                        <Gauge size={14} aria-hidden="true" />
                        {t.tools.stopwatch}
                      </span>
                    </a>
                    <a href={TAB_TO_PATH.blog} role="menuitem" className="popover-item" data-active={activeTab === 'blog'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('blog'); } }} style={{ justifyContent: 'center', padding: '0.45rem 0.5rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
                        <BookOpen size={14} aria-hidden="true" />
                        {t.nav.blog}
                      </span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* Right Controls: Live Timer/Alarm Pill, Search (⌘K), 12H/24H, Theme, Language, Mobile Menu */}
        <div className="header-actions">
          {activeTimerMs !== null && activeTab !== 'timer' && (
            <a
              href={TAB_TO_PATH.timer}
              className="hero-meta-pill"
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                navigate('timer');
              }}
              style={{
                cursor: 'pointer',
                color: 'var(--accent-primary)',
                borderColor: 'var(--accent-border)',
                background: 'var(--accent-soft)'
              }}
              title={t.tools.timer}
            >
              <TimerIcon size={12} aria-hidden="true" />
              <span className="tabular-nums">{formatTimerCompact(activeTimerMs)}</span>
            </a>
          )}

          {activeAlarmCount > 0 && activeTab !== 'alarm' && (
            <a
              href={TAB_TO_PATH.alarm}
              className="hero-meta-pill"
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                navigate('alarm');
              }}
              style={{ cursor: 'pointer' }}
              title={t.tools.alarm}
            >
              <AlarmClock size={12} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <span className="tabular-nums">{activeAlarmCount}</span>
            </a>
          )}

          <button
            type="button"
            className="search-trigger"
            onClick={onOpenSearch}
            aria-label={t.search.placeholder}
          >
            <Search size={15} aria-hidden="true" />
            <span className="search-trigger-label">
              {ui.searchCity}
            </span>
          </button>

          <button
            type="button"
            className="format-toggle"
            onClick={() => setIs24Hour(!is24Hour)}
            aria-label={is24Hour ? ui.switchTo12hAria : ui.switchTo24hAria}
            title={is24Hour ? ui.active24hTitle : ui.active12hTitle}
          >
            {is24Hour ? '24H' : '12H'}
          </button>

          <button
            type="button"
            className="btn-icon"
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleTheme();
            }}
            aria-label={theme === 'dark' ? ui.enableLightModeAria : ui.enableDarkModeAria}
            title={theme === 'dark' ? ui.lightModeTitle : ui.darkModeTitle}
          >
            {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>

          <div className="header-dropdown-wrap">
            <button
              type="button"
              className="btn-icon"
              aria-label={ui.changeLanguageAria}
              aria-expanded={openMenu === 'lang'}
              aria-haspopup="menu"
              onClick={() => setOpenMenu(openMenu === 'lang' ? 'none' : 'lang')}
              title={languageInfo.nativeName}
            >
              <Globe size={17} aria-hidden="true" />
            </button>

            {openMenu === 'lang' && (
              <div className="header-popover" role="menu" style={{ maxHeight: '320px', overflowY: 'auto' }}>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    role="menuitem"
                    className="popover-item"
                    data-active={language === lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setOpenMenu('none');
                    }}
                  >
                    <span>{lang.nativeName}</span>
                    <span className="mono" style={{ fontSize: '0.7rem', opacity: 0.7 }}>
                      {lang.code.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="header-dropdown-wrap mobile-menu-btn">
            <button
              type="button"
              className="btn-icon"
              aria-label={openMenu === 'mobile' ? ui.closeMenuAria : ui.openMenuAria}
              aria-expanded={openMenu === 'mobile'}
              onClick={() => setOpenMenu(openMenu === 'mobile' ? 'none' : 'mobile')}
            >
              {openMenu === 'mobile' ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>

            {openMenu === 'mobile' && (
              <div className="header-popover" role="menu" style={{ minWidth: '240px', maxHeight: '75vh', overflowY: 'auto' }}>
                <a href={TAB_TO_PATH.home} role="menuitem" className="popover-item" data-active={activeTab === 'home'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('home'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Clock size={15} /> {t.nav.home}</span>
                </a>
                <a href={TAB_TO_PATH['world-clock']} role="menuitem" className="popover-item" data-active={activeTab === 'world-clock'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('world-clock'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Globe size={15} /> {t.nav.worldClock}</span>
                </a>
                <a href={TAB_TO_PATH.compare} role="menuitem" className="popover-item" data-active={activeTab === 'compare'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('compare'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><ArrowLeftRight size={15} /> {t.nav.compare}</span>
                </a>
                <div className="popover-divider" />
                <a href={TAB_TO_PATH['tz-map']} role="menuitem" className="popover-item" data-active={activeTab === 'tz-map'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('tz-map'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Globe size={15} /> {ui.tzMap}</span>
                </a>
                <a href={TAB_TO_PATH['tz-converter']} role="menuitem" className="popover-item" data-active={activeTab === 'tz-converter'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('tz-converter'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><ArrowLeftRight size={15} /> {ui.tzConverterShort}</span>
                </a>
                <a href={TAB_TO_PATH['city-diff']} role="menuitem" className="popover-item" data-active={activeTab === 'city-diff'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('city-diff'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Compass size={15} /> {ui.cityDiff}</span>
                </a>
                <a href={TAB_TO_PATH.dst} role="menuitem" className="popover-item" data-active={activeTab === 'dst'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('dst'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Sun size={15} /> {ui.dstChange}</span>
                </a>
                <a href={TAB_TO_PATH.unix} role="menuitem" className="popover-item" data-active={activeTab === 'unix'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('unix'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Terminal size={15} /> Unix / Epoch</span>
                </a>
                <a href={TAB_TO_PATH['date-calc']} role="menuitem" className="popover-item" data-active={activeTab === 'date-calc'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('date-calc'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><CalendarDays size={15} /> {ui.dateCalc}</span>
                </a>
                <a href={TAB_TO_PATH.calendar} role="menuitem" className="popover-item" data-active={activeTab === 'calendar'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('calendar'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Calendar size={15} /> {ui.calendarHolidays}</span>
                </a>
                <a href={TAB_TO_PATH.age} role="menuitem" className="popover-item" data-active={activeTab === 'age'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('age'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Cake size={15} /> {ui.ageCalc}</span>
                </a>
                <a href={TAB_TO_PATH['sun-moon']} role="menuitem" className="popover-item" data-active={activeTab === 'sun-moon'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('sun-moon'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Sunrise size={15} /> {ui.sunMoon}</span>
                </a>
                <div className="popover-divider" />
                <a href={TAB_TO_PATH.alarm} role="menuitem" className="popover-item" data-active={activeTab === 'alarm'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('alarm'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><AlarmClock size={15} /> {t.tools.alarm}</span>
                </a>
                <a href={TAB_TO_PATH.timer} role="menuitem" className="popover-item" data-active={activeTab === 'timer'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('timer'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><TimerIcon size={15} /> {t.tools.timer}</span>
                </a>
                <a href={TAB_TO_PATH.stopwatch} role="menuitem" className="popover-item" data-active={activeTab === 'stopwatch'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('stopwatch'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Gauge size={15} /> {t.tools.stopwatch}</span>
                </a>
                <div className="popover-divider" />
                <a href={TAB_TO_PATH.blog} role="menuitem" className="popover-item" data-active={activeTab === 'blog'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('blog'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><BookOpen size={15} /> {t.nav.blog}</span>
                </a>
                <a href={TAB_TO_PATH.about} role="menuitem" className="popover-item" data-active={activeTab === 'about'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('about'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Info size={15} /> {t.about.title}</span>
                </a>
                <a href={TAB_TO_PATH.privacy} role="menuitem" className="popover-item" data-active={activeTab === 'privacy'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('privacy'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Shield size={15} /> {t.privacy.title}</span>
                </a>
                <a href={TAB_TO_PATH.terms} role="menuitem" className="popover-item" data-active={activeTab === 'terms'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('terms'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><FileText size={15} /> {ui.termsConditions}</span>
                </a>
                <a href={TAB_TO_PATH.contact} role="menuitem" className="popover-item" data-active={activeTab === 'contact'} onClick={(e) => { if (!isModifiedClick(e)) { e.preventDefault(); navigate('contact'); } }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Mail size={15} /> {ui.directContact}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
