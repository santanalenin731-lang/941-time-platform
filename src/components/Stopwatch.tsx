import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flag } from 'lucide-react';
import { useLanguage } from '../lib/i18n.tsx';
import { COMMON_TOOL_UI, STOPWATCH_UI } from '../data/uiToolsTranslations';
import { ToolGuide } from './ToolGuide';

function formatStopwatch(ms: number) {
  const totalCs = Math.floor(ms / 10);
  const cs = totalCs % 100;
  const totalSec = Math.floor(totalCs / 100);
  const secs = totalSec % 60;
  const mins = Math.floor(totalSec / 60) % 60;
  const hrs = Math.floor(totalSec / 3600);

  const main =
    hrs > 0
      ? `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
      : `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  return { main, cs: cs.toString().padStart(2, '0') };
}

export const Stopwatch: React.FC = () => {
  const { language, t } = useLanguage();
  const common = COMMON_TOOL_UI[language] ?? COMMON_TOOL_UI.en;
  const ui = STOPWATCH_UI[language] ?? STOPWATCH_UI.en;

  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  const startRef = useRef<number>(0);

  // Drift-free performance.now() loop
  useEffect(() => {
    if (!isRunning) return;
    startRef.current = performance.now() - elapsedMs;

    let rafId = 0;
    const tick = () => {
      setElapsedMs(performance.now() - startRef.current);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  const handleLap = () => {
    if (!isRunning && elapsedMs === 0) return;
    setLaps((prev) => [elapsedMs, ...prev]);
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedMs(0);
    setLaps([]);
  };

  const { main, cs } = formatStopwatch(elapsedMs);

  return (
    <section
      style={{
        maxWidth: '580px',
        margin: '0 auto',
        padding: '3rem 1.25rem 4.5rem',
        textAlign: 'center'
      }}
      aria-label={t.tools.stopwatch}
    >
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.4rem, 3vw, 1.85rem)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          color: 'var(--ink-primary)',
          marginBottom: '1.5rem'
        }}
      >
        {t.tools.stopwatch}
      </h1>

      <div className="surface-card" style={{ padding: '2.25rem 1.75rem', marginBottom: '1.25rem' }}>
        <div
          className="tabular-nums"
          style={{
            fontFamily: 'var(--font-clock)',
            fontSize: 'clamp(3.4rem, 11vw, 5.2rem)',
            fontWeight: 700,
            letterSpacing: '-0.05em',
            color: 'var(--ink-primary)',
            lineHeight: 1,
            marginBottom: '1.75rem'
          }}
        >
          {main}
          <span className="tabular-nums" style={{ fontSize: 'clamp(1.6rem, 4.5vw, 2.3rem)', color: 'var(--accent-primary)', fontWeight: 600 }}>
            .{cs}
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.65rem' }}>
          <button
            type="button"
            className="btn-primary"
            style={{ minWidth: 128 }}
            onClick={() => setIsRunning((prev) => !prev)}
          >
            {isRunning ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            <span>{isRunning ? common.pause : common.start}</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={handleLap}
            disabled={!isRunning && elapsedMs === 0}
            style={{ opacity: !isRunning && elapsedMs === 0 ? 0.5 : 1 }}
          >
            <Flag size={15} aria-hidden="true" />
            <span>{ui.lap}</span>
          </button>

          <button type="button" className="btn-secondary" onClick={handleReset}>
            <RotateCcw size={15} aria-hidden="true" />
            <span>{common.reset}</span>
          </button>
        </div>
      </div>

      {laps.length > 0 && (
        <div className="surface-card" style={{ padding: '0.75rem 1.25rem', textAlign: 'left' }}>
          {laps.map((lapMs, index) => {
            const lapNum = laps.length - index;
            const prevMs = laps[index + 1] ?? 0;
            const split = formatStopwatch(lapMs - prevMs);
            const total = formatStopwatch(lapMs);

            return (
              <div
                key={`${lapNum}-${lapMs}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.6rem 0',
                  borderBottom: index < laps.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                  fontSize: '0.875rem'
                }}
              >
                <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                  #{lapNum.toString().padStart(2, '0')}
                </span>
                <span className="mono tabular-nums" style={{ color: 'var(--ink-secondary)' }}>
                  +{split.main}.{split.cs}
                </span>
                <span className="mono tabular-nums" style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
                  {total.main}.{total.cs}
                </span>
              </div>
            );
          })}
        </div>
      )}
      <ToolGuide toolId="stopwatch" />
    </section>
  );
};
