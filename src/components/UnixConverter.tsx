import React, { useMemo, useState } from 'react';
import { Terminal, Copy, Check, Pause, Play, RotateCcw } from 'lucide-react';
import { useClock } from '../lib/useClock';
import { useLanguage } from '../lib/i18n.tsx';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

type DetectedUnit = 'seconds' | 'milliseconds' | 'microseconds' | 'nanoseconds';

function parseEpochInput(raw: string): { date: Date | null; unit: DetectedUnit; seconds: number } {
  const cleaned = raw.trim();
  if (!cleaned || !/^-?\d+$/.test(cleaned)) {
    return { date: null, unit: 'seconds', seconds: 0 };
  }
  const num = Number(cleaned);
  if (!Number.isFinite(num)) return { date: null, unit: 'seconds', seconds: 0 };
  const abs = Math.abs(num);

  let ms = num * 1000;
  let unit: DetectedUnit = 'seconds';
  if (abs >= 1e17) {
    unit = 'nanoseconds';
    ms = Math.floor(num / 1e6);
  } else if (abs >= 1e14) {
    unit = 'microseconds';
    ms = Math.floor(num / 1e3);
  } else if (abs >= 1e11) {
    unit = 'milliseconds';
    ms = num;
  }

  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return { date: null, unit, seconds: 0 };
  return { date: d, unit, seconds: Math.floor(ms / 1000) };
}

function formatRelative(targetMs: number, nowMs: number, locale: string): string {
  const diffSec = Math.round((targetMs - nowMs) / 1000);
  const abs = Math.abs(diffSec);
  try {
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
    if (abs < 60) return rtf.format(diffSec, 'second');
    if (abs < 3600) return rtf.format(Math.round(diffSec / 60), 'minute');
    if (abs < 86400) return rtf.format(Math.round(diffSec / 3600), 'hour');
    if (abs < 2592000) return rtf.format(Math.round(diffSec / 86400), 'day');
    if (abs < 31536000) return rtf.format(Math.round(diffSec / 2592000), 'month');
    return rtf.format(Math.round(diffSec / 31536000), 'year');
  } catch {
    return `${diffSec}s`;
  }
}

function toLocalDatetimeInput(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export const UnixConverter: React.FC = () => {
  const { language, languageInfo } = useLanguage();
  const isEn = language === 'en';
  const nowTs = useClock();

  const [isPaused, setIsPaused] = useState(false);
  const [pausedTs, setPausedTs] = useState<number>(nowTs);
  const [epochInput, setEpochInput] = useState<string>(() => Math.floor(Date.now() / 1000).toString());
  const [dateInput, setDateInput] = useState<string>(() => toLocalDatetimeInput(new Date()));
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const liveTs = isPaused ? pausedTs : nowTs;
  const liveSeconds = Math.floor(liveTs / 1000);

  const parsed = useMemo(() => parseEpochInput(epochInput), [epochInput]);

  const copyValue = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleTogglePause = () => {
    if (!isPaused) setPausedTs(nowTs);
    setIsPaused((prev) => !prev);
  };

  const handleUseNow = () => {
    const sec = Math.floor(Date.now() / 1000);
    setEpochInput(sec.toString());
    setDateInput(toLocalDatetimeInput(new Date(sec * 1000)));
  };

  const handleDateChange = (val: string) => {
    setDateInput(val);
    const d = new Date(val);
    if (!Number.isNaN(d.getTime())) {
      setEpochInput(Math.floor(d.getTime() / 1000).toString());
    }
  };

  const discordTags = useMemo(() => {
    const ts = parsed.date ? parsed.seconds : liveSeconds;
    return [
      { id: 'R', labelEn: 'Relative', labelEs: 'Relativo', code: `<t:${ts}:R>` },
      { id: 'F', labelEn: 'Full Date & Time', labelEs: 'Fecha y hora completa', code: `<t:${ts}:F>` },
      { id: 'f', labelEn: 'Short Date & Time', labelEs: 'Fecha y hora corta', code: `<t:${ts}:f>` },
      { id: 't', labelEn: 'Short Time', labelEs: 'Hora corta', code: `<t:${ts}:t>` },
      { id: 'D', labelEn: 'Long Date', labelEs: 'Fecha larga', code: `<t:${ts}:D>` },
      { id: 'slack', labelEn: 'Slack Markup', labelEs: 'Formato Slack', code: `<!date^${ts}^{date_short_pretty} {time}|${new Date(ts * 1000).toISOString()}>` }
    ];
  }, [parsed.date, parsed.seconds, liveSeconds]);

  const unitLabel: Record<DetectedUnit, string> = {
    seconds: isEn ? 'Seconds (10 digits)' : 'Segundos (10 dígitos)',
    milliseconds: isEn ? 'Milliseconds (13 digits)' : 'Milisegundos (13 dígitos)',
    microseconds: isEn ? 'Microseconds (16 digits)' : 'Microsegundos (16 dígitos)',
    nanoseconds: isEn ? 'Nanoseconds (19 digits)' : 'Nanosegundos (19 dígitos)'
  };

  return (
    <section className="tool-page" aria-label={isEn ? 'Unix Timestamp Converter' : 'Conversor de Unix Timestamp'}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <Terminal size={13} aria-hidden="true" />
          <span>{isEn ? 'Developer Precision Tool' : 'Herramienta para Desarrolladores'}</span>
        </span>
        <h1 className="tool-title">
          {isEn ? 'Unix Timestamp & Epoch Converter' : 'Conversor Unix Timestamp / Epoch & ISO-8601'}
        </h1>
        <p className="tool-subtitle">
          {isEn
            ? 'Live Epoch clock with automatic detection for seconds, milliseconds, microseconds, ISO-8601, RFC 2822, and Discord/Slack dynamic timestamp tags.'
            : 'Reloj Epoch en vivo con detección automática de segundos, milisegundos, microsegundos, ISO-8601, RFC 2822 y generador de etiquetas para Discord y Slack.'}
        </p>
      </header>

      {/* Live Epoch Hero Bar */}
      <div className="surface-card tool-stage-card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <span className="tool-pane-label">{isEn ? 'Current Unix Epoch Time (Seconds)' : 'Timestamp Unix Actual (Segundos)'}</span>
          <div className="tool-clock-readout tool-clock-readout--accent" style={{ marginTop: '0.25rem' }}>
            {liveSeconds}
          </div>
          <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
            ms: {liveTs} · {new Date(liveTs).toISOString()}
          </div>
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn-secondary" onClick={handleTogglePause}>
            {isPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            <span>{isPaused ? (isEn ? 'Resume' : 'Reanudar') : isEn ? 'Pause' : 'Pausar'}</span>
          </button>
          <button type="button" className="btn-primary" onClick={() => copyValue('live-sec', liveSeconds.toString())}>
            {copiedKey === 'live-sec' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span>{copiedKey === 'live-sec' ? (isEn ? 'Copied' : 'Copiado') : isEn ? 'Copy Epoch' : 'Copiar Epoch'}</span>
          </button>
        </div>
      </div>

      {/* Bidirectional Converter */}
      <div className="surface-card tool-stage-card">
        <div className="tool-pair-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          <div className="tool-pane">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <label htmlFor="epoch-input" className="tool-pane-label">
                {isEn ? 'Unix Timestamp (Auto-detect)' : 'Timestamp Unix (Auto-detección)'}
              </label>
              {parsed.date && (
                <span className="tool-badge tool-badge--accent">{unitLabel[parsed.unit]}</span>
              )}
            </div>
            <input
              id="epoch-input"
              type="text"
              inputMode="numeric"
              className="tool-input mono"
              value={epochInput}
              onChange={(e) => {
                setEpochInput(e.target.value);
                const next = parseEpochInput(e.target.value);
                if (next.date) setDateInput(toLocalDatetimeInput(next.date));
              }}
              placeholder="1795994863"
            />
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button type="button" className="tool-preset-chip" onClick={handleUseNow}>
                <RotateCcw size={12} aria-hidden="true" />
                <span>{isEn ? 'Now' : 'Ahora'}</span>
              </button>
              <button
                type="button"
                className="tool-preset-chip mono"
                onClick={() => {
                  const ms = Date.now().toString();
                  setEpochInput(ms);
                  setDateInput(toLocalDatetimeInput(new Date()));
                }}
              >
                {isEn ? 'Use ms' : 'Usar ms'}
              </button>
              <button
                type="button"
                className="tool-preset-chip mono"
                onClick={() => {
                  const next = (parsed.date ? parsed.seconds : liveSeconds) + 86400;
                  setEpochInput(next.toString());
                  setDateInput(toLocalDatetimeInput(new Date(next * 1000)));
                }}
              >
                +24h
              </button>
            </div>
          </div>

          <div className="tool-pane">
            <label htmlFor="human-date-input" className="tool-pane-label">
              {isEn ? 'Human Date & Time (Local)' : 'Fecha y Hora (Local)'}
            </label>
            <input
              id="human-date-input"
              type="datetime-local"
              className="tool-input mono"
              value={dateInput}
              onChange={(e) => handleDateChange(e.target.value)}
            />
            <span className="tool-metric-sub">
              {parsed.date
                ? `${isEn ? 'Relative:' : 'Relativo:'} ${formatRelative(parsed.date.getTime(), nowTs, languageInfo.locale)}`
                : isEn
                  ? 'Enter a valid numeric Unix timestamp'
                  : 'Introduce un timestamp Unix numérico válido'}
            </span>
          </div>
        </div>

        {/* Decoded Formats */}
        {parsed.date && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '1.15rem', paddingTop: '1.1rem', borderTop: '1px solid var(--border-subtle)' }}>
            {[
              {
                key: 'iso',
                label: 'ISO-8601 (UTC)',
                value: parsed.date.toISOString()
              },
              {
                key: 'rfc',
                label: 'RFC 2822 / GMT',
                value: parsed.date.toUTCString()
              },
              {
                key: 'local',
                label: isEn ? 'Your Local Time' : 'Tu Hora Local',
                value: new Intl.DateTimeFormat(languageInfo.locale, {
                  dateStyle: 'full',
                  timeStyle: 'long'
                }).format(parsed.date)
              },
              {
                key: 'ms',
                label: isEn ? 'Milliseconds' : 'Milisegundos',
                value: parsed.date.getTime().toString()
              }
            ].map((row) => (
              <div key={row.key} className="tool-code-row">
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', fontWeight: 600 }}>{row.label}</div>
                  <div className="tool-code-value">{row.value}</div>
                </div>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ minHeight: '32px', padding: '0 0.7rem', fontSize: '0.76rem', flexShrink: 0 }}
                  onClick={() => copyValue(row.key, row.value)}
                >
                  {copiedKey === row.key ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  <span>{copiedKey === row.key ? (isEn ? 'Copied' : 'Copiado') : isEn ? 'Copy' : 'Copiar'}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Discord & Slack Dynamic Timestamp Generator */}
      <div className="surface-card tool-stage-card">
        <div style={{ marginBottom: '0.9rem' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
            {isEn ? 'Discord & Slack Dynamic Timestamps' : 'Etiquetas Dinámicas para Discord y Slack'}
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
            {isEn
              ? 'Paste these snippets into Discord or Slack — every reader automatically sees the time in their own local timezone.'
              : 'Pega estos códigos en Discord o Slack: cada persona verá automáticamente la fecha y hora en su propia zona horaria.'}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.6rem' }}>
          {discordTags.map((tag) => (
            <div key={tag.id} className="tool-code-row">
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                  {isEn ? tag.labelEn : tag.labelEs}
                </div>
                <div className="tool-code-value">{tag.code}</div>
              </div>
              <button
                type="button"
                className="btn-icon"
                style={{ width: '32px', height: '32px', flexShrink: 0 }}
                onClick={() => copyValue(`tag-${tag.id}`, tag.code)}
                aria-label={`Copy ${tag.code}`}
              >
                {copiedKey === `tag-${tag.id}` ? <Check size={14} style={{ color: 'var(--status-open)' }} /> : <Copy size={14} />}
              </button>
            </div>
          ))}
        </div>
      </div>
      <ToolGuide toolId="unix" />
    </section>
  );
};
