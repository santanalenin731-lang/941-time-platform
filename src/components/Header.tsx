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
  Sunrise
} from 'lucide-react';
import { TabType } from '../App';
import { City } from '../data/cities';
import { getTimeInTimezoneAt } from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { formatTimerCompact } from '../lib/useTimeTools';
import { useLanguage, SUPPORTED_LANGUAGES, getTranslatedCity } from '../lib/i18n.tsx';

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
        <button
          type="button"
          className="brand-btn"
          onClick={() => {
            setOpenMenu('none');
            if (onLogoClick) onLogoClick();
            else setActiveTab('home');
          }}
          aria-label="9:41 AM — Ir al inicio"
        >
          <img
            src={`${import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`}941am.PNG`}
            alt="9:41 AM"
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
        </button>

        {/* Primary Navigation — Visible 1-click access */}
        <nav className="header-nav-desktop" aria-label="Navegación principal">
          <div className="segmented-control">
            <button
              type="button"
              className="segmented-item"
              data-active={activeTab === 'home'}
              onClick={() => navigate('home')}
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              className="segmented-item"
              data-active={activeTab === 'world-clock'}
              onClick={() => navigate('world-clock')}
            >
              {t.nav.worldClock}
            </button>
            <button
              type="button"
              className="segmented-item"
              data-active={activeTab === 'compare'}
              onClick={() => navigate('compare')}
            >
              {t.nav.compare}
            </button>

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
                        {language === 'en' ? 'Time Zones & Dev' : 'Zonas y Dev'}
                      </div>
                      <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'tz-map'} onClick={() => navigate('tz-map')}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Globe size={14} aria-hidden="true" />
                          {language === 'en' ? 'Time Zone Map' : 'Mapa de Husos'}
                        </span>
                      </button>
                      <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'tz-converter'} onClick={() => navigate('tz-converter')}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <ArrowLeftRight size={14} aria-hidden="true" />
                          {language === 'en' ? 'TZ Converter (EST/CET)' : 'Conversor (EST/CET)'}
                        </span>
                      </button>
                      <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'city-diff'} onClick={() => navigate('city-diff')}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Compass size={14} aria-hidden="true" />
                          {language === 'en' ? 'City Difference' : 'Diferencia Ciudades'}
                        </span>
                      </button>
                      <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'dst'} onClick={() => navigate('dst')}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Sun size={14} aria-hidden="true" />
                          {language === 'en' ? 'DST Clock Change' : 'Cambio de Hora (DST)'}
                        </span>
                      </button>
                      <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'unix'} onClick={() => navigate('unix')}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Terminal size={14} aria-hidden="true" />
                          Unix / Epoch
                        </span>
                      </button>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-muted)', padding: '0.3rem 0.7rem' }}>
                        {language === 'en' ? 'Dates & Astronomy' : 'Fechas y Astronomía'}
                      </div>
                      <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'date-calc'} onClick={() => navigate('date-calc')}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <CalendarDays size={14} aria-hidden="true" />
                          {language === 'en' ? 'Date & Business Days' : 'Calculadora de Fechas'}
                        </span>
                      </button>
                      <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'calendar'} onClick={() => navigate('calendar')}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Calendar size={14} aria-hidden="true" />
                          {language === 'en' ? 'Calendar & Holidays' : 'Calendario y Feriados'}
                        </span>
                      </button>
                      <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'age'} onClick={() => navigate('age')}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Cake size={14} aria-hidden="true" />
                          {language === 'en' ? 'Age Calculator' : 'Calculadora de Edad'}
                        </span>
                      </button>
                      <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'sun-moon'} onClick={() => navigate('sun-moon')}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Sunrise size={14} aria-hidden="true" />
                          {language === 'en' ? 'Sun & Moon Phases' : 'Sol y Fases Lunares'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="popover-divider" />
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.25rem' }}>
                    <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'alarm'} onClick={() => navigate('alarm')} style={{ justifyContent: 'center', padding: '0.45rem 0.5rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
                        <AlarmClock size={14} aria-hidden="true" />
                        {t.tools.alarm}
                      </span>
                    </button>
                    <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'timer'} onClick={() => navigate('timer')} style={{ justifyContent: 'center', padding: '0.45rem 0.5rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
                        <TimerIcon size={14} aria-hidden="true" />
                        {t.tools.timer}
                      </span>
                    </button>
                    <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'stopwatch'} onClick={() => navigate('stopwatch')} style={{ justifyContent: 'center', padding: '0.45rem 0.5rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
                        <Gauge size={14} aria-hidden="true" />
                        {t.tools.stopwatch}
                      </span>
                    </button>
                    <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'blog'} onClick={() => navigate('blog')} style={{ justifyContent: 'center', padding: '0.45rem 0.5rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
                        <BookOpen size={14} aria-hidden="true" />
                        {t.nav.blog}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* Right Controls: Live Timer/Alarm Pill, Search (⌘K), 12H/24H, Theme, Language, Mobile Menu */}
        <div className="header-actions">
          {activeTimerMs !== null && activeTab !== 'timer' && (
            <button
              type="button"
              className="hero-meta-pill"
              onClick={() => navigate('timer')}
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
            </button>
          )}

          {activeAlarmCount > 0 && activeTab !== 'alarm' && (
            <button
              type="button"
              className="hero-meta-pill"
              onClick={() => navigate('alarm')}
              style={{ cursor: 'pointer' }}
              title={t.tools.alarm}
            >
              <AlarmClock size={12} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <span className="tabular-nums">{activeAlarmCount}</span>
            </button>
          )}

          <button
            type="button"
            className="search-trigger"
            onClick={onOpenSearch}
            aria-label={t.search.placeholder}
          >
            <Search size={15} aria-hidden="true" />
            <span className="search-trigger-label">
              {language === 'en' ? 'Search city' : 'Buscar ciudad'}
            </span>
            <kbd className="kbd-badge">⌘K</kbd>
          </button>

          <button
            type="button"
            className="format-toggle"
            onClick={() => setIs24Hour(!is24Hour)}
            aria-label={is24Hour ? 'Cambiar a formato 12 horas' : 'Cambiar a formato 24 horas'}
            title={is24Hour ? 'Formato 24H activo' : 'Formato 12H activo'}
          >
            {is24Hour ? '24H' : '12H'}
          </button>

          <button
            type="button"
            className="btn-icon"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
          >
            {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>

          <div className="header-dropdown-wrap">
            <button
              type="button"
              className="btn-icon"
              aria-label="Cambiar idioma"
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
              aria-label={openMenu === 'mobile' ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={openMenu === 'mobile'}
              onClick={() => setOpenMenu(openMenu === 'mobile' ? 'none' : 'mobile')}
            >
              {openMenu === 'mobile' ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>

            {openMenu === 'mobile' && (
              <div className="header-popover" role="menu" style={{ minWidth: '240px', maxHeight: '75vh', overflowY: 'auto' }}>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'home'} onClick={() => navigate('home')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Clock size={15} /> {t.nav.home}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'world-clock'} onClick={() => navigate('world-clock')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Globe size={15} /> {t.nav.worldClock}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'compare'} onClick={() => navigate('compare')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><ArrowLeftRight size={15} /> {t.nav.compare}</span>
                </button>
                <div className="popover-divider" />
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'tz-map'} onClick={() => navigate('tz-map')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Globe size={15} /> {language === 'en' ? 'Time Zone Map' : 'Mapa de Husos'}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'tz-converter'} onClick={() => navigate('tz-converter')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><ArrowLeftRight size={15} /> {language === 'en' ? 'TZ Converter' : 'Conversor (EST/CET)'}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'city-diff'} onClick={() => navigate('city-diff')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Compass size={15} /> {language === 'en' ? 'City Difference' : 'Diferencia Ciudades'}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'dst'} onClick={() => navigate('dst')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Sun size={15} /> {language === 'en' ? 'DST Clock Change' : 'Cambio de Hora (DST)'}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'unix'} onClick={() => navigate('unix')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Terminal size={15} /> Unix / Epoch</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'date-calc'} onClick={() => navigate('date-calc')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><CalendarDays size={15} /> {language === 'en' ? 'Date & Business Days' : 'Calculadora Fechas'}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'calendar'} onClick={() => navigate('calendar')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Calendar size={15} /> {language === 'en' ? 'Calendar & Holidays' : 'Calendario y Feriados'}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'age'} onClick={() => navigate('age')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Cake size={15} /> {language === 'en' ? 'Age Calculator' : 'Calculadora Edad'}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'sun-moon'} onClick={() => navigate('sun-moon')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Sunrise size={15} /> {language === 'en' ? 'Sun & Moon Phases' : 'Sol y Fases Lunares'}</span>
                </button>
                <div className="popover-divider" />
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'alarm'} onClick={() => navigate('alarm')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><AlarmClock size={15} /> {t.tools.alarm}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'timer'} onClick={() => navigate('timer')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><TimerIcon size={15} /> {t.tools.timer}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'stopwatch'} onClick={() => navigate('stopwatch')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Gauge size={15} /> {t.tools.stopwatch}</span>
                </button>
                <div className="popover-divider" />
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'blog'} onClick={() => navigate('blog')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><BookOpen size={15} /> {t.nav.blog}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'about'} onClick={() => navigate('about')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Info size={15} /> {t.about.title}</span>
                </button>
                <button type="button" role="menuitem" className="popover-item" data-active={activeTab === 'privacy'} onClick={() => navigate('privacy')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}><Shield size={15} /> {t.privacy.title}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
