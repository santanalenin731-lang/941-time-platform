import React, { useMemo, useState } from 'react';
import { CalendarDays, Plus, Minus, Briefcase, Download, CheckCircle2 } from 'lucide-react';
import {
  HOLIDAY_COUNTRIES,
  getHolidaysForCountry,
  formatIsoDate,
  parseLocalDate,
  downloadIcsFile
} from '../lib/dateAstronomy';
import { useLanguage, getTranslatedCountry } from '../lib/i18n.tsx';
import {
  COMMON_TOOL_UI,
  DATE_CALCULATOR_UI,
  getTranslatedHolidayName
} from '../data/uiToolsTranslations';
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
  const common = COMMON_TOOL_UI[language] ?? COMMON_TOOL_UI.en;
  const ui = DATE_CALCULATOR_UI[language] ?? DATE_CALCULATOR_UI.en;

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

  const weekdayLabels = ui.weekdaysShort;

  return (
    <section className="tool-page" aria-label={ui.ariaLabel}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <CalendarDays size={13} aria-hidden="true" />
          <span>{ui.eyebrow}</span>
        </span>
        <h1 className="tool-title">
          {ui.title}
        </h1>
        <p className="tool-subtitle">
          {ui.subtitle}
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
            {ui.tabDuration}
          </button>
          <button
            type="button"
            role="tab"
            className="segmented-item"
            data-active={mode === 'add-sub'}
            onClick={() => setMode('add-sub')}
          >
            {ui.tabAddSub}
          </button>
          <button
            type="button"
            role="tab"
            className="segmented-item"
            data-active={mode === 'business'}
            onClick={() => setMode('business')}
          >
            {ui.tabBusiness}
          </button>
        </div>
      </div>

      {/* MODE 1: Duration */}
      {mode === 'duration' && (
        <>
          <div className="surface-card tool-stage-card">
            <div className="tool-pair-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))' }}>
              <div className="tool-pane">
                <label htmlFor="dur-start" className="tool-pane-label">{ui.startDate}</label>
                <input
                  id="dur-start"
                  type="date"
                  className="tool-input mono"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="tool-pane">
                <label htmlFor="dur-end" className="tool-pane-label">{ui.endDate}</label>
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
                <span>{ui.includeEndDatePlus1}</span>
              </label>

              <div className="tool-clock-readout tool-clock-readout--accent">
                {durationResult.totalDays.toLocaleString(languageInfo.locale)} {ui.daysUnit}
              </div>
            </div>
          </div>

          <div className="tool-metrics-grid">
            <div className="tool-metric-card">
              <span className="tool-metric-label">{ui.ymdLabel}</span>
              <span className="tool-metric-value">
                {durationResult.ymd.years}{common.units.y} {durationResult.ymd.months}{common.units.mo} {durationResult.ymd.days}{common.units.d}
              </span>
            </div>
            <div className="tool-metric-card">
              <span className="tool-metric-label">{ui.weeksLabel}</span>
              <span className="tool-metric-value">
                {durationResult.weeks}{common.units.w} {durationResult.remDays}{common.units.d}
              </span>
            </div>
            <div className="tool-metric-card">
              <span className="tool-metric-label">{ui.totalHoursLabel}</span>
              <span className="tool-metric-value">{durationResult.hours.toLocaleString(languageInfo.locale)} {common.units.h}</span>
            </div>
          </div>

          {!durationResult.exceededCap && (
            <div className="surface-card tool-stage-card">
              <h2 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.85rem', color: 'var(--ink-primary)' }}>
                {ui.weekdayBreakdown}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(85px, 1fr))', gap: '0.5rem' }}>
                {weekdayLabels.map((lbl, idx) => (
                  <div key={lbl} className="countdown-box" style={{ padding: '0.65rem 0.5rem' }}>
                    <div className="countdown-num" style={{ fontSize: '1.25rem' }}>
                      {durationResult.weekdayCounts[idx].toLocaleString(languageInfo.locale)}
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
              { d: 15, label: `+15${common.units.d}` },
              { d: 30, label: `+30${common.units.d}` },
              { d: 60, label: `+60${common.units.d}` },
              { d: 90, label: ui.presetSchengen90 },
              { d: 180, label: `+180${common.units.d}` },
              { d: 365, label: ui.presetOneYear }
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
              <label htmlFor="add-base" className="tool-pane-label">{ui.startingDate}</label>
              <input
                id="add-base"
                type="date"
                className="tool-input mono"
                value={baseDate}
                onChange={(e) => setBaseDate(e.target.value)}
              />
            </div>

            <div className="tool-pane">
              <span className="tool-pane-label">{ui.addOrSubDays}</span>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                <button
                  type="button"
                  className={operation === 'add' ? 'btn-primary' : 'btn-secondary'}
                  style={{ minHeight: '42px', padding: '0 0.75rem' }}
                  onClick={() => setOperation('add')}
                  aria-label={ui.addAria}
                >
                  <Plus size={15} />
                </button>
                <button
                  type="button"
                  className={operation === 'sub' ? 'btn-primary' : 'btn-secondary'}
                  style={{ minHeight: '42px', padding: '0 0.75rem' }}
                  onClick={() => setOperation('sub')}
                  aria-label={ui.subAria}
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
                <span>{ui.onlyBusinessLabel}</span>
              </label>
            </div>
          </div>

          <div style={{ marginTop: '1.25rem', paddingTop: '1.15rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <div>
              <div className="tool-pane-label">{ui.resultingDate}</div>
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
                downloadIcsFile(`time941-${addSubResult.iso}.ics`, [
                  {
                    date: addSubResult.iso,
                    summary: ui.icsTargetSummary(operation, deltaDays),
                    description: ui.icsDescription
                  }
                ])
              }
            >
              <Download size={15} aria-hidden="true" />
              <span>{ui.addToCalendar}</span>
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
                <label htmlFor="biz-country" className="tool-pane-label">{ui.countryHolidays}</label>
                <select
                  id="biz-country"
                  className="tool-select"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  {HOLIDAY_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {getTranslatedCountry(c.code, languageInfo.locale, c.nameEn)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="tool-pane">
                <label htmlFor="biz-start" className="tool-pane-label">{ui.from}</label>
                <input
                  id="biz-start"
                  type="date"
                  className="tool-input mono"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="tool-pane">
                <label htmlFor="biz-end" className="tool-pane-label">{ui.to}</label>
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
                <span>{ui.includeEndDate}</span>
              </label>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                <Briefcase size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <span className="tool-clock-readout tool-clock-readout--accent">
                  {businessResult.businessDays.toLocaleString(languageInfo.locale)} {ui.workingDays}
                </span>
              </div>
            </div>
          </div>

          <div className="tool-metrics-grid">
            <div className="tool-metric-card">
              <span className="tool-metric-label">{ui.totalCalendarDays}</span>
              <span className="tool-metric-value">{businessResult.totalDays.toLocaleString(languageInfo.locale)}</span>
            </div>
            <div className="tool-metric-card">
              <span className="tool-metric-label">{ui.weekendDaysExcluded}</span>
              <span className="tool-metric-value">{businessResult.weekendDays.toLocaleString(languageInfo.locale)}</span>
            </div>
            <div className="tool-metric-card">
              <span className="tool-metric-label">{ui.publicHolidaysExcluded}</span>
              <span className="tool-metric-value">{businessResult.excludedHolidays.length.toLocaleString(languageInfo.locale)}</span>
            </div>
          </div>

          {businessResult.excludedHolidays.length > 0 && (
            <div className="surface-card tool-table-card">
              <div className="tool-table-header">
                <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {ui.holidaysInRangeTitle}
                </h2>
              </div>
              <div className="tool-table-scroll">
                <table className="tool-table">
                  <thead>
                    <tr>
                      <th>{ui.colDate}</th>
                      <th>{ui.colHoliday}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {businessResult.excludedHolidays.map((h) => (
                      <tr key={h.date}>
                        <td className="mono">{h.date}</td>
                        <td style={{ fontWeight: 500 }}>
                          <CheckCircle2 size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.45rem', color: 'var(--status-open)' }} />
                          {getTranslatedHolidayName(h, language)}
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
