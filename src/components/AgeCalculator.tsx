import React, { useMemo, useState } from 'react';
import { Cake, Sparkles, Copy, Check, CalendarHeart } from 'lucide-react';
import { parseLocalDate } from '../lib/dateAstronomy';
import { useClock } from '../lib/useClock';
import { useLanguage } from '../lib/i18n.tsx';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

export const AgeCalculator: React.FC = () => {
  const { language, languageInfo } = useLanguage();
  const isEn = language === 'en';
  const nowTs = useClock();
  const now = useMemo(() => new Date(nowTs), [nowTs]);

  const [birthDateStr, setBirthDateStr] = useState<string>('1995-05-15');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const stats = useMemo(() => {
    const birth = parseLocalDate(birthDateStr);
    birth.setHours(0, 0, 0, 0);
    if (Number.isNaN(birth.getTime()) || birth.getTime() > nowTs) {
      return null;
    }

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const elapsedMs = nowTs - birth.getTime();
    const totalSeconds = Math.floor(elapsedMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    const totalWeeks = Math.floor(totalDays / 7);

    // Next birthday
    let nextBday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate(), 0, 0, 0);
    if (nextBday.getTime() <= nowTs) {
      nextBday = new Date(now.getFullYear() + 1, birth.getMonth(), birth.getDate(), 0, 0, 0);
    }
    const daysUntilBday = Math.ceil((nextBday.getTime() - nowTs) / 86_400_000);

    const bornWeekday = new Intl.DateTimeFormat(languageInfo.locale, { weekday: 'long' }).format(birth);

    // Shareable milestones
    const dayMilestones = [5000, 10000, 15000, 20000, 25000, 30000];
    const nextDayMilestone = dayMilestones.find((m) => m > totalDays) || 35000;
    const milestones = [
      {
        id: '10k-days',
        labelEn: '10,000 Days Alive',
        labelEs: '10,000 días de vida',
        date: new Date(birth.getTime() + 10_000 * 86_400_000),
        reached: totalDays >= 10_000
      },
      {
        id: 'next-days',
        labelEn: `${nextDayMilestone.toLocaleString()} Days Milestone`,
        labelEs: `Hito de ${nextDayMilestone.toLocaleString()} días`,
        date: new Date(birth.getTime() + nextDayMilestone * 86_400_000),
        reached: false
      },
      {
        id: '1b-sec',
        labelEn: '1 Billion Seconds Old',
        labelEs: '1,000 millones de segundos',
        date: new Date(birth.getTime() + 1_000_000_000 * 1000),
        reached: totalSeconds >= 1_000_000_000
      },
      {
        id: '15k-days',
        labelEn: '15,000 Days Alive',
        labelEs: '15,000 días de vida',
        date: new Date(birth.getTime() + 15_000 * 86_400_000),
        reached: totalDays >= 15_000
      }
    ].filter((m, idx, arr) => arr.findIndex((x) => x.date.getTime() === m.date.getTime()) === idx);

    return {
      years,
      months,
      days,
      hours: now.getHours(),
      minutes: now.getMinutes(),
      seconds: now.getSeconds(),
      totalDays,
      totalWeeks,
      totalHours,
      totalSeconds,
      daysUntilBday,
      nextBday,
      turningAge: years + 1,
      bornWeekday,
      milestones
    };
  }, [birthDateStr, nowTs, now, languageInfo.locale]);

  const formatShortDate = (d: Date) =>
    new Intl.DateTimeFormat(languageInfo.locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(d);

  const handleCopyMilestone = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <section className="tool-page" aria-label={isEn ? 'Exact Age Calculator' : 'Calculadora de Edad Exacta'}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <Cake size={13} aria-hidden="true" />
          <span>{isEn ? 'Chronological Precision' : 'Precisión Cronológica'}</span>
        </span>
        <h1 className="tool-title">
          {isEn ? 'Exact Age & Life Milestones Calculator' : 'Calculadora de Edad Exacta e Hitos'}
        </h1>
        <p className="tool-subtitle">
          {isEn
            ? 'Live age counter down to the second, next birthday countdown, total days lived, and shareable milestones like your 10,000th day or 1 billionth second.'
            : 'Contador de edad exacta al segundo, cuenta regresiva para tu próximo cumpleaños, total de días vividos e hitos compartibles como tu día 10,000 o tus 1,000 millones de segundos.'}
        </p>
      </header>

      <div className="surface-card tool-stage-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ minWidth: '220px' }}>
            <label htmlFor="birth-date" className="tool-pane-label" style={{ display: 'block', marginBottom: '0.4rem' }}>
              {isEn ? 'Date of Birth' : 'Fecha de nacimiento'}
            </label>
            <input
              id="birth-date"
              type="date"
              className="tool-input mono"
              value={birthDateStr}
              onChange={(e) => setBirthDateStr(e.target.value)}
            />
          </div>

          {stats && (
            <div style={{ textAlign: 'right' }}>
              <span className="tool-badge tool-badge--accent" style={{ textTransform: 'capitalize' }}>
                {isEn ? `Born on a ${stats.bornWeekday}` : `Naciste un ${stats.bornWeekday}`}
              </span>
            </div>
          )}
        </div>

        {stats ? (
          <div>
            <div className="tool-clock-readout tool-clock-readout--accent" style={{ marginBottom: '0.4rem' }}>
              {stats.years} {isEn ? 'yrs' : 'años'} · {stats.months} {isEn ? 'mo' : 'm'} · {stats.days} {isEn ? 'd' : 'd'}
            </div>
            <div className="mono" style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
              {stats.hours.toString().padStart(2, '0')}h : {stats.minutes.toString().padStart(2, '0')}m : {stats.seconds.toString().padStart(2, '0')}s
              {' · '}
              {stats.totalSeconds.toLocaleString()} {isEn ? 'seconds lived' : 'segundos vividos'}
            </div>
          </div>
        ) : (
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
            {isEn ? 'Select a valid birth date in the past.' : 'Selecciona una fecha de nacimiento válida en el pasado.'}
          </p>
        )}
      </div>

      {stats && (
        <>
          <div className="tool-metrics-grid">
            <div className="tool-metric-card">
              <span className="tool-metric-label">
                <CalendarHeart size={13} aria-hidden="true" />
                {isEn ? 'Next Birthday' : 'Próximo cumpleaños'}
              </span>
              <span className="tool-metric-value">
                {stats.daysUntilBday} {isEn ? 'days' : 'días'}
              </span>
              <span className="tool-metric-sub">
                {isEn ? `Turning ${stats.turningAge} on ${formatShortDate(stats.nextBday)}` : `Cumples ${stats.turningAge} el ${formatShortDate(stats.nextBday)}`}
              </span>
            </div>

            <div className="tool-metric-card">
              <span className="tool-metric-label">{isEn ? 'Total Days Lived' : 'Total de días vividos'}</span>
              <span className="tool-metric-value">{stats.totalDays.toLocaleString()}</span>
              <span className="tool-metric-sub">{stats.totalWeeks.toLocaleString()} {isEn ? 'weeks' : 'semanas'}</span>
            </div>

            <div className="tool-metric-card">
              <span className="tool-metric-label">{isEn ? 'Total Hours Lived' : 'Horas vividas'}</span>
              <span className="tool-metric-value">{stats.totalHours.toLocaleString()}</span>
              <span className="tool-metric-sub">{isEn ? 'Continuous chronological time' : 'Tiempo cronológico continuo'}</span>
            </div>
          </div>

          {/* Shareable Milestones */}
          <div className="surface-card tool-stage-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
              <Sparkles size={16} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                {isEn ? 'Shareable Life Milestones' : 'Hitos Cronológicos Compartibles'}
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.65rem' }}>
              {stats.milestones.map((m) => {
                const formatted = formatShortDate(m.date);
                const shareText = isEn
                  ? `${m.labelEn}: ${formatted} — calculated on 941.am`
                  : `${m.labelEs}: ${formatted} — calculado en 941.am`;
                return (
                  <div key={m.id} className="tool-code-row">
                    <div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.15rem' }}>
                        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                          {isEn ? m.labelEn : m.labelEs}
                        </span>
                        <span className={`tool-badge ${m.reached ? 'tool-badge--open' : 'tool-badge--accent'}`}>
                          {m.reached ? (isEn ? 'Reached' : 'Cumplido') : isEn ? 'Upcoming' : 'Próximo'}
                        </span>
                      </div>
                      <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                        {formatted}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn-icon"
                      style={{ width: '32px', height: '32px', flexShrink: 0 }}
                      onClick={() => handleCopyMilestone(m.id, shareText)}
                      aria-label={isEn ? 'Copy milestone' : 'Copiar hito'}
                    >
                      {copiedId === m.id ? <Check size={14} style={{ color: 'var(--status-open)' }} /> : <Copy size={14} />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
      <ToolGuide toolId="age" />
    </section>
  );
};
