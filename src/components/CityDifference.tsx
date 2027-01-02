import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Plane, Compass, Sun, Moon, CalendarClock } from 'lucide-react';
import { CITIES_DATABASE, City } from '../data/cities';
import { PSEO_CITY_DIFF_PAIRS } from '../data/pseoPairs';
import { getCityDiffPairPath, isModifiedClick } from '../lib/routes';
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
import { COMMON_TOOL_UI, CITY_DIFF_UI, localizePeriod } from '../data/uiToolsTranslations';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

interface CityDifferenceProps {
  is24Hour: boolean;
  initialCityA?: City;
  initialCityB?: City;
  onOpenInPlanner?: (cityIds: string[]) => void;
  onSelectPairRoute?: (cityAId: string, cityBId: string) => void;
}

const POPULAR_CITY_PAIRS: Array<{ a: string; b: string }> = [
  { a: 'new-york', b: 'london' },
  { a: 'santo-domingo', b: 'madrid' },
  { a: 'mexico-city', b: 'madrid' },
  { a: 'los-angeles', b: 'tokyo' },
  { a: 'miami', b: 'buenos-aires' },
  { a: 'london', b: 'sydney' }
];

function formatHourSimple(
  totalMins: number,
  is24Hour: boolean,
  amLabel: string,
  pmLabel: string
): { text: string; dayShift: number } {
  const dayShift = Math.floor(totalMins / 1440);
  const norm = ((totalMins % 1440) + 1440) % 1440;
  const h = Math.floor(norm / 60);
  const m = norm % 60;
  const mStr = m.toString().padStart(2, '0');
  if (is24Hour) {
    return { text: `${h.toString().padStart(2, '0')}:${mStr}`, dayShift };
  }
  const period = h >= 12 ? pmLabel : amLabel;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return { text: `${h12}:${mStr} ${period}`, dayShift };
}

export const CityDifference: React.FC<CityDifferenceProps> = ({
  is24Hour,
  initialCityA,
  initialCityB,
  onOpenInPlanner,
  onSelectPairRoute
}) => {
  const { language, languageInfo } = useLanguage();
  const common = COMMON_TOOL_UI[language] ?? COMMON_TOOL_UI.en;
  const ui = CITY_DIFF_UI[language] ?? CITY_DIFF_UI.en;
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
    initialCityB?.id || (initialCityA?.id === 'madrid' ? 'new-york' : 'madrid')
  );

  useEffect(() => {
    if (initialCityA?.id) setCityAId(initialCityA.id);
    if (initialCityB?.id) setCityBId(initialCityB.id);
  }, [initialCityA?.id, initialCityB?.id]);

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
      return ui.sameTimeSummary(nameA, nameB);
    }
    const abs = Math.abs(diffMinutes);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    const dur = m > 0 ? `${h}${common.units.h} ${m}${common.units.m}` : `${h}${common.units.h}`;
    if (diffMinutes > 0) {
      return ui.aheadSummary(nameA, nameB, dur);
    }
    return ui.behindSummary(nameA, nameB, dur);
  }, [diffMinutes, ui, nameA, nameB, common.units.h, common.units.m]);

  const diffShort = useMemo(() => {
    if (diffMinutes === 0) return `0${common.units.h}`;
    const sign = diffMinutes > 0 ? '+' : '-';
    const abs = Math.abs(diffMinutes);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return m > 0 ? `${sign}${h}${common.units.h} ${m}${common.units.m}` : `${sign}${h}${common.units.h}`;
  }, [diffMinutes, common.units.h, common.units.m]);

  const currentHourA = timeA.hours;
  const rows24h = useMemo(() => {
    return Array.from({ length: 24 }, (_, hour) => {
      const a = formatHourSimple(hour * 60, is24Hour, common.am, common.pm);
      const bMins = hour * 60 + diffMinutes;
      const b = formatHourSimple(bMins, is24Hour, common.am, common.pm);
      const bHour = Math.floor((((bMins % 1440) + 1440) % 1440) / 60);
      const isOverlap = hour >= 9 && hour < 18 && bHour >= 9 && bHour < 18;
      return { hour, a, b, isOverlap };
    });
  }, [diffMinutes, is24Hour, common.am, common.pm]);

  const overlapCount = useMemo(() => rows24h.filter((r) => r.isOverlap).length, [rows24h]);

  const cityById = useMemo(() => new Map(CITIES_DATABASE.map((c) => [c.id, c])), []);

  return (
    <section className="tool-page" aria-label={ui.ariaLabel}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <ArrowLeftRight size={13} aria-hidden="true" />
          <span>{ui.eyebrow}</span>
        </span>
        <h1 className="tool-title">
          {nameA} ↔ {nameB}
        </h1>
        <p className="tool-subtitle">{diffSummary}.</p>
      </header>

      {/* Popular Pairs (Crawlable internal links) */}
      <div className="tool-presets-bar">
        {POPULAR_CITY_PAIRS.map((pair) => {
          const cA = cityById.get(pair.a);
          const cB = cityById.get(pair.b);
          const labelA = cA ? getTranslatedCity(cA, language) : pair.a;
          const labelB = cB ? getTranslatedCity(cB, language) : pair.b;
          return (
            <a
              key={`${pair.a}-${pair.b}`}
              href={getCityDiffPairPath(pair.a, pair.b)}
              className="tool-preset-chip"
              style={{ textDecoration: 'none' }}
              data-active={cityAId === pair.a && cityBId === pair.b}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                setCityAId(pair.a);
                setCityBId(pair.b);
                onSelectPairRoute?.(pair.a, pair.b);
              }}
            >
              {labelA} ↔ {labelB}
            </a>
          );
        })}
      </div>

      {/* Live Dual City Cards */}
      <div className="surface-card tool-stage-card">
        <div className="tool-pair-grid">
          <div className="tool-pane">
            <span className="tool-pane-label">{ui.originLabel}</span>
            <select
              className="tool-select"
              value={cityAId}
              onChange={(e) => setCityAId(e.target.value)}
              aria-label={ui.selectFirstAria}
            >
              {sortedCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {getTranslatedCity(c, language)} — {getTranslatedCountry(c.countryCode, languageInfo.locale, c.country)}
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
                  {localizePeriod(timeA.period, language)}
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
            title={ui.swapCities}
            aria-label={ui.swapCities}
          >
            <ArrowLeftRight size={17} aria-hidden="true" />
          </button>

          <div className="tool-pane">
            <span className="tool-pane-label">{ui.destLabel}</span>
            <select
              className="tool-select"
              value={cityBId}
              onChange={(e) => setCityBId(e.target.value)}
              aria-label={ui.selectSecondAria}
            >
              {sortedCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {getTranslatedCity(c, language)} — {getTranslatedCountry(c.countryCode, languageInfo.locale, c.country)}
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
                  {localizePeriod(timeB.period, language)}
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
              <span>{ui.openInPlanner}</span>
            </button>
          </div>
        )}
      </div>

      {/* Geodesic & Business Overlap Telemetry */}
      <div className="tool-metrics-grid">
        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <ArrowLeftRight size={13} aria-hidden="true" />
            {ui.timeDiffLabel}
          </span>
          <span className="tool-metric-value">{diffShort}</span>
          <span className="tool-metric-sub">
            {formatOffsetMinutes(offsetA)} → {formatOffsetMinutes(offsetB)}
          </span>
        </div>

        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Compass size={13} aria-hidden="true" />
            {ui.distanceLabel}
          </span>
          <span className="tool-metric-value">{distanceKm.toLocaleString(languageInfo.locale)} {common.units.km}</span>
          <span className="tool-metric-sub">{distanceMiles.toLocaleString(languageInfo.locale)} {common.units.mi}</span>
        </div>

        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Plane size={13} aria-hidden="true" />
            {ui.estFlightLabel}
          </span>
          <span className="tool-metric-value">
            {distanceKm === 0 ? '—' : `${flight.hours}${common.units.h} ${flight.minutes}${common.units.m}`}
          </span>
          <span className="tool-metric-sub">
            {ui.flightSub}
          </span>
        </div>

        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Sun size={13} aria-hidden="true" />
            {ui.sharedWorkLabel}
          </span>
          <span className="tool-metric-value">
            {overlapCount}{common.units.h} / {ui.perDaySuffix}
          </span>
          <span className="tool-metric-sub">
            {ui.overlapSub}
          </span>
        </div>
      </div>

      {/* 24h Side-by-Side Table */}
      <div className="surface-card tool-table-card">
        <div className="tool-table-header">
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
              {ui.tableTitle(nameA, nameB)}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              {ui.tableSubtitle}
            </p>
          </div>
          <span className="tool-badge tool-badge--open">
            {ui.overlapBadge(overlapCount, common.units.h)}
          </span>
        </div>

        <div className="tool-table-scroll">
          <table className="tool-table">
            <thead>
              <tr>
                <th>{nameA} ({formatOffsetMinutes(offsetA)})</th>
                <th>{nameB} ({formatOffsetMinutes(offsetB)})</th>
                <th>{ui.statusCol}</th>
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
                        {common.now}
                      </span>
                    )}
                  </td>
                  <td className="mono" style={{ fontWeight: 600 }}>
                    {row.b.text}
                    {row.b.dayShift !== 0 && (
                      <span style={{ marginLeft: '0.45rem', fontSize: '0.72rem', color: 'var(--status-solar)' }}>
                        {row.b.dayShift > 0 ? common.units.plus1d : common.units.minus1d}
                      </span>
                    )}
                  </td>
                  <td>
                    {row.isOverlap ? (
                      <span className="tool-badge tool-badge--open">
                        {ui.businessOverlap}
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
      <div className="surface-card" style={{ padding: '1.25rem 1.4rem', marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {PSEO_CITY_DIFF_PAIRS.map((p) => {
            const cA = cityById.get(p.a);
            const cB = cityById.get(p.b);
            const labelA = cA ? getTranslatedCity(cA, language) : p.a;
            const labelB = cB ? getTranslatedCity(cB, language) : p.b;
            const isCurrent =
              (cityAId === p.a && cityBId === p.b) || (cityAId === p.b && cityBId === p.a);
            return (
              <a
                key={`${p.a}-${p.b}`}
                href={getCityDiffPairPath(p.a, p.b)}
                className="tool-preset-chip"
                style={{ textDecoration: 'none', fontSize: '0.8rem' }}
                data-active={isCurrent}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  setCityAId(p.a);
                  setCityBId(p.b);
                  onSelectPairRoute?.(p.a, p.b);
                }}
              >
                {labelA} ↔ {labelB}
              </a>
            );
          })}
        </div>
      </div>
      <ToolGuide toolId="city-diff" />
    </section>
  );
};
