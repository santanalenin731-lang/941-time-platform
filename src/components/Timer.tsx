import React from 'react';
import { Play, Pause, RotateCcw, BellRing } from 'lucide-react';
import { PersistentTimeTools, formatTimerCompact } from '../lib/useTimeTools';
import { useLanguage } from '../lib/i18n.tsx';
import { ToolGuide } from './ToolGuide';

const PRESETS_SECONDS = [
  { label: '1m', seconds: 60 },
  { label: '5m', seconds: 300 },
  { label: '10m', seconds: 600 },
  { label: '25m', seconds: 1500 },
  { label: '45m', seconds: 2700 }
];

interface TimerProps {
  tools: PersistentTimeTools;
}

export const Timer: React.FC<TimerProps> = ({ tools }) => {
  const { language, t } = useLanguage();
  const isEn = language === 'en';

  const {
    timerInitialMs,
    timerRemainingMs,
    timerRunning,
    timerFinished,
    selectTimerPreset,
    toggleTimer,
    resetTimer
  } = tools;

  const formatted = formatTimerCompact(timerRemainingMs);
  const progress =
    timerInitialMs > 0 ? Math.min(100, Math.max(0, (timerRemainingMs / timerInitialMs) * 100)) : 0;

  return (
    <section
      style={{
        maxWidth: '580px',
        margin: '0 auto',
        padding: '3rem 1.25rem 4.5rem',
        textAlign: 'center'
      }}
      aria-label={t.tools.timer}
    >
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.4rem, 3vw, 1.85rem)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          color: 'var(--ink-primary)',
          marginBottom: '0.35rem'
        }}
      >
        {t.tools.timer}
      </h1>
      <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBottom: '1.5rem' }}>
        {isEn
          ? 'Keeps running in the background while you navigate 9:41.'
          : 'Sigue activo en segundo plano aunque navegues por 9:41.'}
      </p>

      <div className="surface-card" style={{ padding: '2.25rem 1.75rem' }}>
        <div
          className="tabular-nums"
          style={{
            fontFamily: 'var(--font-clock)',
            fontSize: 'clamp(3.6rem, 12vw, 5.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.05em',
            color: timerFinished ? 'var(--status-danger)' : 'var(--ink-primary)',
            lineHeight: 1,
            marginBottom: '1.25rem'
          }}
        >
          {formatted}
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{ marginBottom: '1.75rem' }}
        >
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
              background: timerFinished ? 'var(--status-danger)' : 'var(--accent-primary)',
              transition: timerRunning ? 'none' : 'width 200ms ease'
            }}
          />
        </div>

        {timerFinished && (
          <div
            role="status"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.4rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              background: 'var(--status-danger-soft)',
              color: 'var(--status-danger)',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '1.25rem',
              animation: 'pulse 1.5s ease-in-out infinite'
            }}
          >
            <BellRing size={15} aria-hidden="true" />
            <span>{isEn ? 'Time is up' : 'Tiempo completado'}</span>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
          <button
            type="button"
            className="btn-primary"
            style={{ minWidth: 132 }}
            onClick={toggleTimer}
          >
            {timerRunning ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            <span>{timerRunning ? (isEn ? 'Pause' : 'Pausar') : (isEn ? 'Start' : 'Iniciar')}</span>
          </button>

          <button type="button" className="btn-secondary" onClick={resetTimer}>
            <RotateCcw size={15} aria-hidden="true" />
            <span>{isEn ? 'Reset' : 'Reiniciar'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.45rem' }}>
          {PRESETS_SECONDS.map((p) => (
            <button
              key={p.seconds}
              type="button"
              className="segmented-item"
              data-active={timerInitialMs === p.seconds * 1000}
              style={{
                border: '1px solid var(--border-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem'
              }}
              onClick={() => selectTimerPreset(p.seconds)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <ToolGuide toolId="timer" />
    </section>
  );
};
