import React, { useMemo, useState } from 'react';
import { Calendar, Download, Printer, Sparkles } from 'lucide-react';
import {
  HOLIDAY_COUNTRIES,
  getHolidaysForCountry,
  formatIsoDate,
  parseLocalDate,
  downloadIcsFile
} from '../lib/dateAstronomy';
import { getWeekNumber } from '../lib/timeEngine';
import { useLanguage, getTranslatedCountry } from '../lib/i18n.tsx';
import {
  CALENDAR_HOLIDAYS_UI,
  getTranslatedHolidayName
} from '../data/uiToolsTranslations';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

function buildMonthGrid(year: number, month0: number): Array<{ isoWeek: number; days: Array<Date | null> }> {
  const firstDay = new Date(year, month0, 1, 12);
  const lastDay = new Date(year, month0 + 1, 0, 12);
  const startDow = (firstDay.getDay() + 6) % 7; // Monday = 0

  const cells: Array<Date | null> = [];
  for (let i = 0; i < startDow; i++) cells.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) cells.push(new Date(year, month0, d, 12));
  while (cells.length % 7 !== 0) cells.push(null);

  const rows: Array<{ isoWeek: number; days: Array<Date | null> }> = [];
  for (let r = 0; r < cells.length; r += 7) {
    const slice = cells.slice(r, r + 7);
    const refDay = slice.find((x): x is Date => x !== null) || firstDay;
    rows.push({ isoWeek: getWeekNumber(refDay), days: slice });
  }
  return rows;
}

export const CalendarHolidays: React.FC = () => {
  const { language, languageInfo } = useLanguage();
  const ui = CALENDAR_HOLIDAYS_UI[language] ?? CALENDAR_HOLIDAYS_UI.en;
  const now = useMemo(() => new Date(), []);
  const todayIso = formatIsoDate(now);

  const [year, setYear] = useState<number>(now.getFullYear());
  const [month0, setMonth0] = useState<number>(now.getMonth());
  const [countryCode, setCountryCode] = useState<string>('DO');
  const [view, setView] = useState<'monthly' | 'annual'>('monthly');

  const holidays = useMemo(() => getHolidaysForCountry(countryCode, year), [countryCode, year]);
  const holidayByDate = useMemo(() => new Map(holidays.map((h) => [h.date, h])), [holidays]);

  const monthNames = useMemo(
    () =>
      Array.from({ length: 12 }, (_, m) =>
        new Intl.DateTimeFormat(languageInfo.locale, { month: 'long' }).format(new Date(year, m, 1, 12))
      ),
    [languageInfo.locale, year]
  );

  const countryObj = HOLIDAY_COUNTRIES.find((c) => c.code === countryCode) || HOLIDAY_COUNTRIES[0];
  const localizedCountryName = getTranslatedCountry(countryObj.code, languageInfo.locale, countryObj.nameEn);

  const handleDownloadYearIcs = () => {
    downloadIcsFile(
      `time941-holidays-${countryCode.toLowerCase()}-${year}.ics`,
      holidays.map((h) => ({
        date: h.date,
        summary: getTranslatedHolidayName(h, language),
        description: ui.icsDescription(localizedCountryName, year)
      }))
    );
  };

  const renderMonthCard = (mIdx: number, compact: boolean) => {
    const rows = buildMonthGrid(year, mIdx);
    return (
      <div key={mIdx} className="surface-card" style={{ padding: compact ? '0.9rem' : '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
          <h3 style={{ fontSize: compact ? '0.95rem' : '1.1rem', fontWeight: 700, textTransform: 'capitalize', color: 'var(--ink-primary)' }}>
            {monthNames[mIdx]} {year}
          </h3>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontSize: compact ? '0.74rem' : '0.85rem' }}>
          <thead>
            <tr>
              <th style={{ padding: '0.3rem 0.2rem', color: 'var(--ink-muted)', fontSize: '0.68rem', fontFamily: 'var(--font-mono)' }}>
                {ui.isoWeekHeader}
              </th>
              {ui.dayHeaders.map((dh) => (
                <th key={dh.short} style={{ padding: '0.3rem 0.2rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                  {compact ? dh.compact : dh.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIdx) => (
              <tr key={rIdx}>
                <td className="mono" style={{ padding: '0.35rem 0.2rem', color: 'var(--ink-muted)', fontSize: '0.68rem', opacity: 0.75 }}>
                  {row.isoWeek}
                </td>
                {row.days.map((day, dIdx) => {
                  if (!day) return <td key={dIdx} />;
                  const iso = formatIsoDate(day);
                  const hol = holidayByDate.get(iso);
                  const isToday = iso === todayIso;
                  const isWeekend = dIdx >= 5;
                  return (
                    <td key={dIdx} style={{ padding: compact ? '0.2rem' : '0.25rem' }}>
                      <div
                        title={hol ? getTranslatedHolidayName(hol, language) : undefined}
                        className="mono"
                        style={{
                          padding: compact ? '0.22rem 0' : '0.45rem 0',
                          borderRadius: 'var(--radius-sm)',
                          fontWeight: isToday || hol ? 700 : 500,
                          background: isToday
                            ? 'var(--accent-primary)'
                            : hol
                              ? 'var(--status-solar-soft)'
                              : 'transparent',
                          color: isToday
                            ? 'var(--ink-inverse)'
                            : hol
                              ? 'var(--status-solar)'
                              : isWeekend
                                ? 'var(--ink-muted)'
                                : 'var(--ink-primary)',
                          border: hol && !isToday ? '1px solid rgba(251, 191, 36, 0.35)' : '1px solid transparent'
                        }}
                      >
                        {day.getDate()}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <section className="tool-page" aria-label={ui.ariaLabel}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <Calendar size={13} aria-hidden="true" />
          <span>{ui.eyebrow}</span>
        </span>
        <h1 className="tool-title">
          {ui.title(year, localizedCountryName)}
        </h1>
        <p className="tool-subtitle">
          {ui.subtitle}
        </p>
      </header>

      {/* Controls */}
      <div className="surface-card tool-stage-card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.85rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
          <select
            className="tool-select"
            style={{ width: 'auto', minWidth: '185px' }}
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            aria-label={ui.selectCountryAria}
          >
            {HOLIDAY_COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {getTranslatedCountry(c.code, languageInfo.locale, c.nameEn)}
              </option>
            ))}
          </select>

          <select
            className="tool-select mono"
            style={{ width: 'auto' }}
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            aria-label={ui.selectYearAria}
          >
            {[year - 1, year, year + 1, year + 2].map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>

          {view === 'monthly' && (
            <select
              className="tool-select"
              style={{ width: 'auto', textTransform: 'capitalize' }}
              value={month0}
              onChange={(e) => setMonth0(Number(e.target.value))}
              aria-label={ui.selectMonthAria}
            >
              {monthNames.map((mn, i) => (
                <option key={mn} value={i}>{mn}</option>
              ))}
            </select>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
          <div className="segmented-control">
            <button type="button" className="segmented-item" data-active={view === 'monthly'} onClick={() => setView('monthly')}>
              {ui.monthly}
            </button>
            <button type="button" className="segmented-item" data-active={view === 'annual'} onClick={() => setView('annual')}>
              {ui.annual}
            </button>
          </div>

          <button type="button" className="btn-secondary" style={{ minHeight: '36px', padding: '0 0.75rem', fontSize: '0.8rem' }} onClick={() => window.print()}>
            <Printer size={14} aria-hidden="true" />
            <span>{ui.print}</span>
          </button>

          <button type="button" className="btn-primary" style={{ minHeight: '36px', padding: '0 0.85rem', fontSize: '0.8rem' }} onClick={handleDownloadYearIcs}>
            <Download size={14} aria-hidden="true" />
            <span>.ics ({year})</span>
          </button>
        </div>
      </div>

      {/* Calendar View */}
      <div style={{ marginBottom: '1.5rem' }}>
        {view === 'monthly' ? (
          renderMonthCard(month0, false)
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))', gap: '0.85rem' }}>
            {Array.from({ length: 12 }, (_, m) => renderMonthCard(m, true))}
          </div>
        )}
      </div>

      {/* Holidays List for Selected Country & Year */}
      <div className="surface-card tool-table-card">
        <div className="tool-table-header">
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
              {ui.holidaysTableTitle(localizedCountryName, year)}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              {ui.holidaysTableSubtitle(holidays.length)}
            </p>
          </div>
        </div>

        <div className="tool-table-scroll">
          <table className="tool-table">
            <thead>
              <tr>
                <th>{ui.colDate}</th>
                <th>{ui.colDay}</th>
                <th>{ui.colHoliday}</th>
                <th>{ui.colNote}</th>
              </tr>
            </thead>
            <tbody>
              {holidays.map((h) => {
                const d = parseLocalDate(h.date);
                const weekday = new Intl.DateTimeFormat(languageInfo.locale, { weekday: 'long' }).format(d);
                return (
                  <tr key={h.date}>
                    <td className="mono" style={{ fontWeight: 600 }}>{h.date}</td>
                    <td style={{ textTransform: 'capitalize', color: 'var(--ink-secondary)' }}>{weekday}</td>
                    <td style={{ fontWeight: 600 }}>{getTranslatedHolidayName(h, language)}</td>
                    <td>
                      {h.isLongWeekend ? (
                        <span className="tool-badge tool-badge--solar">
                          <Sparkles size={11} aria-hidden="true" />
                          {ui.longWeekend}
                        </span>
                      ) : (
                        <span style={{ color: 'var(--ink-muted)', fontSize: '0.76rem' }}>—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <ToolGuide toolId="calendar" />
    </section>
  );
};
