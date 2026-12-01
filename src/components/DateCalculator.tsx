import React, { useMemo, useState } from 'react';
import { CalendarDays, Plus, Minus, Briefcase, Download, CheckCircle2 } from 'lucide-react';
import {
  HOLIDAY_COUNTRIES,
  getHolidaysForCountry,
  formatIsoDate,
  parseLocalDate,
  downloadIcsFile
} from '../lib/dateAstronomy';
import { useLanguage } from '../lib/i18n.tsx';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

type CalcMode = 'duration' | 'add-sub' | 'business';

function diffYearsMonthsDays(start: Date, end: Date): { years: number; months: number; days: number } {
  const s = start <= end ? start : end;
  const e = start <= end ? end : start;
  let years = e.getFullYear() - s.getFullYear();
  let months = e.getMonth() - s.getMonth();
  let days = e.getDate() - s.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(e.getFullYear(), e.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  return { years, months, days };
}

export const DateCalculator: React.FC = () => {
  const { language, languageInfo } = useLanguage();
  const isEn = language === 'en';

  const todayIso = useMemo(() => formatIsoDate(new Date()), []);
  const plus30Iso = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return formatIsoDate(d);
  }, []);

  const [mode, setMode] = useState<CalcMode>('duration');

  // Duration & Business Days state
  const [startDate, setStartDate] = useState<string>(todayIso);
  const [endDate, setEndDate] = useState<string>(plus30Iso);
  const [includeEndDate, setIncludeEndDate] = useState<boolean>(false);

  // Add/Subtract state
  const [baseDate, setBaseDate] = useState<string>(todayIso);
  const [deltaDays, setDeltaDays] = useState<number>(90);
  const [operation, setOperation] = useState<'add' | 'sub'>('add');
  const [onlyBusinessAdd, setOnlyBusinessAdd] = useState<boolean>(false);

  // Business country state
  const [countryCode, setCountryCode] = useState<string>('DO');

  // Compute Duration
  const durationResult = useMemo(() => {
    const s = parseLocalDate(startDate);
    const e = parseLocalDate(endDate);
    const rawDays = Math.round(Math.abs(e.getTime() - s.getTime()) / 86_400_000);
    const totalDays = rawDays + (includeEndDate ? 1 : 0);
    const effectiveEnd = new Date(Math.max(s.getTime(), e.getTime()));
    if (includeEndDate) effectiveEnd.setDate(effectiveEnd.getDate() + 1);
    const effectiveStart = new Date(Math.min(s.getTime(), e.getTime()));

    const ymd = diffYearsMonthsDays(effectiveStart, effectiveEnd);
    const weeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;

    // Count weekdays in range
    const counts = [0, 0, 0, 0, 0, 0, 0];
    const cursor = new Date(effectiveStart.getTime());
    const limit = Math.min(totalDays, 3660); // Guard against 100-year loops
    for (let i = 0; i < limit; i++) {
      counts[cursor.getDay()] += 1;
      cursor.setDate(cursor.getDate() + 1);
    }

    return {
      totalDays,
      ymd,
      weeks,
      remDays,
      hours: totalDays * 24,
      weekdayCounts: counts,
      exceededCap: totalDays > 3660
    };
  }, [startDate, endDate, includeEndDate]);

  // Compute Add / Subtract
  const addSubResult = useMemo(() => {
    const base = parseLocalDate(baseDate);
    const sign = operation === 'add' ? 1 : -1;
    const steps = Math.min(Math.max(0, Math.abs(deltaDays)), 10000);

    if (!onlyBusinessAdd) {
      const target = new Date(base.getTime());
      target.setDate(target.getDate() + sign * steps);
      return { targetDate: target, iso: formatIsoDate(target) };
    }

    const yearsNeeded = new Set<number>([base.getFullYear(), base.getFullYear() + sign, base.getFullYear() + sign * 2]);
    const holidaySet = new Set<string>();
    yearsNeeded.forEach((y) => {
      getHolidaysForCountry(countryCode, y).forEach((h) => holidaySet.add(h.date));
    });

    const cursor = new Date(base.getTime());
    let moved = 0;
    while (moved < steps) {
      cursor.setDate(cursor.getDate() + sign);
      const dow = cursor.getDay();
      if (dow !== 0 && dow !== 6 && !holidaySet.has(formatIsoDate(cursor))) {
        moved += 1;
      }
    }
    return { targetDate: cursor, iso: formatIsoDate(cursor) };
  }, [baseDate, deltaDays, operation, onlyBusinessAdd, countryCode]);

  // Compute Business Days
  const businessResult = useMemo(() => {
    const s = parseLocalDate(startDate);
    const e = parseLocalDate(endDate);
    const minD = s <= e ? s : e;
    const maxD = s <= e ? e : s;

    const holidayMap = new Map<string, { nameEn: string; nameEs: string }>();
    for (let y = minD.getFullYear(); y <= maxD.getFullYear(); y++) {
      getHolidaysForCountry(countryCode, y).forEach((h) => {
        holidayMap.set(h.date, { nameEn: h.nameEn, nameEs: h.nameEs });
      });
    }

    let businessDays = 0;
    let weekendDays = 0;
    const excludedHolidays: Array<{ date: string; nameEn: string; nameEs: string }> = [];

    const cursor = new Date(minD.getTime());
    const totalRaw = Math.round((maxD.getTime() - minD.getTime()) / 86_400_000) + (includeEndDate ? 1 : 0);
    const limit = Math.min(totalRaw, 3660);

    for (let i = 0; i < limit; i++) {
      const dow = cursor.getDay();
      const iso = formatIsoDate(cursor);
      const hol = holidayMap.get(iso);
      if (dow === 0 || dow === 6) {
        weekendDays += 1;
      } else if (hol) {
        excludedHolidays.push({ date: iso, ...hol });
      } else {
        businessDays += 1;
      }
      cursor.setDate(cursor.getDate() + 1);
    }

    return {
      totalDays: totalRaw,
      businessDays,
      weekendDays,
      excludedHolidays
    };
  }, [startDate, endDate, includeEndDate, countryCode]);

  const formatFullDate = (d: Date) =>
    new Intl.DateTimeFormat(languageInfo.locale, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(d);

  const weekdayLabels = isEn
    ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    : ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  return (
    <section className="tool-page" aria-label={isEn ? 'Date & Business Days Calculator' : 'Calculadora de Fechas y Días Hábiles'}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <CalendarDays size={13} aria-hidden="true" />
          <span>{isEn ? 'Date Intelligence' : 'Inteligencia de Fechas'}</span>
        </span>
        <h1 className="tool-title">
          {isEn ? 'Date Duration, Add Days & Business Days' : 'Calculadora de Fechas y Días Hábiles'}
        </h1>
        <p className="tool-subtitle">
          {isEn
            ? 'Instant day counts between dates, add or subtract calendar/business days (with Schengen 90-day preset & .ics export), and exclude official public holidays.'
            : 'Calcula al instante días entre fechas, suma o resta días (con presets de +15, +30, +90 visa Schengen y exportación .ics) y descuenta fines de semana y feriados oficiales.'}
        </p>
      </header>

      {/* Mode Switcher */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div className="segmented-control" role="tablist">
          <button
            type="button"
            role="tab"
            className="segmented-item"
            data-active={mode === 'duration'}
            onClick={() => setMode('duration')}
          >
            {isEn ? 'Duration Between Dates' : 'Duración entre fechas'}
          </button>
          <button
            type="button"
            role="tab"
            className="segmented-item"
            data-active={mode === 'add-sub'}
            onClick={() => setMode('add-sub')}
          >
            {isEn ? 'Add / Subtract Days' : 'Sumar / Restar días'}
          </button>
          <button
            type="button"
            role="tab"
            className="segmented-item"
            data-active={mode === 'business'}
            onClick={() => setMode('business')}
          >
            {isEn ? 'Business Days' : 'Días hábiles'}
          </button>
        </div>
      </div>

      {/* MODE 1: Duration */}
      {mode === 'duration' && (
        <>
          <div className="surface-card tool-stage-card">
            <div className="tool-pair-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))' }}>
              <div className="tool-pane">
                <label htmlFor="dur-start" className="tool-pane-label">{isEn ? 'Start Date' : 'Fecha inicial'}</label>
                <input
                  id="dur-start"
                  type="date"
                  className="tool-input mono"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="tool-pane">
                <label htmlFor="dur-end" className="tool-pane-label">{isEn ? 'End Date' : 'Fecha final'}</label>
                <input
                  id="dur-end"
                  type="date"
                  className="tool-input mono"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--ink-secondary)', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={includeEndDate}
                  onChange={(e) => setIncludeEndDate(e.target.checked)}
                />
                <span>{isEn ? 'Include end date (+1 day)' : 'Incluir día final (+1 día)'}</span>
              </label>

              <div className="tool-clock-readout tool-clock-readout--accent">
                {durationResult.totalDays.toLocaleString()} {isEn ? 'days' : 'días'}
              </div>
            </div>
          </div>

          <div className="tool-metrics-grid">
            <div className="tool-metric-card">
              <span className="tool-metric-label">{isEn ? 'Years · Months · Days' : 'Años · Meses · Días'}</span>
              <span className="tool-metric-value">
                {durationResult.ymd.years}y {durationResult.ymd.months}m {durationResult.ymd.days}d
              </span>
            </div>
            <div className="tool-metric-card">
              <span className="tool-metric-label">{isEn ? 'Weeks' : 'Semanas'}</span>
              <span className="tool-metric-value">
                {durationResult.weeks}w {durationResult.remDays}d
              </span>
            </div>
            <div className="tool-metric-card">
              <span className="tool-metric-label">{isEn ? 'Total Hours' : 'Horas totales'}</span>
              <span className="tool-metric-value">{durationResult.hours.toLocaleString()} h</span>
            </div>
          </div>

          {!durationResult.exceededCap && (
            <div className="surface-card tool-stage-card">
              <h2 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.85rem', color: 'var(--ink-primary)' }}>
                {isEn ? 'Weekday Breakdown' : 'Desglose por día de la semana'}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(85px, 1fr))', gap: '0.5rem' }}>
                {weekdayLabels.map((lbl, idx) => (
                  <div key={lbl} className="countdown-box" style={{ padding: '0.65rem 0.5rem' }}>
                    <div className="countdown-num" style={{ fontSize: '1.25rem' }}>
                      {durationResult.weekdayCounts[idx]}
                    </div>
                    <div className="countdown-unit">{lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* MODE 2: Add / Subtract Days */}
      {mode === 'add-sub' && (
        <div className="surface-card tool-stage-card">
          <div className="tool-presets-bar">
            {[
              { d: 15, label: '+15d' },
              { d: 30, label: '+30d' },
              { d: 60, label: '+60d' },
              { d: 90, label: isEn ? '+90d (Schengen)' : '+90d (Visa Schengen)' },
              { d: 180, label: '+180d' },
              { d: 365, label: '+1 año' }
            ].map((p) => (
              <button
                key={p.d}
                type="button"
                className="tool-preset-chip mono"
                data-active={operation === 'add' && deltaDays === p.d}
                onClick={() => {
                  setOperation('add');
                  setDeltaDays(p.d);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="tool-pair-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div className="tool-pane">
              <label htmlFor="add-base" className="tool-pane-label">{isEn ? 'Starting Date' : 'Fecha base'}</label>
              <input
                id="add-base"
                type="date"
                className="tool-input mono"
                value={baseDate}
                onChange={(e) => setBaseDate(e.target.value)}
              />
            </div>

            <div className="tool-pane">
              <span className="tool-pane-label">{isEn ? 'Add or Subtract Days' : 'Sumar o restar días'}</span>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                <button
                  type="button"
                  className={operation === 'add' ? 'btn-primary' : 'btn-secondary'}
                  style={{ minHeight: '42px', padding: '0 0.75rem' }}
                  onClick={() => setOperation('add')}
                  aria-label="Add"
                >
                  <Plus size={15} />
                </button>
                <button
                  type="button"
                  className={operation === 'sub' ? 'btn-primary' : 'btn-secondary'}
                  style={{ minHeight: '42px', padding: '0 0.75rem' }}
                  onClick={() => setOperation('sub')}
                  aria-label="Subtract"
                >
                  <Minus size={15} />
                </button>
                <input
                  type="number"
                  min={0}
                  max={10000}
                  className="tool-input mono"
                  value={deltaDays}
                  onChange={(e) => setDeltaDays(Math.max(0, parseInt(e.target.value || '0', 10)))}
                />
              </div>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--ink-secondary)', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={onlyBusinessAdd}
                  onChange={(e) => setOnlyBusinessAdd(e.target.checked)}
                />
                <span>{isEn ? 'Count business days only' : 'Contar solo días hábiles'}</span>
              </label>
            </div>
          </div>

          <div style={{ marginTop: '1.25rem', paddingTop: '1.15rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <div>
              <div className="tool-pane-label">{isEn ? 'Resulting Date' : 'Fecha resultante'}</div>
              <div className="tool-clock-readout tool-clock-readout--accent" style={{ fontSize: 'clamp(1.35rem, 3.5vw, 2.05rem)', textTransform: 'capitalize', marginTop: '0.2rem' }}>
                {formatFullDate(addSubResult.targetDate)}
              </div>
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                ISO: {addSubResult.iso}
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() =>
                downloadIcsFile(`941am-${addSubResult.iso}.ics`, [
                  {
                    date: addSubResult.iso,
                    summary: isEn
                      ? `Target date (${operation === 'add' ? '+' : '-'}${deltaDays} days)`
                      : `Fecha objetivo (${operation === 'add' ? '+' : '-'}${deltaDays} días)`,
                    description: 'Generated by 9:41 AM Date Calculator'
                  }
                ])
              }
            >
              <Download size={15} aria-hidden="true" />
              <span>{isEn ? 'Add to Calendar (.ics)' : 'Añadir a Calendario (.ics)'}</span>
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: Business Days */}
      {mode === 'business' && (
        <>
          <div className="surface-card tool-stage-card">
            <div className="tool-pair-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
              <div className="tool-pane">
                <label htmlFor="biz-country" className="tool-pane-label">{isEn ? 'Country Holidays' : 'Feriados del país'}</label>
                <select
                  id="biz-country"
                  className="tool-select"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  {HOLIDAY_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {isEn ? c.nameEn : c.nameEs}
                    </option>
                  ))}
                </select>
              </div>
              <div className="tool-pane">
                <label htmlFor="biz-start" className="tool-pane-label">{isEn ? 'From' : 'Desde'}</label>
                <input
                  id="biz-start"
                  type="date"
                  className="tool-input mono"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="tool-pane">
                <label htmlFor="biz-end" className="tool-pane-label">{isEn ? 'To' : 'Hasta'}</label>
                <input
                  id="biz-end"
                  type="date"
                  className="tool-input mono"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginTop: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--ink-secondary)', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={includeEndDate}
                  onChange={(e) => setIncludeEndDate(e.target.checked)}
                />
                <span>{isEn ? 'Include end date' : 'Incluir día final'}</span>
              </label>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                <Briefcase size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <span className="tool-clock-readout tool-clock-readout--accent">
                  {businessResult.businessDays} {isEn ? 'working days' : 'días hábiles'}
                </span>
              </div>
            </div>
          </div>

          <div className="tool-metrics-grid">
            <div className="tool-metric-card">
              <span className="tool-metric-label">{isEn ? 'Total Calendar Days' : 'Días naturales'}</span>
              <span className="tool-metric-value">{businessResult.totalDays}</span>
            </div>
            <div className="tool-metric-card">
              <span className="tool-metric-label">{isEn ? 'Weekend Days Excluded' : 'Fines de semana descontados'}</span>
              <span className="tool-metric-value">{businessResult.weekendDays}</span>
            </div>
            <div className="tool-metric-card">
              <span className="tool-metric-label">{isEn ? 'Public Holidays Excluded' : 'Feriados descontados'}</span>
              <span className="tool-metric-value">{businessResult.excludedHolidays.length}</span>
            </div>
          </div>

          {businessResult.excludedHolidays.length > 0 && (
            <div className="surface-card tool-table-card">
              <div className="tool-table-header">
                <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {isEn ? 'Public Holidays in This Range' : 'Feriados oficiales dentro del rango'}
                </h2>
              </div>
              <div className="tool-table-scroll">
                <table className="tool-table">
                  <thead>
                    <tr>
                      <th>{isEn ? 'Date' : 'Fecha'}</th>
                      <th>{isEn ? 'Holiday' : 'Festivo'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {businessResult.excludedHolidays.map((h) => (
                      <tr key={h.date}>
                        <td className="mono">{h.date}</td>
                        <td style={{ fontWeight: 500 }}>
                          <CheckCircle2 size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.45rem', color: 'var(--status-open)' }} />
                          {isEn ? h.nameEn : h.nameEs}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
      <ToolGuide toolId="date-calc" />
    </section>
  );
};
