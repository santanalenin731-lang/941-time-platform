import React, { useMemo, useState } from 'react';
import { Cake, Sparkles, Copy, Check, CalendarHeart } from 'lucide-react';
import { parseLocalDate } from '../lib/dateAstronomy';
import { useClock } from '../lib/useClock';
import { useLanguage } from '../lib/i18n.tsx';
import { COMMON_TOOL_UI, AGE_CALCULATOR_UI } from '../data/uiToolsTranslations';
import '../styles/tools.css';
import { ToolGuide } from './ToolGuide';

export const AgeCalculator: React.FC = () => {
  const { language, languageInfo } = useLanguage();
  const common = COMMON_TOOL_UI[language] ?? COMMON_TOOL_UI.en;
  const ui = AGE_CALCULATOR_UI[language] ?? AGE_CALCULATOR_UI.en;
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
        label: ui.milestone10k((10_000).toLocaleString(languageInfo.locale)),
        date: new Date(birth.getTime() + 10_000 * 86_400_000),
        reached: totalDays >= 10_000
      },
      {
        id: 'next-days',
        label: ui.milestoneNextDays(nextDayMilestone.toLocaleString(languageInfo.locale)),
        date: new Date(birth.getTime() + nextDayMilestone * 86_400_000),
        reached: false
      },
      {
        id: '1b-sec',
        label: ui.milestone1bSec,
        date: new Date(birth.getTime() + 1_000_000_000 * 1000),
        reached: totalSeconds >= 1_000_000_000
      },
      {
        id: '15k-days',
        label: ui.milestone15k((15_000).toLocaleString(languageInfo.locale)),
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
  }, [birthDateStr, nowTs, now, languageInfo.locale, ui]);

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
    <section className="tool-page" aria-label={ui.ariaLabel}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <Cake size={13} aria-hidden="true" />
          <span>{ui.eyebrow}</span>
        </span>
        <h1 className="tool-title">
          {ui.title}
        </h1>
        <p className="tool-subtitle">
          {ui.subtitle}
        </p>
      </header>

      <div className="surface-card tool-stage-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ minWidth: '220px' }}>
            <label htmlFor="birth-date" className="tool-pane-label" style={{ display: 'block', marginBottom: '0.4rem' }}>
              {ui.dobLabel}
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
                {ui.bornOnWeekday(stats.bornWeekday)}
              </span>
            </div>
          )}
        </div>

        {stats ? (
          <div>
            <div className="tool-clock-readout tool-clock-readout--accent" style={{ marginBottom: '0.4rem' }}>
              {stats.years} {ui.yrs} · {stats.months} {ui.mo} · {stats.days} {ui.d}
            </div>
            <div className="mono" style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
              {stats.hours.toString().padStart(2, '0')}{common.units.h} : {stats.minutes.toString().padStart(2, '0')}{common.units.m} : {stats.seconds.toString().padStart(2, '0')}{common.units.s}
              {' · '}
              {stats.totalSeconds.toLocaleString(languageInfo.locale)} {ui.secondsLived}
            </div>
          </div>
        ) : (
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
            {ui.invalidBirthDate}
          </p>
        )}
      </div>

      {stats && (
        <>
          <div className="tool-metrics-grid">
            <div className="tool-metric-card">
              <span className="tool-metric-label">
                <CalendarHeart size={13} aria-hidden="true" />
                {ui.nextBirthday}
              </span>
              <span className="tool-metric-value">
                {stats.daysUntilBday.toLocaleString(languageInfo.locale)} {ui.daysUnit}
              </span>
              <span className="tool-metric-sub">
                {ui.turningOn(stats.turningAge, formatShortDate(stats.nextBday))}
              </span>
            </div>

            <div className="tool-metric-card">
              <span className="tool-metric-label">{ui.totalDaysLived}</span>
              <span className="tool-metric-value">{stats.totalDays.toLocaleString(languageInfo.locale)}</span>
              <span className="tool-metric-sub">{stats.totalWeeks.toLocaleString(languageInfo.locale)} {ui.weeksUnit}</span>
            </div>

            <div className="tool-metric-card">
              <span className="tool-metric-label">{ui.totalHoursLived}</span>
              <span className="tool-metric-value">{stats.totalHours.toLocaleString(languageInfo.locale)}</span>
              <span className="tool-metric-sub">{ui.continuousTime}</span>
            </div>
          </div>

          {/* Shareable Milestones */}
          <div className="surface-card tool-stage-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
              <Sparkles size={16} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                {ui.milestonesTitle}
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.65rem' }}>
              {stats.milestones.map((m) => {
                const formatted = formatShortDate(m.date);
                const shareText = ui.shareMilestoneText(m.label, formatted);
                return (
                  <div key={m.id} className="tool-code-row">
                    <div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.15rem' }}>
                        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                          {m.label}
                        </span>
                        <span className={`tool-badge ${m.reached ? 'tool-badge--open' : 'tool-badge--accent'}`}>
                          {m.reached ? ui.reached : ui.upcoming}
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
                      aria-label={ui.copyMilestone}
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
