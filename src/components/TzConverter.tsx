import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Clock, Info, Copy, Check, RotateCcw } from 'lucide-react';
import { TIMEZONE_ABBREVS, POPULAR_TZ_PAIRS, TimezoneAbbrev } from '../data/timezones';
import { getOffsetMinutesForTimezone, formatOffsetMinutes, getCityDstStatus } from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { useLanguage } from '../lib/i18n.tsx';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

interface TzConverterProps {
  is24Hour: boolean;
}

function getEffectiveOffset(tz: TimezoneAbbrev, now: Date): number {
  if (typeof tz.fixedOffsetMinutes === 'number') {
    return tz.fixedOffsetMinutes;
  }
  return getOffsetMinutesForTimezone(tz.iana, now);
}

function formatConvertedTime(totalMinutesFromMidnight: number, is24Hour: boolean): {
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
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return { timeText: `${h12}:${mStr} ${period}`, dayShift };
}

export const TzConverter: React.FC<TzConverterProps> = ({ is24Hour }) => {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const nowTs = useClock();
  const nowDate = useMemo(() => new Date(nowTs), [nowTs]);

  const [fromId, setFromId] = useState<string>('est');
  const [toId, setToId] = useState<string>('pst');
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

  const fromFormatted = formatConvertedTime(selectedMinuteOfDay, is24Hour);
  const toFormatted = formatConvertedTime(selectedMinuteOfDay + diffMinutes, is24Hour);

  const diffLabel = useMemo(() => {
    if (diffMinutes === 0) return isEn ? 'Same time (0h)' : 'Misma hora (0h)';
    const sign = diffMinutes > 0 ? '+' : '-';
    const abs = Math.abs(diffMinutes);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return m > 0 ? `${sign}${h}h ${m}m` : `${sign}${h}h`;
  }, [diffMinutes, isEn]);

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
        ? isEn
          ? ' (next day)'
          : ' (día siguiente)'
        : toFormatted.dayShift < 0
          ? isEn
            ? ' (previous day)'
            : ' (día anterior)'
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
      const f = formatConvertedTime(fromMins, is24Hour);
      const t = formatConvertedTime(toMins, is24Hour);
      const toHour = Math.floor((((toMins % 1440) + 1440) % 1440) / 60);
      const isOverlap = hour >= 9 && hour < 18 && toHour >= 9 && toHour < 18;
      return { hour, from: f, to: t, isOverlap };
    });
  }, [diffMinutes, is24Hour]);

  const timeInputValue = `${Math.floor(selectedMinuteOfDay / 60)
    .toString()
    .padStart(2, '0')}:${(selectedMinuteOfDay % 60).toString().padStart(2, '0')}`;

  return (
    <section className="tool-page" aria-label={isEn ? 'Time Zone Abbreviation Converter' : 'Conversor de Siglas Horarias'}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <Clock size={13} aria-hidden="true" />
          <span>{isEn ? 'Time Zone Converter' : 'Conversor de Husos Horarios'}</span>
        </span>
        <h1 className="tool-title">
          {fromTz.abbr} {isEn ? 'to' : 'a'} {toTz.abbr} {isEn ? 'Converter' : '— Conversor de Hora'}
        </h1>
        <p className="tool-subtitle">
          {isEn
            ? 'Instant conversion across EST, PST, CST, CET, UTC, GMT, IST and 20+ global abbreviations with live DST awareness and a full 24-hour reference table.'
            : 'Conversión instantánea entre EST, PST, CST, CET, UTC, GMT, IST y más de 20 siglas globales con detección de horario de verano (DST) y tabla completa de 24 horas.'}
        </p>
      </header>

      {/* Popular 1-click Pairs */}
      <div className="tool-presets-bar" aria-label={isEn ? 'Popular conversions' : 'Conversiones populares'}>
        {POPULAR_TZ_PAIRS.map((pair) => (
          <button
            key={pair.label}
            type="button"
            className="tool-preset-chip mono"
            data-active={fromId === pair.from && toId === pair.to}
            onClick={() => {
              setFromId(pair.from);
              setToId(pair.to);
            }}
          >
            {pair.label}
          </button>
        ))}
      </div>

      {/* Main Conversion Stage */}
      <div className="surface-card tool-stage-card">
        <div className="tool-pair-grid">
          <div className="tool-pane">
            <span className="tool-pane-label">{isEn ? 'From Time Zone' : 'Desde zona horaria'}</span>
            <select
              className="tool-select"
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
              aria-label={isEn ? 'Source time zone' : 'Zona horaria de origen'}
            >
              {TIMEZONE_ABBREVS.map((tz) => (
                <option key={tz.id} value={tz.id}>
                  {tz.abbr} — {isEn ? tz.nameEn : tz.nameEs} ({formatOffsetMinutes(getEffectiveOffset(tz, nowDate))})
                </option>
              ))}
            </select>

            <div className="tool-clock-readout">{fromFormatted.timeText}</div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tool-metric-sub">{fromTz.sampleCity}</span>
              <span className="tool-badge tool-badge--muted">{formatOffsetMinutes(fromOffset)}</span>
            </div>
          </div>

          <button
            type="button"
            className="tool-swap-btn"
            onClick={handleSwap}
            title={isEn ? 'Swap time zones' : 'Intercambiar zonas'}
            aria-label={isEn ? 'Swap time zones' : 'Intercambiar zonas'}
          >
            <ArrowLeftRight size={17} aria-hidden="true" />
          </button>

          <div className="tool-pane">
            <span className="tool-pane-label">{isEn ? 'To Time Zone' : 'A zona horaria'}</span>
            <select
              className="tool-select"
              value={toId}
              onChange={(e) => setToId(e.target.value)}
              aria-label={isEn ? 'Target time zone' : 'Zona horaria de destino'}
            >
              {TIMEZONE_ABBREVS.map((tz) => (
                <option key={tz.id} value={tz.id}>
                  {tz.abbr} — {isEn ? tz.nameEn : tz.nameEs} ({formatOffsetMinutes(getEffectiveOffset(tz, nowDate))})
                </option>
              ))}
            </select>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.55rem', flexWrap: 'wrap' }}>
              <span className="tool-clock-readout tool-clock-readout--accent">{toFormatted.timeText}</span>
              {toFormatted.dayShift !== 0 && (
                <span className="tool-badge tool-badge--solar">
                  {toFormatted.dayShift > 0
                    ? isEn
                      ? '+1 day'
                      : '+1 día'
                    : isEn
                      ? '-1 day'
                      : '-1 día'}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tool-metric-sub">{toTz.sampleCity}</span>
              <span className="tool-badge tool-badge--accent">{formatOffsetMinutes(toOffset)} · {diffLabel}</span>
            </div>
          </div>
        </div>

        {/* Instant Interactive Time Scrubber */}
        <div className="tool-slider-row">
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            <span>{isEn ? 'Time:' : 'Hora:'}</span>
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
            aria-label={isEn ? 'Slide to adjust hour' : 'Desliza para ajustar la hora'}
          />

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <button type="button" className="btn-secondary" style={{ minHeight: '36px', padding: '0 0.8rem', fontSize: '0.8rem' }} onClick={handleSetNow}>
              <RotateCcw size={13} aria-hidden="true" />
              <span>{isEn ? 'Now' : 'Ahora'}</span>
            </button>
            <button type="button" className="btn-primary" style={{ minHeight: '36px', padding: '0 0.85rem', fontSize: '0.8rem' }} onClick={handleCopySummary}>
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? (isEn ? 'Copied' : 'Copiado') : isEn ? 'Copy' : 'Copiar'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* DST & Disambiguation Notice */}
      {(fromTz.disambiguationEn || toTz.disambiguationEn || fromDst.isDstActive || toDst.isDstActive) && (
        <div className="tool-callout" role="note">
          <Info size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {fromTz.disambiguationEn && (
              <span>
                <strong>{fromTz.abbr}:</strong> {isEn ? fromTz.disambiguationEn : fromTz.disambiguationEs}
              </span>
            )}
            {toTz.disambiguationEn && toTz.id !== fromTz.id && (
              <span>
                <strong>{toTz.abbr}:</strong> {isEn ? toTz.disambiguationEn : toTz.disambiguationEs}
              </span>
            )}
            {fromDst.isDstActive && !fromTz.fixedOffsetMinutes && fromTz.dstPairAbbr && (
              <span>
                {isEn
                  ? `Daylight Saving Time is currently active in ${fromTz.sampleCity} (${fromTz.dstPairAbbr}, ${formatOffsetMinutes(fromOffset)}).`
                  : `El horario de verano está activo ahora en ${fromTz.sampleCity} (${fromTz.dstPairAbbr}, ${formatOffsetMinutes(fromOffset)}).`}
              </span>
            )}
            {toDst.isDstActive && !toTz.fixedOffsetMinutes && toTz.dstPairAbbr && toTz.id !== fromTz.id && (
              <span>
                {isEn
                  ? `Daylight Saving Time is currently active in ${toTz.sampleCity} (${toTz.dstPairAbbr}, ${formatOffsetMinutes(toOffset)}).`
                  : `El horario de verano está activo ahora en ${toTz.sampleCity} (${toTz.dstPairAbbr}, ${formatOffsetMinutes(toOffset)}).`}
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
              {isEn
                ? `24-Hour ${fromTz.abbr} to ${toTz.abbr} Chart`
                : `Tabla 24 horas: ${fromTz.abbr} a ${toTz.abbr}`}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              {isEn
                ? 'Click any row to highlight it. Green rows indicate shared business hours (9:00–18:00).'
                : 'Haz clic en cualquier fila para resaltarla. Las filas verdes marcan horario laboral compartido (9:00–18:00).'}
            </p>
          </div>
          <span className="tool-badge tool-badge--open">
            {isEn ? '9–18h Overlap' : 'Franja laboral 9–18h'}
          </span>
        </div>

        <div className="tool-table-scroll">
          <table className="tool-table">
            <thead>
              <tr>
                <th>{fromTz.abbr} ({formatOffsetMinutes(fromOffset)})</th>
                <th>{toTz.abbr} ({formatOffsetMinutes(toOffset)})</th>
                <th>{isEn ? 'Window' : 'Franja'}</th>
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
                        {row.to.dayShift > 0 ? '+1d' : '-1d'}
                      </span>
                    )}
                  </td>
                  <td>
                    {row.isOverlap ? (
                      <span className="tool-badge tool-badge--open">
                        {isEn ? 'Best for meetings' : 'Ideal reuniones'}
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
      <ToolGuide toolId="tz-converter" />
    </section>
  );
};
