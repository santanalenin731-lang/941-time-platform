import React, { useState, useMemo, useEffect } from 'react';
import {
  Plus,
  X,
  RotateCcw,
  Copy,
  Check,
  ChevronDown,
  Sparkles,
  Sun,
  Moon,
  Link2,
  CalendarPlus,
  ExternalLink
} from 'lucide-react';
import { City, CITIES_DATABASE } from '../data/cities';
import {
  getTimeInTimezoneAt,
  getTimeDifference,
  getBusinessStatus,
  findBestMeetingTime
} from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { useLanguage, getTranslatedCity, getTranslatedCountry } from '../lib/i18n.tsx';
import '../styles/comparator.css';
import { ToolGuide } from './ToolGuide';

interface TimeComparatorProps {
  initialCityA: City;
  initialCityB: City;
  is24Hour: boolean;
  onRequestCityPicker?: (onPick: (city: City) => void, title?: string) => void;
}

function parseSharedMeetingFromHash(): { cityIds: string[]; targetTimestampSec: number | null } {
  if (typeof window === 'undefined') return { cityIds: [], targetTimestampSec: null };
  const hash = window.location.hash || '';
  const qIdx = hash.indexOf('?');
  if (qIdx === -1) return { cityIds: [], targetTimestampSec: null };
  const params = new URLSearchParams(hash.slice(qIdx + 1));
  const cParam = params.get('c');
  const tParam = params.get('t');
  const cityIds = cParam ? cParam.split(',').map((s) => s.trim()).filter(Boolean) : [];
  const parsedT = tParam ? parseInt(tParam, 10) : NaN;
  return {
    cityIds,
    targetTimestampSec: Number.isFinite(parsedT) && parsedT > 0 ? parsedT : null
  };
}

function toIcsUtcString(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function getLocalDayKey(date: Date, timezone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
}

export const TimeComparator: React.FC<TimeComparatorProps> = ({
  initialCityA,
  initialCityB,
  is24Hour,
  onRequestCityPicker
}) => {
  const { language, languageInfo } = useLanguage();
  const isEn = language === 'en';
  const nowTs = useClock();

  const [cities, setCities] = useState<City[]>(() => {
    const shared = parseSharedMeetingFromHash();
    if (shared.cityIds.length >= 2) {
      const map = new Map(CITIES_DATABASE.map((c) => [c.id, c]));
      const resolved = shared.cityIds
        .map((id) => map.get(id))
        .filter((c): c is City => Boolean(c))
        .slice(0, 4);
      if (resolved.length >= 2) return resolved;
    }
    const second =
      initialCityB.id === initialCityA.id
        ? CITIES_DATABASE.find((c) => c.id !== initialCityA.id) || initialCityB
        : initialCityB;
    return [initialCityA, second];
  });

  const [offsetMinutes, setOffsetMinutes] = useState<number>(() => {
    const shared = parseSharedMeetingFromHash();
    if (shared.targetTimestampSec) {
      const diffMins = Math.round((shared.targetTimestampSec * 1000 - Date.now()) / 60000);
      const snapped = Math.round(diffMins / 30) * 30;
      return Math.max(-720, Math.min(720, snapped));
    }
    return 0;
  });

  const [copiedMode, setCopiedMode] = useState<'none' | 'text' | 'link'>('none');
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);

  // Close calendar popover on Escape
  useEffect(() => {
    if (!calendarMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCalendarMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [calendarMenuOpen]);

  const activeDate = useMemo(
    () => new Date(nowTs + offsetMinutes * 60000),
    [nowTs, offsetMinutes]
  );

  const bestOverlap = useMemo(() => findBestMeetingTime(cities), [cities]);

  const handleReplaceCity = (index: number) => {
    if (!onRequestCityPicker) return;
    onRequestCityPicker(
      (picked) => {
        setCities((prev) => {
          const next = [...prev];
          next[index] = picked;
          return next;
        });
      },
      isEn ? 'Select city to compare' : 'Seleccionar ciudad para comparar'
    );
  };

  const handleAddCity = () => {
    if (cities.length >= 4 || !onRequestCityPicker) return;
    onRequestCityPicker(
      (picked) => {
        setCities((prev) => (prev.some((c) => c.id === picked.id) ? prev : [...prev, picked]));
      },
      isEn ? 'Add city to meeting planner' : 'Añadir ciudad al comparador'
    );
  };

  const handleRemoveCity = (index: number) => {
    if (cities.length <= 2) return;
    setCities((prev) => prev.filter((_, i) => i !== index));
  };

  const handleJumpToOptimal = () => {
    const nowUtcMinutes = new Date(nowTs).getUTCHours() * 60 + new Date(nowTs).getUTCMinutes();
    const targetUtcMinutes = bestOverlap.startHourUTC * 60;
    let delta = targetUtcMinutes - nowUtcMinutes;
    if (delta > 720) delta -= 1440;
    if (delta < -720) delta += 1440;
    const snapped = Math.round(delta / 30) * 30;
    setOffsetMinutes(Math.max(-720, Math.min(720, snapped)));
  };

  const buildSummaryText = () =>
    cities
      .map((c) => {
        const info = getTimeInTimezoneAt(c.timezone, activeDate, is24Hour, false, languageInfo.locale);
        const tName = getTranslatedCity(c, language);
        return `${tName}: ${info.timeDigits}${!is24Hour && info.period ? ` ${info.period}` : ''} (${info.utcOffset}) — ${info.dateString}`;
      })
      .join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopiedMode('text');
      window.setTimeout(() => setCopiedMode('none'), 1800);
    } catch {
      // Ignore
    }
  };

  const handleCopyShareLink = async () => {
    const cityIds = cities.map((c) => c.id).join(',');
    const targetSec = Math.floor(activeDate.getTime() / 1000);
    const shareHash = `#meeting-planner?c=${encodeURIComponent(cityIds)}&t=${targetSec}`;
    const fullUrl = `${window.location.origin}${window.location.pathname}${shareHash}`;
    window.history.replaceState(null, '', shareHash);
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedMode('link');
      window.setTimeout(() => setCopiedMode('none'), 2000);
    } catch {
      // Ignore
    }
  };

  const handleDownloadIcs = () => {
    const start = new Date(activeDate);
    start.setSeconds(0, 0);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    const title = `9:41 Meeting — ${cities.map((c) => getTranslatedCity(c, language)).join(' / ')}`;
    const description = buildSummaryText().replace(/\n/g, '\\n');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//9:41 AM//Meeting Planner//EN',
      'BEGIN:VEVENT',
      `UID:941-${start.getTime()}@941.am`,
      `DTSTAMP:${toIcsUtcString(new Date())}`,
      `DTSTART:${toIcsUtcString(start)}`,
      `DTEND:${toIcsUtcString(end)}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '941-meeting.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setCalendarMenuOpen(false);
  };

  const handleOpenGoogleCalendar = () => {
    const start = new Date(activeDate);
    start.setSeconds(0, 0);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    const title = `Meeting — ${cities.map((c) => getTranslatedCity(c, language)).join(' / ')}`;
    const details = buildSummaryText();
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title
    )}&dates=${toIcsUtcString(start)}/${toIcsUtcString(end)}&details=${encodeURIComponent(details)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setCalendarMenuOpen(false);
  };

  const formatOffsetLabel = (mins: number) => {
    if (mins === 0) return isEn ? 'Live · Now' : 'En vivo · Ahora';
    const sign = mins > 0 ? '+' : '-';
    const abs = Math.abs(mins);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return m > 0 ? `${sign}${h}h ${m}m` : `${sign}${h}h`;
  };

  const getBand = (h: number): 'work' | 'extended' | 'night' => {
    if (h >= 9 && h < 18) return 'work';
    if ((h >= 7 && h < 9) || (h >= 18 && h < 22)) return 'extended';
    return 'night';
  };

  const statusLabels: Record<string, string> = {
    business: isEn ? 'Work hours' : 'Horario laboral',
    afterHours: isEn ? 'Extended' : 'Extendido',
    night: isEn ? 'Night' : 'Noche',
    weekend: isEn ? 'Weekend' : 'Fin de semana'
  };

  const baseCity = cities[0];
  const baseDayKey = getLocalDayKey(activeDate, baseCity.timezone);

  return (
    <section className="tc-container" aria-label={isEn ? 'Time Comparator' : 'Comparador de Horarios'}>
      <div className="tc-header">
        <div>
          <h1 className="tc-title">
            {isEn ? 'Meeting Planner & Time Scrubber' : 'Planificador y Comparador Horario'}
          </h1>
          <p className="tc-subtitle">
            {isEn
              ? 'Drag the timeline, share a live meeting link, or export straight to your calendar.'
              : 'Arrastra la línea de tiempo, comparte el enlace exacto o exporta directo a tu calendario.'}
          </p>
        </div>

        <div className="tc-header-actions">
          {cities.length < 4 && onRequestCityPicker && (
            <button type="button" className="btn-secondary" onClick={handleAddCity}>
              <Plus size={15} aria-hidden="true" />
              <span>{isEn ? 'Add city' : 'Añadir ciudad'}</span>
            </button>
          )}

          <button type="button" className="btn-secondary" onClick={handleCopyShareLink}>
            {copiedMode === 'link' ? <Check size={15} aria-hidden="true" /> : <Link2 size={15} aria-hidden="true" />}
            <span>{copiedMode === 'link' ? (isEn ? 'Link copied' : 'Enlace copiado') : (isEn ? 'Share link' : 'Compartir enlace')}</span>
          </button>

          <div className="header-dropdown-wrap">
            <button
              type="button"
              className="btn-secondary"
              aria-expanded={calendarMenuOpen}
              aria-haspopup="menu"
              onClick={() => setCalendarMenuOpen((prev) => !prev)}
            >
              <CalendarPlus size={15} aria-hidden="true" />
              <span>{isEn ? 'Calendar' : 'Calendario'}</span>
            </button>

            {calendarMenuOpen && (
              <div className="header-popover" role="menu">
                <button type="button" role="menuitem" className="popover-item" onClick={handleDownloadIcs}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CalendarPlus size={14} aria-hidden="true" />
                    {isEn ? 'Download .ics file' : 'Descargar archivo .ics'}
                  </span>
                </button>
                <button type="button" role="menuitem" className="popover-item" onClick={handleOpenGoogleCalendar}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ExternalLink size={14} aria-hidden="true" />
                    Google Calendar
                  </span>
                </button>
              </div>
            )}
          </div>

          <button type="button" className="btn-primary" onClick={handleCopySummary}>
            {copiedMode === 'text' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span>{copiedMode === 'text' ? (isEn ? 'Copied' : 'Copiado') : (isEn ? 'Copy' : 'Copiar')}</span>
          </button>
        </div>
      </div>

      {/* Interactive Time Scrubber Bar */}
      <div className="surface-card tc-scrubber-bar">
        <div className="tc-scrubber-top">
          <span className="tc-scrubber-status">
            <span
              className="live-dot"
              style={{ background: offsetMinutes === 0 ? 'var(--status-open)' : 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <span className="mono">{formatOffsetLabel(offsetMinutes)}</span>
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {bestOverlap.found && (
              <button
                type="button"
                className="btn-secondary"
                style={{ minHeight: 34, padding: '0 0.85rem', fontSize: '0.8rem' }}
                onClick={handleJumpToOptimal}
              >
                <Sparkles size={13} aria-hidden="true" />
                <span>{isEn ? 'Best overlap' : 'Mejor ventana'}</span>
              </button>
            )}
            {offsetMinutes !== 0 && (
              <button
                type="button"
                className="btn-secondary"
                style={{ minHeight: 34, padding: '0 0.85rem', fontSize: '0.8rem' }}
                onClick={() => setOffsetMinutes(0)}
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>{isEn ? 'Return to now' : 'Volver a ahora'}</span>
              </button>
            )}
          </div>
        </div>

        <input
          type="range"
          min={-720}
          max={720}
          step={30}
          value={offsetMinutes}
          onChange={(e) => setOffsetMinutes(Number(e.target.value))}
          className="tc-range"
          aria-label={isEn ? 'Scrub time offset in minutes' : 'Deslizar diferencia horaria en minutos'}
        />

        <div className="tc-scrubber-ticks">
          <span>-12h</span>
          <span>-6h</span>
          <span>{isEn ? 'Now' : 'Ahora'}</span>
          <span>+6h</span>
          <span>+12h</span>
        </div>
      </div>

      {/* City Rows with 24h Interactive Strips */}
      <div className="tc-cities-list">
        {cities.map((city, idx) => {
          const info = getTimeInTimezoneAt(city.timezone, activeDate, is24Hour, offsetMinutes === 0, languageInfo.locale);
          const biz = getBusinessStatus(city.timezone, activeDate);
          const diff = idx === 0 ? null : getTimeDifference(baseCity, city, language);
          const isDay = info.hours >= 6 && info.hours < 19;
          const cityDayKey = getLocalDayKey(activeDate, city.timezone);
          const dayDeltaLabel =
            cityDayKey > baseDayKey ? '+1d' : cityDayKey < baseDayKey ? '-1d' : null;

          return (
            <div key={`${city.id}-${idx}`} className="surface-card tc-city-row">
              <div className="tc-city-row-top">
                <div className="tc-city-identity">
                  <button
                    type="button"
                    className="tc-city-selector-btn"
                    onClick={() => handleReplaceCity(idx)}
                    style={{ cursor: onRequestCityPicker ? 'pointer' : 'default' }}
                  >
                    <span style={{ color: isDay ? 'var(--status-solar)' : 'var(--accent-primary)', display: 'inline-flex' }} aria-hidden="true">
                      {isDay ? <Sun size={16} /> : <Moon size={16} />}
                    </span>
                    <span>{getTranslatedCity(city, language)}</span>
                    {onRequestCityPicker && (
                      <ChevronDown size={14} style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                    )}
                  </button>

                  <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    {getTranslatedCountry(city.countryCode, languageInfo.locale, city.country)}
                  </span>

                  <span className="tc-status-badge" data-status={biz.status}>
                    {statusLabels[biz.status]}
                  </span>

                  {diff && <span className="hero-meta-pill">{diff.formattedDiff}</span>}
                  {dayDeltaLabel && (
                    <span
                      className="hero-meta-pill"
                      style={{ color: 'var(--accent-primary)', borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}
                    >
                      {dayDeltaLabel}
                    </span>
                  )}
                </div>

                <div className="tc-city-time-block">
                  <div style={{ textAlign: 'right' }}>
                    <div className="tc-city-time tabular-nums">
                      {info.timeDigits}
                      {!is24Hour && info.period ? (
                        <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--ink-secondary)', marginLeft: '0.25rem' }}>
                          {info.period}
                        </span>
                      ) : null}
                    </div>
                    <div className="tc-city-meta">
                      {info.utcOffset} · {info.dateString}
                    </div>
                  </div>

                  {cities.length > 2 && (
                    <button
                      type="button"
                      className="btn-icon"
                      onClick={() => handleRemoveCity(idx)}
                      aria-label={`${isEn ? 'Remove' : 'Quitar'} ${getTranslatedCity(city, language)}`}
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* 24-hour clickable bar */}
              <div className="tc-hours-strip" role="group" aria-label={`24h timeline ${city.name}`}>
                {Array.from({ length: 24 }, (_, slotIndex) => {
                  const slotOffset = (slotIndex - 12) * 60;
                  const slotDate = new Date(nowTs + slotOffset * 60000);
                  const slotInfo = getTimeInTimezoneAt(city.timezone, slotDate, true, false, 'en-US');
                  const band = getBand(slotInfo.hours);
                  const isSelected = Math.round(offsetMinutes / 60) * 60 === slotOffset;

                  return (
                    <button
                      key={slotIndex}
                      type="button"
                      className="tc-hour-cell tabular-nums"
                      data-band={band}
                      data-selected={isSelected}
                      onClick={() => setOffsetMinutes(slotOffset)}
                      title={`${getTranslatedCity(city, language)}: ${slotInfo.hours}:00`}
                    >
                      {slotInfo.hours.toString().padStart(2, '0')}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="surface-card tc-bottom-bar">
        <div className="tc-legend">
          <span>
            <span className="tc-legend-dot" style={{ background: 'var(--status-open)' }} />
            {isEn ? 'Work hours (09–18)' : 'Horario laboral (09–18)'}
          </span>
          <span>
            <span className="tc-legend-dot" style={{ background: 'var(--status-solar)' }} />
            {isEn ? 'Extended (07–09, 18–22)' : 'Horario extendido'}
          </span>
          <span>
            <span className="tc-legend-dot" style={{ background: 'var(--border-strong)' }} />
            {isEn ? 'Night (22–07)' : 'Noche (22–07)'}
          </span>
        </div>
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
          {cities.length} / 4 {isEn ? 'cities active' : 'ciudades activas'}
        </span>
      </div>
      <ToolGuide toolId="compare" />
    </section>
  );
};
