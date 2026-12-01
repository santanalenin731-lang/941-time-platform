import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Plane, Compass, Sun, Moon, CalendarClock } from 'lucide-react';
import { CITIES_DATABASE, City } from '../data/cities';
import {
  getTimeInTimezoneAt,
  getOffsetMinutesForTimezone,
  formatOffsetMinutes,
  calculateSunTimes,
  haversineDistanceKm,
  estimateFlightDuration
} from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { useLanguage, getTranslatedCity, getTranslatedCountry } from '../lib/i18n.tsx';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

interface CityDifferenceProps {
  is24Hour: boolean;
  initialCityA?: City;
  onOpenInPlanner?: (cityIds: string[]) => void;
}

const POPULAR_CITY_PAIRS: Array<{ a: string; b: string; label: string }> = [
  { a: 'new-york', b: 'london', label: 'New York ↔ London' },
  { a: 'santo-domingo', b: 'madrid', label: 'Santo Domingo ↔ Madrid' },
  { a: 'mexico-city', b: 'madrid', label: 'CDMX ↔ Madrid' },
  { a: 'los-angeles', b: 'tokyo', label: 'Los Angeles ↔ Tokyo' },
  { a: 'miami', b: 'buenos-aires', label: 'Miami ↔ Buenos Aires' },
  { a: 'london', b: 'sydney', label: 'London ↔ Sydney' }
];

function formatHourSimple(totalMins: number, is24Hour: boolean): { text: string; dayShift: number } {
  const dayShift = Math.floor(totalMins / 1440);
  const norm = ((totalMins % 1440) + 1440) % 1440;
  const h = Math.floor(norm / 60);
  const m = norm % 60;
  const mStr = m.toString().padStart(2, '0');
  if (is24Hour) {
    return { text: `${h.toString().padStart(2, '0')}:${mStr}`, dayShift };
  }
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return { text: `${h12}:${mStr} ${period}`, dayShift };
}

export const CityDifference: React.FC<CityDifferenceProps> = ({
  is24Hour,
  initialCityA,
  onOpenInPlanner
}) => {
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

  const [cityAId, setCityAId] = useState<string>(initialCityA?.id || 'santo-domingo');
  const [cityBId, setCityBId] = useState<string>(
    initialCityA?.id === 'madrid' ? 'new-york' : 'madrid'
  );

  const cityA = useMemo(
    () => CITIES_DATABASE.find((c) => c.id === cityAId) || CITIES_DATABASE[0],
    [cityAId]
  );
  const cityB = useMemo(
    () => CITIES_DATABASE.find((c) => c.id === cityBId) || CITIES_DATABASE[1],
    [cityBId]
  );

  const timeA = useMemo(
    () => getTimeInTimezoneAt(cityA.timezone, nowDate, is24Hour, true, languageInfo.locale),
    [cityA.timezone, nowDate, is24Hour, languageInfo.locale]
  );
  const timeB = useMemo(
    () => getTimeInTimezoneAt(cityB.timezone, nowDate, is24Hour, true, languageInfo.locale),
    [cityB.timezone, nowDate, is24Hour, languageInfo.locale]
  );

  const offsetA = getOffsetMinutesForTimezone(cityA.timezone, nowDate);
  const offsetB = getOffsetMinutesForTimezone(cityB.timezone, nowDate);
  const diffMinutes = offsetB - offsetA;

  const sunA = useMemo(
    () => calculateSunTimes(cityA.lat, cityA.lng, cityA.timezone, nowDate),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cityA.id, nowDate.getUTCDate()]
  );
  const sunB = useMemo(
    () => calculateSunTimes(cityB.lat, cityB.lng, cityB.timezone, nowDate),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cityB.id, nowDate.getUTCDate()]
  );

  const distanceKm = useMemo(
    () => haversineDistanceKm(cityA.lat, cityA.lng, cityB.lat, cityB.lng),
    [cityA.lat, cityA.lng, cityB.lat, cityB.lng]
  );
  const distanceMiles = Math.round(distanceKm * 0.621371);
  const flight = useMemo(() => estimateFlightDuration(distanceKm), [distanceKm]);

  const nameA = getTranslatedCity(cityA, language);
  const nameB = getTranslatedCity(cityB, language);
  const countryA = getTranslatedCountry(cityA.countryCode, languageInfo.locale, cityA.country);
  const countryB = getTranslatedCountry(cityB.countryCode, languageInfo.locale, cityB.country);

  const diffSummary = useMemo(() => {
    if (diffMinutes === 0) {
      return isEn ? `${nameB} is in the same time zone as ${nameA}` : `${nameB} tiene la misma hora que ${nameA}`;
    }
    const abs = Math.abs(diffMinutes);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    const dur = m > 0 ? `${h}h ${m}m` : `${h}h`;
    if (diffMinutes > 0) {
      return isEn ? `${nameB} is ${dur} ahead of ${nameA}` : `${nameB} va ${dur} por delante de ${nameA}`;
    }
    return isEn ? `${nameB} is ${dur} behind ${nameA}` : `${nameB} va ${dur} por detrás de ${nameA}`;
  }, [diffMinutes, isEn, nameA, nameB]);

  const diffShort = useMemo(() => {
    if (diffMinutes === 0) return '0h';
    const sign = diffMinutes > 0 ? '+' : '-';
    const abs = Math.abs(diffMinutes);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return m > 0 ? `${sign}${h}h ${m}m` : `${sign}${h}h`;
  }, [diffMinutes]);

  const currentHourA = timeA.hours;
  const rows24h = useMemo(() => {
    return Array.from({ length: 24 }, (_, hour) => {
      const a = formatHourSimple(hour * 60, is24Hour);
      const bMins = hour * 60 + diffMinutes;
      const b = formatHourSimple(bMins, is24Hour);
      const bHour = Math.floor((((bMins % 1440) + 1440) % 1440) / 60);
      const isOverlap = hour >= 9 && hour < 18 && bHour >= 9 && bHour < 18;
      return { hour, a, b, isOverlap };
    });
  }, [diffMinutes, is24Hour]);

  const overlapCount = useMemo(() => rows24h.filter((r) => r.isOverlap).length, [rows24h]);

  return (
    <section className="tool-page" aria-label={isEn ? 'City to City Time Difference' : 'Diferencia Horaria entre Ciudades'}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <ArrowLeftRight size={13} aria-hidden="true" />
          <span>{isEn ? 'City-to-City Difference' : 'Diferencia Horaria Ciudad ↔ Ciudad'}</span>
        </span>
        <h1 className="tool-title">
          {nameA} ↔ {nameB}
        </h1>
        <p className="tool-subtitle">{diffSummary}.</p>
      </header>

      {/* Popular Pairs */}
      <div className="tool-presets-bar">
        {POPULAR_CITY_PAIRS.map((pair) => (
          <button
            key={pair.label}
            type="button"
            className="tool-preset-chip"
            data-active={cityAId === pair.a && cityBId === pair.b}
            onClick={() => {
              setCityAId(pair.a);
              setCityBId(pair.b);
            }}
          >
            {pair.label}
          </button>
        ))}
      </div>

      {/* Live Dual City Cards */}
      <div className="surface-card tool-stage-card">
        <div className="tool-pair-grid">
          <div className="tool-pane">
            <span className="tool-pane-label">{isEn ? 'Origin City' : 'Ciudad A'}</span>
            <select
              className="tool-select"
              value={cityAId}
              onChange={(e) => setCityAId(e.target.value)}
              aria-label={isEn ? 'Select first city' : 'Seleccionar primera ciudad'}
            >
              {sortedCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {getTranslatedCity(c, language)} — {c.country}
                </option>
              ))}
            </select>

            <div className="tool-clock-readout">
              {timeA.hoursStr}:{timeA.minutesStr}
              <span style={{ fontSize: '0.52em', color: 'var(--accent-primary)', marginLeft: '0.15rem' }}>
                :{timeA.secondsStr}
              </span>
              {!is24Hour && timeA.period && (
                <span style={{ fontSize: '0.45em', color: 'var(--ink-secondary)', marginLeft: '0.35rem', fontFamily: 'var(--font-display)' }}>
                  {timeA.period}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tool-metric-sub" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                {sunA.isDaylight ? (
                  <Sun size={14} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
                ) : (
                  <Moon size={14} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                )}
                {countryA}
              </span>
              <span className="tool-badge tool-badge--muted">{formatOffsetMinutes(offsetA)}</span>
            </div>
          </div>

          <button
            type="button"
            className="tool-swap-btn"
            onClick={() => {
              setCityAId(cityBId);
              setCityBId(cityAId);
            }}
            title={isEn ? 'Swap cities' : 'Intercambiar ciudades'}
            aria-label={isEn ? 'Swap cities' : 'Intercambiar ciudades'}
          >
            <ArrowLeftRight size={17} aria-hidden="true" />
          </button>

          <div className="tool-pane">
            <span className="tool-pane-label">{isEn ? 'Destination City' : 'Ciudad B'}</span>
            <select
              className="tool-select"
              value={cityBId}
              onChange={(e) => setCityBId(e.target.value)}
              aria-label={isEn ? 'Select second city' : 'Seleccionar segunda ciudad'}
            >
              {sortedCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {getTranslatedCity(c, language)} — {c.country}
                </option>
              ))}
            </select>

            <div className="tool-clock-readout tool-clock-readout--accent">
              {timeB.hoursStr}:{timeB.minutesStr}
              <span style={{ fontSize: '0.52em', opacity: 0.85, marginLeft: '0.15rem' }}>
                :{timeB.secondsStr}
              </span>
              {!is24Hour && timeB.period && (
                <span style={{ fontSize: '0.45em', color: 'var(--ink-secondary)', marginLeft: '0.35rem', fontFamily: 'var(--font-display)' }}>
                  {timeB.period}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tool-metric-sub" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                {sunB.isDaylight ? (
                  <Sun size={14} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
                ) : (
                  <Moon size={14} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                )}
                {countryB}
              </span>
              <span className="tool-badge tool-badge--accent">{formatOffsetMinutes(offsetB)}</span>
            </div>
          </div>
        </div>

        {onOpenInPlanner && (
          <div style={{ marginTop: '1.15rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenInPlanner([cityA.id, cityB.id])}
            >
              <CalendarClock size={15} aria-hidden="true" />
              <span>{isEn ? 'Open in Meeting Planner' : 'Abrir en Planificador de Reuniones'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Geodesic & Business Overlap Telemetry */}
      <div className="tool-metrics-grid">
        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <ArrowLeftRight size={13} aria-hidden="true" />
            {isEn ? 'Time Difference' : 'Diferencia Horaria'}
          </span>
          <span className="tool-metric-value">{diffShort}</span>
          <span className="tool-metric-sub">
            {formatOffsetMinutes(offsetA)} → {formatOffsetMinutes(offsetB)}
          </span>
        </div>

        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Compass size={13} aria-hidden="true" />
            {isEn ? 'Great-Circle Distance' : 'Distancia Geodésica'}
          </span>
          <span className="tool-metric-value">{distanceKm.toLocaleString()} km</span>
          <span className="tool-metric-sub">{distanceMiles.toLocaleString()} mi</span>
        </div>

        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Plane size={13} aria-hidden="true" />
            {isEn ? 'Est. Direct Flight' : 'Vuelo Directo Est.'}
          </span>
          <span className="tool-metric-value">
            {distanceKm === 0 ? '—' : `${flight.hours}h ${flight.minutes}m`}
          </span>
          <span className="tool-metric-sub">
            {isEn ? 'Commercial cruise (~840 km/h)' : 'Crucero comercial (~840 km/h)'}
          </span>
        </div>

        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Sun size={13} aria-hidden="true" />
            {isEn ? 'Shared Work Hours' : 'Horario Laboral Común'}
          </span>
          <span className="tool-metric-value">
            {overlapCount}h / {isEn ? 'day' : 'día'}
          </span>
          <span className="tool-metric-sub">
            {isEn ? 'Overlap between 9:00 and 18:00' : 'Cruce entre 9:00 y 18:00'}
          </span>
        </div>
      </div>

      {/* 24h Side-by-Side Table */}
      <div className="surface-card tool-table-card">
        <div className="tool-table-header">
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
              {isEn ? `24-Hour Comparison: ${nameA} & ${nameB}` : `Tabla 24 horas: ${nameA} y ${nameB}`}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              {isEn
                ? 'Current hour is highlighted in blue. Shared business hours (9:00–18:00) in green.'
                : 'La hora actual está en azul. Las horas laborales compartidas (9:00–18:00) en verde.'}
            </p>
          </div>
          <span className="tool-badge tool-badge--open">
            {overlapCount}h {isEn ? 'overlap' : 'en común'}
          </span>
        </div>

        <div className="tool-table-scroll">
          <table className="tool-table">
            <thead>
              <tr>
                <th>{nameA} ({formatOffsetMinutes(offsetA)})</th>
                <th>{nameB} ({formatOffsetMinutes(offsetB)})</th>
                <th>{isEn ? 'Status' : 'Estado'}</th>
              </tr>
            </thead>
            <tbody>
              {rows24h.map((row) => (
                <tr
                  key={row.hour}
                  data-selected={row.hour === currentHourA}
                  data-overlap={row.isOverlap}
                >
                  <td className="mono" style={{ fontWeight: row.hour === currentHourA ? 700 : 500 }}>
                    {row.a.text}
                    {row.hour === currentHourA && (
                      <span className="tool-badge tool-badge--accent" style={{ marginLeft: '0.5rem' }}>
                        {isEn ? 'Now' : 'Ahora'}
                      </span>
                    )}
                  </td>
                  <td className="mono" style={{ fontWeight: 600 }}>
                    {row.b.text}
                    {row.b.dayShift !== 0 && (
                      <span style={{ marginLeft: '0.45rem', fontSize: '0.72rem', color: 'var(--status-solar)' }}>
                        {row.b.dayShift > 0 ? '+1d' : '-1d'}
                      </span>
                    )}
                  </td>
                  <td>
                    {row.isOverlap ? (
                      <span className="tool-badge tool-badge--open">
                        {isEn ? 'Business overlap' : 'Horario laboral'}
                      </span>
                    ) : (
                      <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <ToolGuide toolId="city-diff" />
    </section>
  );
};
