import React, { useState } from 'react';
import { AlarmClock, Plus, Trash2, BellRing, Volume2 } from 'lucide-react';
import { PersistentTimeTools } from '../lib/useTimeTools';
import { useLanguage } from '../lib/i18n.tsx';
import { ToolGuide } from './ToolGuide';

interface AlarmProps {
  is24Hour: boolean;
  tools: PersistentTimeTools;
}

export const Alarm: React.FC<AlarmProps> = ({ is24Hour, tools }) => {
  const { language, t } = useLanguage();
  const isEn = language === 'en';

  const {
    alarms,
    ringingAlarm,
    addAlarm,
    toggleAlarm,
    removeAlarm,
    dismissAlarm,
    testTone
  } = tools;

  const [hourInput, setHourInput] = useState(is24Hour ? '07' : '7');
  const [minuteInput, setMinuteInput] = useState('30');
  const [periodInput, setPeriodInput] = useState<'AM' | 'PM'>('AM');
  const [labelInput, setLabelInput] = useState('');

  const handleAddAlarm = (e: React.FormEvent) => {
    e.preventDefault();
    let h = parseInt(hourInput, 10) || 0;
    const m = Math.max(0, Math.min(59, parseInt(minuteInput, 10) || 0));
    if (!is24Hour) {
      h = Math.max(1, Math.min(12, h));
      if (periodInput === 'AM') {
        h = h === 12 ? 0 : h;
      } else {
        h = h === 12 ? 12 : h + 12;
      }
    } else {
      h = Math.max(0, Math.min(23, h));
    }
    addAlarm(h, m, labelInput.trim() || t.tools.alarm);
    setLabelInput('');
  };

  const formatAlarmTime = (h: number, m: number) => {
    if (is24Hour) {
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
    }
    const period = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;
    return `${displayH}:${m.toString().padStart(2, '0')} ${period}`;
  };

  return (
    <section
      style={{
        maxWidth: '620px',
        margin: '0 auto',
        padding: '3rem 1.25rem 4.5rem'
      }}
      aria-label={t.tools.alarm}
    >
      <div style={{ marginBottom: '1.5rem' }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.4rem, 3vw, 1.85rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: 'var(--ink-primary)',
            marginBottom: '0.25rem'
          }}
        >
          {t.tools.alarm}
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
          {isEn
            ? 'Alarms stay active even as you browse other tabs in 9:41.'
            : 'Las alarmas siguen activas aunque navegues a otras secciones de 9:41.'}
        </p>
      </div>

      {ringingAlarm && (
        <div
          role="alert"
          className="surface-card"
          style={{
            padding: '1.25rem',
            marginBottom: '1.25rem',
            borderColor: 'var(--status-danger)',
            background: 'var(--status-danger-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <BellRing size={20} style={{ color: 'var(--status-danger)', animation: 'pulse 1.2s infinite' }} aria-hidden="true" />
            <div>
              <div className="mono tabular-nums" style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--ink-primary)' }}>
                {formatAlarmTime(ringingAlarm.hours, ringingAlarm.minutes)}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>{ringingAlarm.label}</div>
            </div>
          </div>
          <button type="button" className="btn-primary" onClick={dismissAlarm}>
            {isEn ? 'Dismiss' : 'Detener'}
          </button>
        </div>
      )}

      {/* Create Alarm Form */}
      <form
        onSubmit={handleAddAlarm}
        className="surface-card"
        style={{
          padding: '1.35rem',
          marginBottom: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: is24Hour ? '1fr 1fr' : '1fr 1fr auto', gap: '0.75rem', alignItems: 'end' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
            <span>{is24Hour ? (isEn ? 'Hour (0–23)' : 'Hora (0–23)') : (isEn ? 'Hour (1–12)' : 'Hora (1–12)')}</span>
            <input
              type="number"
              min={is24Hour ? 0 : 1}
              max={is24Hour ? 23 : 12}
              value={hourInput}
              onChange={(e) => setHourInput(e.target.value)}
              className="mono tabular-nums"
              style={{
                padding: '0.65rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-strong)',
                background: 'var(--surface-subtle)',
                fontSize: '1.15rem',
                fontWeight: 600
              }}
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
            <span>{isEn ? 'Minute (0–59)' : 'Minuto (0–59)'}</span>
            <input
              type="number"
              min={0}
              max={59}
              value={minuteInput}
              onChange={(e) => setMinuteInput(e.target.value)}
              className="mono tabular-nums"
              style={{
                padding: '0.65rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-strong)',
                background: 'var(--surface-subtle)',
                fontSize: '1.15rem',
                fontWeight: 600
              }}
            />
          </label>

          {!is24Hour && (
            <div className="segmented-control" style={{ height: '48px' }}>
              <button
                type="button"
                className="segmented-item"
                data-active={periodInput === 'AM'}
                onClick={() => setPeriodInput('AM')}
                style={{ height: '100%' }}
              >
                AM
              </button>
              <button
                type="button"
                className="segmented-item"
                data-active={periodInput === 'PM'}
                onClick={() => setPeriodInput('PM')}
                style={{ height: '100%' }}
              >
                PM
              </button>
            </div>
          )}
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
          <span>{isEn ? 'Label (optional)' : 'Etiqueta (opcional)'}</span>
          <input
            type="text"
            value={labelInput}
            onChange={(e) => setLabelInput(e.target.value)}
            placeholder={isEn ? 'Standup meeting, Focus block...' : 'Reunión diaria, Bloque de enfoque...'}
            style={{
              padding: '0.65rem 0.85rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-strong)',
              background: 'var(--surface-subtle)',
              fontSize: '0.925rem'
            }}
          />
        </label>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
          <button type="button" className="btn-secondary" onClick={testTone}>
            <Volume2 size={15} aria-hidden="true" />
            <span>{isEn ? 'Test tone' : 'Probar tono'}</span>
          </button>
          <button type="submit" className="btn-primary">
            <Plus size={15} aria-hidden="true" />
            <span>{isEn ? 'Add alarm' : 'Crear alarma'}</span>
          </button>
        </div>
      </form>

      {/* Active Alarms List */}
      {alarms.length === 0 ? (
        <div
          className="surface-card"
          style={{
            padding: '2rem',
            textAlign: 'center',
            color: 'var(--ink-muted)',
            fontSize: '0.9rem'
          }}
        >
          <AlarmClock size={22} style={{ marginBottom: '0.5rem', opacity: 0.6 }} aria-hidden="true" />
          <p>{isEn ? 'No alarms configured yet.' : 'No tienes alarmas programadas.'}</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {alarms.map((alarm) => (
            <div
              key={alarm.id}
              className="surface-card"
              style={{
                padding: '1rem 1.2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                opacity: alarm.enabled ? 1 : 0.6
              }}
            >
              <div>
                <div className="mono tabular-nums" style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {formatAlarmTime(alarm.hours, alarm.minutes)}
                </div>
                <div style={{ fontSize: '0.825rem', color: 'var(--ink-secondary)' }}>{alarm.label}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={alarm.enabled}
                  className="btn-secondary"
                  style={{
                    minHeight: 34,
                    padding: '0 0.85rem',
                    fontSize: '0.8rem',
                    borderColor: alarm.enabled ? 'var(--accent-primary)' : 'var(--border-strong)',
                    color: alarm.enabled ? 'var(--accent-primary)' : 'var(--ink-secondary)'
                  }}
                  onClick={() => toggleAlarm(alarm.id)}
                >
                  {alarm.enabled ? (isEn ? 'On' : 'Activa') : (isEn ? 'Off' : 'Pausada')}
                </button>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => removeAlarm(alarm.id)}
                  aria-label={`${isEn ? 'Delete alarm' : 'Eliminar alarma'} ${alarm.label}`}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <ToolGuide toolId="alarm" />
    </section>
  );
};
