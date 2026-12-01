import React, { useMemo, useState } from 'react';
import { Sun, Clock, AlertTriangle, CheckCircle2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { CITIES_DATABASE, City } from '../data/cities';
import { findNextDstTransition, formatOffsetMinutes } from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { useLanguage, getTranslatedCity, getTranslatedCountry } from '../lib/i18n.tsx';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

interface DstTrackerProps {
  initialCity?: City;
}

const QUICK_DST_CITIES = [
  'new-york',
  'madrid',
  'london',
  'santo-domingo',
  'mexico-city',
  'santiago',
  'sydney',
  'tokyo',
  'buenos-aires'
];

function formatCountdown(ms: number): { days: number; hours: number; minutes: number; seconds: number } {
  const safe = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return { days, hours, minutes, seconds };
}

export const DstTracker: React.FC<DstTrackerProps> = ({ initialCity }) => {
  const { language, languageInfo } = useLanguage();
  const isEn = language === 'en';
  const nowTs = useClock();
  const nowDate = useMemo(() => new Date(nowTs), [nowTs]);

  const sortedCities = useMemo(
    () =>
      [...CITIES_DATABASE].sort((a, b) =>
        getTranslatedCity(a, language).localeCompare(getTranslatedCity(b, language))
      ),
    [language]
  );

  const [selectedCityId, setSelectedCityId] = useState<string>(initialCity?.id || 'new-york');
  const city = useMemo(
    () => CITIES_DATABASE.find((c) => c.id === selectedCityId) || CITIES_DATABASE[0],
    [selectedCityId]
  );

  const dayKey = `${nowDate.getUTCFullYear()}-${nowDate.getUTCMonth()}-${nowDate.getUTCDate()}`;

  const dstInfo = useMemo(
    () => findNextDstTransition(city.timezone, new Date(nowTs)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [city.timezone, dayKey]
  );

  const usDst = useMemo(
    () => findNextDstTransition('America/New_York', new Date(nowTs)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dayKey]
  );
  const euDst = useMemo(
    () => findNextDstTransition('Europe/Madrid', new Date(nowTs)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dayKey]
  );

  const globalOverview = useMemo(() => {
    const ids = ['new-york', 'los-angeles', 'london', 'madrid', 'sydney', 'santiago', 'santo-domingo', 'mexico-city', 'tokyo'];
    return ids
      .map((id) => CITIES_DATABASE.find((c) => c.id === id))
      .filter((c): c is City => Boolean(c))
      .map((c) => ({
        city: c,
        info: findNextDstTransition(c.timezone, new Date(nowTs))
      }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayKey]);

  const countdown = useMemo(() => {
    if (!dstInfo.nextTransition) return null;
    return formatCountdown(dstInfo.nextTransition.getTime() - nowTs);
  }, [dstInfo.nextTransition, nowTs]);

  const formatTransitionDate = (date: Date, tz: string) =>
    new Intl.DateTimeFormat(languageInfo.locale, {
      timeZone: tz,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);

  const cityName = getTranslatedCity(city, language);
  const countryName = getTranslatedCountry(city.countryCode, languageInfo.locale, city.country);

  const usEuGapDays = useMemo(() => {
    if (!usDst.nextTransition || !euDst.nextTransition) return null;
    return Math.round(
      Math.abs(euDst.nextTransition.getTime() - usDst.nextTransition.getTime()) / 86_400_000
    );
  }, [usDst.nextTransition, euDst.nextTransition]);

  return (
    <section className="tool-page" aria-label={isEn ? 'Daylight Saving Time Tracker' : 'Detector de Cambio de Hora (DST)'}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <Sun size={13} aria-hidden="true" />
          <span>{isEn ? 'DST & Clock Change Detector' : 'Detector de Cambio de Hora (DST)'}</span>
        </span>
        <h1 className="tool-title">
          {isEn ? `Daylight Saving Time in ${cityName}` : `Cambio de hora en ${cityName}`}
        </h1>
        <p className="tool-subtitle">
          {isEn
            ? 'Find out instantly whether a country observes Daylight Saving Time, when clocks move forward or back, and track the exact live countdown.'
            : 'Descubre al instante si un país cambia la hora, la fecha exacta en que se adelanta o atrasa el reloj y la cuenta regresiva en vivo.'}
        </p>
      </header>

      {/* Quick Country/City Selector Chips */}
      <div className="tool-presets-bar">
        {QUICK_DST_CITIES.map((id) => {
          const c = CITIES_DATABASE.find((x) => x.id === id);
          if (!c) return null;
          return (
            <button
              key={c.id}
              type="button"
              className="tool-preset-chip"
              data-active={selectedCityId === c.id}
              onClick={() => setSelectedCityId(c.id)}
            >
              {getTranslatedCity(c, language)}
            </button>
          );
        })}
      </div>

      {/* Main DST Status & Countdown Card */}
      <div className="surface-card tool-stage-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ minWidth: '240px', flex: '1 1 280px' }}>
            <label htmlFor="dst-city-select" className="tool-pane-label" style={{ display: 'block', marginBottom: '0.4rem' }}>
              {isEn ? 'Select City or Country' : 'Seleccionar ciudad o país'}
            </label>
            <select
              id="dst-city-select"
              className="tool-select"
              value={selectedCityId}
              onChange={(e) => setSelectedCityId(e.target.value)}
            >
              {sortedCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {getTranslatedCity(c, language)} — {c.country} ({c.timezone})
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span className="tool-badge tool-badge--muted">{city.timezone}</span>
            <span className="tool-badge tool-badge--accent">
              {formatOffsetMinutes(dstInfo.currentOffsetMinutes)}
            </span>
            <span className={`tool-badge ${dstInfo.hasDst ? (dstInfo.isDstActive ? 'tool-badge--solar' : 'tool-badge--accent') : 'tool-badge--open'}`}>
              {dstInfo.hasDst
                ? dstInfo.isDstActive
                  ? isEn
                    ? 'DST Active (Summer)'
                    : 'Horario de Verano Activo'
                  : isEn
                    ? 'Standard Time (Winter)'
                    : 'Horario Estándar (Invierno)'
                : isEn
                  ? 'No DST (Fixed Year-Round)'
                  : 'Sin cambio de hora'}
            </span>
          </div>
        </div>

        {dstInfo.hasDst && dstInfo.nextTransition && countdown ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              {dstInfo.direction === 'forward' ? (
                <ArrowUpRight size={22} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
              ) : (
                <ArrowDownRight size={22} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              )}
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                {dstInfo.direction === 'forward'
                  ? isEn
                    ? `Clocks spring forward +${Math.abs(dstInfo.deltaMinutes)} min`
                    : `Los relojes se adelantan +${Math.abs(dstInfo.deltaMinutes)} min`
                  : isEn
                    ? `Clocks fall back -${Math.abs(dstInfo.deltaMinutes)} min`
                    : `Los relojes se atrasan -${Math.abs(dstInfo.deltaMinutes)} min`}
                <span style={{ color: 'var(--ink-secondary)', fontWeight: 500 }}>
                  {' '}({formatOffsetMinutes(dstInfo.fromOffsetMinutes)} → {formatOffsetMinutes(dstInfo.toOffsetMinutes)})
                </span>
              </div>
            </div>

            <div style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', textTransform: 'capitalize' }}>
              <Clock size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.4rem' }} aria-hidden="true" />
              {formatTransitionDate(dstInfo.nextTransition, city.timezone)}
            </div>

            <div className="countdown-grid" aria-live="off">
              <div className="countdown-box">
                <div className="countdown-num">{countdown.days}</div>
                <div className="countdown-unit">{isEn ? 'Days' : 'Días'}</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{countdown.hours.toString().padStart(2, '0')}</div>
                <div className="countdown-unit">{isEn ? 'Hours' : 'Horas'}</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{countdown.minutes.toString().padStart(2, '0')}</div>
                <div className="countdown-unit">{isEn ? 'Min' : 'Min'}</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num" style={{ color: 'var(--accent-primary)' }}>
                  {countdown.seconds.toString().padStart(2, '0')}
                </div>
                <div className="countdown-unit">{isEn ? 'Sec' : 'Seg'}</div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.5rem 0' }}>
            <CheckCircle2 size={22} style={{ color: 'var(--status-open)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--ink-primary)', marginBottom: '0.25rem' }}>
                {isEn
                  ? `${cityName} (${countryName}) does not observe Daylight Saving Time`
                  : `${cityName} (${countryName}) no aplica cambio de hora`}
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                {isEn
                  ? `Clocks remain fixed at ${formatOffsetMinutes(dstInfo.currentOffsetMinutes)} all year round. Note that time differences with countries that use DST (like the US or Europe) still shift twice a year.`
                  : `El reloj se mantiene fijo en ${formatOffsetMinutes(dstInfo.currentOffsetMinutes)} durante todo el año. Ten en cuenta que la diferencia horaria con países que sí usan DST (como EE. UU. o Europa) cambia dos veces al año.`}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* US vs Europe Mismatch Alert */}
      {usDst.nextTransition && euDst.nextTransition && usEuGapDays !== null && (
        <div className="tool-callout tool-callout--solar" role="note">
          <AlertTriangle size={17} style={{ color: 'var(--status-solar)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>
            <strong>{isEn ? 'US vs. Europe DST Gap Alert:' : 'Alerta de desfase EE. UU. vs. Europa:'}</strong>{' '}
            {isEn
              ? `The US changes clocks on ${new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }).format(usDst.nextTransition)} while Europe changes on ${new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'Europe/Madrid' }).format(euDst.nextTransition)} (${usEuGapDays} days apart). During those weeks, New York ↔ Madrid/London meetings shift by 1 hour.`
              : `EE. UU. cambia la hora el ${new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/New_York' }).format(usDst.nextTransition)} y Europa el ${new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Madrid' }).format(euDst.nextTransition)} (${usEuGapDays} días de diferencia). Durante esas semanas, las reuniones entre América y Europa se desplazan 1 hora.`}
          </div>
        </div>
      )}

      {/* Global DST Overview Table */}
      <div className="surface-card tool-table-card">
        <div className="tool-table-header">
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
            {isEn ? 'Upcoming Global Clock Changes' : 'Próximos cambios de hora en el mundo'}
          </h2>
        </div>

        <div className="tool-table-scroll">
          <table className="tool-table">
            <thead>
              <tr>
                <th>{isEn ? 'City / Region' : 'Ciudad / Región'}</th>
                <th>{isEn ? 'Current Offset' : 'UTC Actual'}</th>
                <th>{isEn ? 'Next Change' : 'Próximo cambio'}</th>
                <th>{isEn ? 'Adjustment' : 'Ajuste'}</th>
              </tr>
            </thead>
            <tbody>
              {globalOverview.map(({ city: c, info }) => (
                <tr
                  key={c.id}
                  data-selected={c.id === selectedCityId}
                  onClick={() => setSelectedCityId(c.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <td style={{ fontWeight: 600 }}>{getTranslatedCity(c, language)}</td>
                  <td className="mono">{formatOffsetMinutes(info.currentOffsetMinutes)}</td>
                  <td style={{ color: 'var(--ink-secondary)', textTransform: 'capitalize' }}>
                    {info.nextTransition
                      ? new Intl.DateTimeFormat(languageInfo.locale, {
                          timeZone: c.timezone,
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        }).format(info.nextTransition)
                      : isEn
                        ? 'None (fixed)'
                        : 'Sin cambio (fijo)'}
                  </td>
                  <td>
                    {info.direction ? (
                      <span className={`tool-badge ${info.direction === 'forward' ? 'tool-badge--solar' : 'tool-badge--accent'}`}>
                        {info.direction === 'forward' ? '+1h' : '-1h'}
                      </span>
                    ) : (
                      <span className="tool-badge tool-badge--open">{isEn ? 'Fixed' : 'Fijo'}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <ToolGuide toolId="dst" />
    </section>
  );
};
