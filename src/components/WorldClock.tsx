import React, { useMemo } from 'react';
import { Plus, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { City, CITIES_DATABASE } from '../data/cities';
import { getTimeInTimezoneAt, getTimeDifference, getBusinessStatus } from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { useLanguage, getTranslatedCity, getTranslatedCountry } from '../lib/i18n.tsx';
import { getCityPath, isModifiedClick } from '../lib/routes';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';
import { ToolGuide } from './ToolGuide';

interface WorldClockProps {
  primaryCity: City;
  worldClockCities: City[];
  onRemoveCity: (cityId: string) => void;
  onAddCity: (city: City) => void;
  onSelectCity: (city: City, source?: string) => void;
  onRequestAddCity: () => void;
  is24Hour: boolean;
  showSeconds: boolean;
}

const SUGGESTED_IDS = ['new-york', 'london', 'tokyo', 'madrid', 'paris', 'dubai', 'sydney', 'singapore'];

export const WorldClock: React.FC<WorldClockProps> = ({
  primaryCity,
  worldClockCities,
  onRemoveCity,
  onAddCity,
  onSelectCity,
  onRequestAddCity,
  is24Hour,
  showSeconds
}) => {
  const { t, language, languageInfo } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).worldClock;
  const nowTs = useClock();
  const nowDate = useMemo(() => new Date(nowTs), [nowTs]);

  const suggestions = useMemo(() => {
    const existingIds = new Set([primaryCity.id, ...worldClockCities.map((c) => c.id)]);
    return SUGGESTED_IDS.map((id) => CITIES_DATABASE.find((c) => c.id === id))
      .filter((c): c is City => c !== undefined && !existingIds.has(c.id))
      .slice(0, 5);
  }, [primaryCity.id, worldClockCities]);

  return (
    <section
      style={{
        maxWidth: 'var(--max-width)',
        margin: '0 auto',
        padding: '2.25rem 1.25rem 4rem'
      }}
      aria-label={t.worldClock.title}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.75rem'
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 3vw, 2.1rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--ink-primary)',
              marginBottom: '0.25rem'
            }}
          >
            {t.worldClock.title}
          </h1>
          <p style={{ fontSize: '0.925rem', color: 'var(--ink-secondary)' }}>
            {ui.comparingAgainst(getTranslatedCity(primaryCity, language))}
          </p>
        </div>

        {worldClockCities.length < 10 && (
          <button type="button" className="btn-primary" onClick={onRequestAddCity}>
            <Plus size={15} aria-hidden="true" />
            <span>{ui.addCity}</span>
          </button>
        )}
      </div>

      {/* World Clocks Grid — Clean hairline cards, zero sky stock photos */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(270px, 100%), 1fr))',
          gap: '0.85rem',
          marginBottom: '2rem'
        }}
      >
        {worldClockCities.map((city) => {
          const info = getTimeInTimezoneAt(city.timezone, nowDate, is24Hour, showSeconds, languageInfo.locale);
          const diff = getTimeDifference(primaryCity, city, language);
          const biz = getBusinessStatus(city.timezone, nowDate);
          const isDay = info.hours >= 6 && info.hours < 19;

          return (
            <article
              key={city.id}
              className="surface-card"
              style={{
                padding: '1.15rem 1.2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <span style={{ color: isDay ? 'var(--status-solar)' : 'var(--accent-primary)', display: 'inline-flex' }} aria-hidden="true">
                      {isDay ? <Sun size={14} /> : <Moon size={14} />}
                    </span>
                    <h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.05rem',
                        fontWeight: 600,
                        color: 'var(--ink-primary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {getTranslatedCity(city, language)}
                    </h2>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.15rem' }}>
                    {getTranslatedCountry(city.countryCode, languageInfo.locale, city.country)}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }}>
                  <a
                    href={getCityPath(city.id)}
                    className="btn-icon"
                    style={{ width: 32, height: 32 }}
                    onClick={(e) => {
                      if (isModifiedClick(e)) return;
                      e.preventDefault();
                      onSelectCity(city, 'world_clock_focus');
                    }}
                    aria-label={ui.focusCityAria(getTranslatedCity(city, language))}
                    title={ui.setPrimaryClockTitle}
                  >
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="btn-icon"
                    style={{ width: 32, height: 32 }}
                    onClick={() => onRemoveCity(city.id)}
                    aria-label={ui.removeCityAria(getTranslatedCity(city, language))}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div>
                <div
                  className="tabular-nums"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                    color: 'var(--ink-primary)',
                    lineHeight: 1.05
                  }}
                >
                  {info.hoursStr}:{info.minutesStr}
                  {showSeconds && (
                    <span className="mono" style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--accent-primary)' }}>
                      :{info.secondsStr}
                    </span>
                  )}
                  {!is24Hour && info.period && (
                    <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--ink-secondary)', marginLeft: '0.3rem' }}>
                      {info.period}
                    </span>
                  )}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-subtle)',
                  fontSize: '0.75rem',
                  color: 'var(--ink-secondary)'
                }}
              >
                <span className="mono">{diff.formattedDiff}</span>
                <span className="mono" style={{ color: biz.status === 'business' ? 'var(--status-open)' : 'var(--ink-muted)' }}>
                  {info.utcOffset}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quick Add Suggestions */}
      {suggestions.length > 0 && worldClockCities.length < 10 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginRight: '0.25rem' }}>
            {t.worldClock.quickSuggestions}
          </span>
          {suggestions.map((c) => (
            <button
              key={c.id}
              type="button"
              className="btn-secondary"
              style={{ minHeight: 34, padding: '0 0.8rem', fontSize: '0.8rem' }}
              onClick={() => onAddCity(c)}
            >
              <Plus size={13} aria-hidden="true" />
              <span>{getTranslatedCity(c, language)}</span>
            </button>
          ))}
        </div>
      )}
      <ToolGuide toolId="world-clock" />
    </section>
  );
};
