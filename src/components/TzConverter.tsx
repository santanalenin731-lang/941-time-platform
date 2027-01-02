import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Clock, Info, Copy, Check, RotateCcw } from 'lucide-react';
import { TIMEZONE_ABBREVS, POPULAR_TZ_PAIRS, TimezoneAbbrev } from '../data/timezones';
import { PSEO_TZ_PAIRS } from '../data/pseoPairs';
import { getTzPairPath, isModifiedClick } from '../lib/routes';
import { getOffsetMinutesForTimezone, formatOffsetMinutes, getCityDstStatus } from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { useLanguage } from '../lib/i18n.tsx';
import {
  COMMON_TOOL_UI,
  TZ_CONVERTER_UI,
  getTranslatedTimezone
} from '../data/uiToolsTranslations';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

interface TzConverterProps {
  is24Hour: boolean;
  initialFromId?: string;
  initialToId?: string;
  onSelectPairRoute?: (fromId: string, toId: string) => void;
}

function getEffectiveOffset(tz: TimezoneAbbrev, now: Date): number {
  if (typeof tz.fixedOffsetMinutes === 'number') {
    return tz.fixedOffsetMinutes;
  }
  return getOffsetMinutesForTimezone(tz.iana, now);
}

function formatConvertedTime(
  totalMinutesFromMidnight: number,
  is24Hour: boolean,
  amLabel: string,
  pmLabel: string
): {
  timeText: string;
  dayShift: number;
} {
  const dayShift = Math.floor(totalMinutesFromMidnight / 1440);
  const norm = ((totalMinutesFromMidnight % 1440) + 1440) % 1440;
  const h = Math.floor(norm / 60);
  const m = norm % 60;
  const mStr = m.toString().padStart(2, '0');

  if (is24Hour) {
    return { timeText: `${h.toString().padStart(2, '0')}:${mStr}`, dayShift };
  }
  const period = h >= 12 ? pmLabel : amLabel;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return { timeText: `${h12}:${mStr} ${period}`, dayShift };
}

export const TzConverter: React.FC<TzConverterProps> = ({
  is24Hour,
  initialFromId,
  initialToId,
  onSelectPairRoute
}) => {
  const { language } = useLanguage();
  const common = COMMON_TOOL_UI[language] ?? COMMON_TOOL_UI.en;
  const ui = TZ_CONVERTER_UI[language] ?? TZ_CONVERTER_UI.en;
  const nowTs = useClock();
  const nowDate = useMemo(() => new Date(nowTs), [nowTs]);

  const [fromId, setFromId] = useState<string>(initialFromId || 'est');
  const [toId, setToId] = useState<string>(initialToId || 'pst');

  useEffect(() => {
    if (initialFromId) setFromId(initialFromId);
    if (initialToId) setToId(initialToId);
  }, [initialFromId, initialToId]);
  const [selectedMinuteOfDay, setSelectedMinuteOfDay] = useState<number>(() => 9 * 60 + 41); // 9:41 AM signature default
  const [copied, setCopied] = useState(false);

  const fromTz = useMemo(
    () => TIMEZONE_ABBREVS.find((z) => z.id === fromId) || TIMEZONE_ABBREVS[2],
    [fromId]
  );
  const toTz = useMemo(
    () => TIMEZONE_ABBREVS.find((z) => z.id === toId) || TIMEZONE_ABBREVS[6],
    [toId]
  );

  const fromOffset = getEffectiveOffset(fromTz, nowDate);
  const toOffset = getEffectiveOffset(toTz, nowDate);
  const diffMinutes = toOffset - fromOffset;

  const fromDst = useMemo(() => getCityDstStatus(fromTz.iana), [fromTz.iana]);
  const toDst = useMemo(() => getCityDstStatus(toTz.iana), [toTz.iana]);

  const fromTrans = useMemo(() => getTranslatedTimezone(fromTz, language), [fromTz, language]);
  const toTrans = useMemo(() => getTranslatedTimezone(toTz, language), [toTz, language]);

  const fromFormatted = formatConvertedTime(selectedMinuteOfDay, is24Hour, common.am, common.pm);
  const toFormatted = formatConvertedTime(selectedMinuteOfDay + diffMinutes, is24Hour, common.am, common.pm);

  const diffLabel = useMemo(() => {
    if (diffMinutes === 0) return ui.sameTime;
    const sign = diffMinutes > 0 ? '+' : '-';
    const abs = Math.abs(diffMinutes);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return m > 0 ? `${sign}${h}${common.units.h} ${m}${common.units.m}` : `${sign}${h}${common.units.h}`;
  }, [diffMinutes, ui.sameTime, common.units.h, common.units.m]);

  const handleSetNow = () => {
    const utcMins = nowDate.getUTCHours() * 60 + nowDate.getUTCMinutes();
    const localMins = ((utcMins + fromOffset) % 1440 + 1440) % 1440;
    setSelectedMinuteOfDay(localMins);
  };

  const handleSwap = () => {
    setFromId(toId);
    setToId(fromId);
  };

  const handleCopySummary = () => {
    const dayNote =
      toFormatted.dayShift > 0
        ? ui.nextDayParens
        : toFormatted.dayShift < 0
          ? ui.prevDayParens
          : '';
    const text = `${fromFormatted.timeText} ${fromTz.abbr} = ${toFormatted.timeText} ${toTz.abbr}${dayNote}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const selectedHour = Math.floor(selectedMinuteOfDay / 60);
  const rows24h = useMemo(() => {
    return Array.from({ length: 24 }, (_, hour) => {
      const fromMins = hour * 60;
      const toMins = fromMins + diffMinutes;
      const f = formatConvertedTime(fromMins, is24Hour, common.am, common.pm);
      const t = formatConvertedTime(toMins, is24Hour, common.am, common.pm);
      const toHour = Math.floor((((toMins % 1440) + 1440) % 1440) / 60);
      const isOverlap = hour >= 9 && hour < 18 && toHour >= 9 && toHour < 18;
      return { hour, from: f, to: t, isOverlap };
    });
  }, [diffMinutes, is24Hour, common.am, common.pm]);

  const timeInputValue = `${Math.floor(selectedMinuteOfDay / 60)
    .toString()
    .padStart(2, '0')}:${(selectedMinuteOfDay % 60).toString().padStart(2, '0')}`;

  return (
    <section className="tool-page" aria-label={ui.ariaLabel}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <Clock size={13} aria-hidden="true" />
          <span>{ui.eyebrow}</span>
        </span>
        <h1 className="tool-title">
          {ui.title(fromTz.abbr, toTz.abbr)}
        </h1>
        <p className="tool-subtitle">
          {ui.subtitle}
        </p>
      </header>

      {/* Popular 1-click Pairs (Crawlable internal links) */}
      <div className="tool-presets-bar" aria-label={ui.popularAria}>
        {POPULAR_TZ_PAIRS.map((pair) => (
          <a
            key={pair.label}
            href={getTzPairPath(pair.from, pair.to)}
            className="tool-preset-chip mono"
            style={{ textDecoration: 'none' }}
            data-active={fromId === pair.from && toId === pair.to}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              setFromId(pair.from);
              setToId(pair.to);
              onSelectPairRoute?.(pair.from, pair.to);
            }}
          >
            {pair.label}
          </a>
        ))}
      </div>

      {/* Main Conversion Stage */}
      <div className="surface-card tool-stage-card">
        <div className="tool-pair-grid">
          <div className="tool-pane">
            <span className="tool-pane-label">{ui.fromLabel}</span>
            <select
              className="tool-select"
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
              aria-label={ui.fromSelectAria}
            >
              {TIMEZONE_ABBREVS.map((tz) => {
                const tzT = getTranslatedTimezone(tz, language);
                return (
                  <option key={tz.id} value={tz.id}>
                    {tz.abbr} — {tzT.name} ({formatOffsetMinutes(getEffectiveOffset(tz, nowDate))})
                  </option>
                );
              })}
            </select>

            <div className="tool-clock-readout">{fromFormatted.timeText}</div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tool-metric-sub">{fromTrans.sampleCity}</span>
              <span className="tool-badge tool-badge--muted">{formatOffsetMinutes(fromOffset)}</span>
            </div>
          </div>

          <button
            type="button"
            className="tool-swap-btn"
            onClick={handleSwap}
            title={ui.swapZones}
            aria-label={ui.swapZones}
          >
            <ArrowLeftRight size={17} aria-hidden="true" />
          </button>

          <div className="tool-pane">
            <span className="tool-pane-label">{ui.toLabel}</span>
            <select
              className="tool-select"
              value={toId}
              onChange={(e) => setToId(e.target.value)}
              aria-label={ui.toSelectAria}
            >
              {TIMEZONE_ABBREVS.map((tz) => {
                const tzT = getTranslatedTimezone(tz, language);
                return (
                  <option key={tz.id} value={tz.id}>
                    {tz.abbr} — {tzT.name} ({formatOffsetMinutes(getEffectiveOffset(tz, nowDate))})
                  </option>
                );
              })}
            </select>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.55rem', flexWrap: 'wrap' }}>
              <span className="tool-clock-readout tool-clock-readout--accent">{toFormatted.timeText}</span>
              {toFormatted.dayShift !== 0 && (
                <span className="tool-badge tool-badge--solar">
                  {toFormatted.dayShift > 0 ? ui.plusOneDay : ui.minusOneDay}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tool-metric-sub">{toTrans.sampleCity}</span>
              <span className="tool-badge tool-badge--accent">{formatOffsetMinutes(toOffset)} · {diffLabel}</span>
            </div>
          </div>
        </div>

        {/* Instant Interactive Time Scrubber */}
        <div className="tool-slider-row">
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            <span>{ui.timeLabel}</span>
            <input
              type="time"
              className="tool-input mono"
              style={{ width: 'auto', minHeight: '36px', padding: '0.3rem 0.65rem' }}
              value={timeInputValue}
              onChange={(e) => {
                const [h, m] = e.target.value.split(':').map(Number);
                if (!Number.isNaN(h) && !Number.isNaN(m)) {
                  setSelectedMinuteOfDay(h * 60 + m);
                }
              }}
            />
          </label>

          <input
            type="range"
            className="tool-range"
            min={0}
            max={1425}
            step={15}
            value={selectedMinuteOfDay}
            onChange={(e) => setSelectedMinuteOfDay(Number(e.target.value))}
            aria-label={ui.sliderAria}
          />

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <button type="button" className="btn-secondary" style={{ minHeight: '36px', padding: '0 0.8rem', fontSize: '0.8rem' }} onClick={handleSetNow}>
              <RotateCcw size={13} aria-hidden="true" />
              <span>{common.now}</span>
            </button>
            <button type="button" className="btn-primary" style={{ minHeight: '36px', padding: '0 0.85rem', fontSize: '0.8rem' }} onClick={handleCopySummary}>
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? common.copied : common.copy}</span>
            </button>
          </div>
        </div>
      </div>

      {/* DST & Disambiguation Notice */}
      {(fromTrans.disambiguation || toTrans.disambiguation || fromDst.isDstActive || toDst.isDstActive) && (
        <div className="tool-callout" role="note">
          <Info size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {fromTrans.disambiguation && (
              <span>
                <strong>{fromTz.abbr}:</strong> {fromTrans.disambiguation}
              </span>
            )}
            {toTrans.disambiguation && toTz.id !== fromTz.id && (
              <span>
                <strong>{toTz.abbr}:</strong> {toTrans.disambiguation}
              </span>
            )}
            {fromDst.isDstActive && !fromTz.fixedOffsetMinutes && fromTz.dstPairAbbr && (
              <span>
                {ui.dstActiveNotice(fromTrans.sampleCity, fromTz.dstPairAbbr, formatOffsetMinutes(fromOffset))}
              </span>
            )}
            {toDst.isDstActive && !toTz.fixedOffsetMinutes && toTz.dstPairAbbr && toTz.id !== fromTz.id && (
              <span>
                {ui.dstActiveNotice(toTrans.sampleCity, toTz.dstPairAbbr, formatOffsetMinutes(toOffset))}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Full 24-Hour Conversion Table */}
      <div className="surface-card tool-table-card">
        <div className="tool-table-header">
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
              {ui.tableTitle(fromTz.abbr, toTz.abbr)}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              {ui.tableSubtitle}
            </p>
          </div>
          <span className="tool-badge tool-badge--open">
            {ui.overlapBadge}
          </span>
        </div>

        <div className="tool-table-scroll">
          <table className="tool-table">
            <thead>
              <tr>
                <th>{fromTz.abbr} ({formatOffsetMinutes(fromOffset)})</th>
                <th>{toTz.abbr} ({formatOffsetMinutes(toOffset)})</th>
                <th>{ui.windowCol}</th>
              </tr>
            </thead>
            <tbody>
              {rows24h.map((row) => (
                <tr
                  key={row.hour}
                  data-selected={row.hour === selectedHour}
                  data-overlap={row.isOverlap}
                  onClick={() => setSelectedMinuteOfDay(row.hour * 60)}
                  style={{ cursor: 'pointer' }}
                >
                  <td className="mono" style={{ fontWeight: row.hour === selectedHour ? 700 : 500 }}>
                    {row.from.timeText}
                  </td>
                  <td className="mono" style={{ fontWeight: 600, color: row.hour === selectedHour ? 'var(--accent-primary)' : 'var(--ink-primary)' }}>
                    {row.to.timeText}
                    {row.to.dayShift !== 0 && (
                      <span style={{ marginLeft: '0.45rem', fontSize: '0.72rem', color: 'var(--status-solar)' }}>
                        {row.to.dayShift > 0 ? common.units.plus1d : common.units.minus1d}
                      </span>
                    )}
                  </td>
                  <td>
                    {row.isOverlap ? (
                      <span className="tool-badge tool-badge--open">
                        {ui.bestForMeetings}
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
        <h2
          style={{
            margin: '0 0 0.85rem',
            fontFamily: 'var(--font-display)',
            fontSize: '0.98rem',
            fontWeight: 600,
            color: 'var(--ink-primary)'
          }}
        >
          {ui.popularAria}
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {PSEO_TZ_PAIRS.map((p) => (
            <a
              key={`${p.from}-${p.to}`}
              href={getTzPairPath(p.from, p.to)}
              className="tool-preset-chip mono"
              style={{ textDecoration: 'none', fontSize: '0.78rem' }}
              data-active={fromId === p.from && toId === p.to}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                setFromId(p.from);
                setToId(p.to);
                onSelectPairRoute?.(p.from, p.to);
              }}
            >
              {p.from.toUpperCase()} → {p.to.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
      <ToolGuide toolId="tz-converter" />
    </section>
  );
};
