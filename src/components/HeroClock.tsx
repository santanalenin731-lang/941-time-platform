import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { Sunrise, Sunset, Plus, X, ArrowLeftRight, Maximize2, Minimize2 } from 'lucide-react';
import { City, CITIES_DATABASE } from '../data/cities';
import {
  getTimeInTimezoneAt,
  calculateSunTimes,
  getWeekNumber,
  getCityDstStatus
} from '../lib/timeEngine';
import { useClock, useClockCalibration } from '../lib/useClock';
import { useLanguage, getTranslatedCity, getTranslatedCountry } from '../lib/i18n.tsx';

interface HeroClockProps {
  city: City;
  is24Hour: boolean;
  showSeconds: boolean;
  onSelectCity: (city: City, source?: string) => void;
  onOpenAddPin?: () => void;
  onOpenCompare?: () => void;
  pinnedCityIds?: string[];
  onRemovePinnedCity?: (cityId: string) => void;
  isSpecificCitySelected?: boolean;
  isTransitioning?: boolean;
}

type SolarPhase = 'dawn' | 'day' | 'dusk' | 'night';

const SolarArcMini: React.FC<{ percent: number; isDaylight: boolean }> = ({ percent, isDaylight }) => {
  const clamped = Math.min(100, Math.max(0, percent));
  const angle = Math.PI * (1 - clamped / 100);
  const cx = 36 + 28 * Math.cos(angle);
  const cy = 22 - 17 * Math.sin(angle);

  return (
    <svg
      width="72"
      height="26"
      viewBox="0 0 72 26"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <line x1="4" y1="22" x2="68" y2="22" stroke="var(--border-strong)" strokeWidth="1" />
      <path
        d="M 8 22 A 28 17 0 0 1 64 22"
        stroke="var(--border-strong)"
        strokeWidth="1.25"
        strokeDasharray="2 2.5"
      />
      <circle
        cx={cx}
        cy={cy}
        r={isDaylight ? 3.5 : 2.5}
        fill={isDaylight ? 'var(--status-solar)' : 'var(--accent-primary)'}
      />
    </svg>
  );
};

export const HeroClock: React.FC<HeroClockProps> = ({
  city,
  is24Hour,
  showSeconds,
  onSelectCity,
  onOpenAddPin,
  onOpenCompare,
  pinnedCityIds = [],
  onRemovePinnedCity,
  isTransitioning = false
}) => {
  const { language, languageInfo } = useLanguage();
  const isEn = language === 'en';
  const nowTs = useClock();
  const calibration = useClockCalibration();
  const nowDate = useMemo(() => new Date(nowTs), [nowTs]);

  const [isDeskMode, setIsDeskMode] = useState(false);
  const [pixelShift, setPixelShift] = useState({ x: 0, y: 0 });

  const timeInfo = useMemo(
    () => getTimeInTimezoneAt(city.timezone, nowDate, is24Hour, showSeconds, languageInfo.locale),
    [city.timezone, nowDate, is24Hour, showSeconds, languageInfo.locale]
  );

  const dayKey = `${city.id}-${nowDate.getUTCFullYear()}-${nowDate.getUTCMonth()}-${nowDate.getUTCDate()}-${nowDate.getUTCHours()}`;
  const sunTimes = useMemo(
    () => calculateSunTimes(city.lat, city.lng, city.timezone, nowDate),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dayKey]
  );

  const dstInfo = useMemo(() => getCityDstStatus(city.timezone), [city.timezone]);
  const weekNum = useMemo(() => getWeekNumber(nowDate), [dayKey]);

  // Compute reactive solar phase for subtle atmospheric halo
  const solarPhase: SolarPhase = useMemo(() => {
    if (!sunTimes.isDaylight) return 'night';
    const pct = sunTimes.daylightPercent ?? 50;
    if (pct <= 14) return 'dawn';
    if (pct >= 86) return 'dusk';
    return 'day';
  }, [sunTimes.isDaylight, sunTimes.daylightPercent]);

  const pinnedCities = useMemo(() => {
    const map = new Map(CITIES_DATABASE.map((c) => [c.id, c]));
    return pinnedCityIds.map((id) => map.get(id)).filter((c): c is City => Boolean(c));
  }, [pinnedCityIds]);

  const toggleDeskMode = useCallback(() => {
    setIsDeskMode((prev) => {
      const next = !prev;
      if (next && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (!next && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      return next;
    });
  }, []);

  // Keyboard shortcut `F` for Desk Clock Mode & `Escape` to exit
  useEffect(() => {
    if (!onOpenCompare) return; // Skip shortcut on embedded blog widgets
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleDeskMode();
      } else if (e.key === 'Escape' && isDeskMode) {
        setIsDeskMode(false);
      }
    };
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsDeskMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [isDeskMode, onOpenCompare, toggleDeskMode]);

  // Wake Lock & gentle OLED pixel-shift while in Desk Clock Mode
  useEffect(() => {
    if (!isDeskMode) {
      setPixelShift({ x: 0, y: 0 });
      return;
    }
    let wakeLock: { release: () => Promise<void> } | null = null;
    const requestLock = async () => {
      try {
        const nav = navigator as unknown as {
          wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> };
        };
        if (nav.wakeLock) {
          wakeLock = await nav.wakeLock.request('screen');
        }
      } catch {
        // Ignore if unsupported
      }
    };
    requestLock();

    const shiftId = window.setInterval(() => {
      setPixelShift({
        x: Math.round((Math.random() - 0.5) * 10),
        y: Math.round((Math.random() - 0.5) * 10)
      });
    }, 300_000);

    return () => {
      window.clearInterval(shiftId);
      if (wakeLock) wakeLock.release().catch(() => {});
    };
  }, [isDeskMode]);

  const translatedCity = getTranslatedCity(city, language);
  const translatedCountry = getTranslatedCountry(city.countryCode, languageInfo.locale, city.country);
  const hhmm = `${timeInfo.hoursStr}:${timeInfo.minutesStr}`;

  const calibrationTitle = calibration.synced
    ? isEn
      ? `Calibrated via network time (RTT ${calibration.rttMs}ms, device offset ${calibration.offsetMs >= 0 ? '+' : ''}${calibration.offsetMs}ms)`
      : `Calibrado con hora de red (RTT ${calibration.rttMs}ms, desfase local ${calibration.offsetMs >= 0 ? '+' : ''}${calibration.offsetMs}ms)`
    : isEn
      ? 'Synchronized with local device clock'
      : 'Sincronizado con el reloj del dispositivo';

  return (
    <>
      <section
        className="hero-section"
        data-solar-phase={solarPhase}
        aria-label={isEn ? 'Primary clock' : 'Reloj principal'}
      >
        {/* Active City & Telemetry Pills */}
        <div className="hero-location-row">
          <h1 className="hero-city-title">
            {translatedCity}
            <span className="hero-country-sub"> · {translatedCountry}</span>
          </h1>
          <span className="hero-meta-pill" title={calibrationTitle}>
            <span
              className="live-dot"
              style={{ background: calibration.synced ? 'var(--status-open)' : 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <span>{dstInfo.utcOffsetString}</span>
            {calibration.synced && (
              <span style={{ opacity: 0.75 }}>· ±{Math.max(10, Math.round(calibration.rttMs / 2))}ms</span>
            )}
          </span>
          {onOpenCompare && (
            <>
              <button
                type="button"
                className="hero-meta-pill"
                onClick={onOpenCompare}
                style={{
                  cursor: 'pointer',
                  color: 'var(--accent-primary)',
                  borderColor: 'var(--accent-border)',
                  background: 'var(--accent-soft)'
                }}
              >
                <ArrowLeftRight size={12} aria-hidden="true" />
                <span>{isEn ? 'Compare' : 'Comparar'}</span>
              </button>
              <button
                type="button"
                className="hero-meta-pill"
                onClick={toggleDeskMode}
                style={{ cursor: 'pointer' }}
                title={isEn ? 'Ambient Desk Clock Mode (F)' : 'Modo Reloj de Escritorio (F)'}
                aria-label={isEn ? 'Open Desk Clock Mode' : 'Abrir modo pantalla completa'}
              >
                <Maximize2 size={12} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Master Horological Display */}
        <div
          className="hero-clock-display tabular-nums"
          data-transitioning={isTransitioning}
          aria-live="off"
        >
          <span className="hero-digits-main">{hhmm}</span>
          {showSeconds && (
            <span className="hero-digits-seconds">:{timeInfo.secondsStr}</span>
          )}
          {!is24Hour && timeInfo.period && (
            <span className="hero-period">{timeInfo.period}</span>
          )}
        </div>

        {/* Date & ISO Week */}
        <p className="hero-date-line">
          {timeInfo.dateString} · {isEn ? `Week ${weekNum}` : `Semana ${weekNum}`}
        </p>

        {/* Minimalist Solar Telemetry Pill */}
        <div className="hero-solar-strip">
          <span className="solar-metric">
            <Sunrise size={15} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
            <strong>{sunTimes.sunrise}</strong>
          </span>
          <SolarArcMini percent={sunTimes.daylightPercent ?? 50} isDaylight={sunTimes.isDaylight} />
          <span className="solar-metric">
            <Sunset size={15} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <strong>{sunTimes.sunset}</strong>
          </span>
          <span className="solar-metric" style={{ color: 'var(--ink-muted)' }}>
            <strong style={{ color: 'var(--ink-secondary)' }}>{sunTimes.dayLength}</strong>
          </span>
        </div>

        {/* Pinned Cities Strip — Single-Tab-Stop Accessible Chips */}
        {pinnedCities.length > 0 && (
          <div className="pinned-strip" aria-label={isEn ? 'Saved cities' : 'Ciudades guardadas'}>
            {pinnedCities.map((pCity) => {
              const pInfo = getTimeInTimezoneAt(pCity.timezone, nowDate, is24Hour, false, languageInfo.locale);
              const isActive = pCity.id === city.id;
              return (
                <div key={pCity.id} className="pinned-chip" data-active={isActive}>
                  <button
                    type="button"
                    className="pinned-chip-main"
                    onClick={() => onSelectCity(pCity, 'pinned_strip')}
                  >
                    <span className="pinned-chip-city" style={{ paddingRight: '1.5rem' }}>
                      {getTranslatedCity(pCity, language)}
                    </span>
                    <span
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'baseline',
                        justifyContent: 'space-between',
                        gap: '0.5rem'
                      }}
                    >
                      <span className="pinned-chip-time tabular-nums">
                        {pInfo.timeDigits}
                        {!is24Hour && pInfo.period ? ` ${pInfo.period}` : ''}
                      </span>
                      <span className="pinned-chip-meta">{pInfo.utcOffset}</span>
                    </span>
                  </button>

                  {pinnedCities.length > 1 && onRemovePinnedCity && (
                    <button
                      type="button"
                      className="pinned-remove-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemovePinnedCity(pCity.id);
                      }}
                      aria-label={`${isEn ? 'Remove' : 'Quitar'} ${getTranslatedCity(pCity, language)}`}
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}

            {pinnedCities.length < 5 && onOpenAddPin && (
              <button type="button" className="pinned-add-btn" onClick={onOpenAddPin}>
                <Plus size={15} aria-hidden="true" />
                <span>{isEn ? 'Pin city' : 'Fijar ciudad'}</span>
              </button>
            )}
          </div>
        )}
      </section>

      {/* Ambient / Desk Clock Fullscreen Mode */}
      {isDeskMode && (
        <div className="desk-clock-overlay" role="dialog" aria-modal="true" aria-label="Ambient Desk Clock">
          <button
            type="button"
            className="btn-secondary desk-clock-exit"
            onClick={toggleDeskMode}
            aria-label={isEn ? 'Exit Desk Clock Mode' : 'Salir de pantalla completa'}
          >
            <Minimize2 size={15} aria-hidden="true" />
            <span>ESC</span>
          </button>

          <div
            style={{
              transform: `translate3d(${pixelShift.x}px, ${pixelShift.y}px, 0)`,
              transition: 'transform 1.2s ease'
            }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)', fontWeight: 600, color: 'var(--ink-secondary)', marginBottom: '1rem' }}>
              {translatedCity} · <span className="mono">{dstInfo.utcOffsetString}</span>
            </div>

            <div className="tabular-nums" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.4rem' }}>
              <span className="desk-clock-digits">{hhmm}</span>
              <span className="desk-clock-seconds">:{timeInfo.secondsStr}</span>
              {!is24Hour && timeInfo.period && (
                <span className="hero-period" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>
                  {timeInfo.period}
                </span>
              )}
            </div>

            <p style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)', color: 'var(--ink-muted)', marginTop: '1.25rem', textTransform: 'capitalize' }}>
              {timeInfo.dateString}
            </p>
          </div>

          {/* Signature 9:41 AM Brand Watermark */}
          <div
            style={{
              position: 'fixed',
              bottom: '2rem',
              left: '50%',
              transform: `translate3d(calc(-50% + ${pixelShift.x}px), ${pixelShift.y}px, 0)`,
              transition: 'transform 1.2s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              opacity: 0.9
            }}
          >
            <img
              src={`${import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`}941am.PNG`}
              alt="9:41 AM"
              className="brand-logo-img"
              width={32}
              height={32}
            />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.15 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, letterSpacing: '-0.025em', color: 'var(--ink-primary)' }}>
                9:41 AM
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-primary)', fontWeight: 500 }}>
                941.am
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
