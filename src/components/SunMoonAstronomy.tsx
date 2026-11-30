import React, { useMemo, useState } from 'react';
import { Sunrise, Sunset, Sun, Moon, Camera, Sparkles } from 'lucide-react';
import { CITIES_DATABASE, City } from '../data/cities';
import { calculateSunTimes, getOffsetMinutesForTimezone } from '../lib/timeEngine';
import { getLunarPhase, calculatePhotographyWindows } from '../lib/dateAstronomy';
import { useLanguage, getTranslatedCity } from '../lib/i18n.tsx';
import '../styles/tools.css';

interface SunMoonAstronomyProps {
  initialCity?: City;
}

const MoonPhaseSvg: React.FC<{ phaseFraction: number }> = ({ phaseFraction }) => {
  // Draw an accurate geometric lunar phase SVG (lit portion in soft silver-gold, dark side in midnight navy)
  const r = 42;
  const cx = 50;
  const cy = 50;
  const isWaxing = phaseFraction <= 0.5;
  const cosAngle = Math.cos(phaseFraction * 2 * Math.PI);
  const rx = Math.abs(cosAngle) * r;
  const sweepOuter = isWaxing ? 1 : 0;
  const sweepInner = (isWaxing ? cosAngle < 0 : cosAngle > 0) ? 1 : 0;

  const litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${sweepOuter} ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepInner} ${cx} ${cy - r} Z`;

  return (
    <svg width="96" height="96" viewBox="0 0 100 100" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <radialGradient id="moonLit" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="70%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill="#0F223D" stroke="rgba(88, 188, 255, 0.3)" strokeWidth="1.5" />
      <path d={litPath} fill="url(#moonLit)" />
    </svg>
  );
};

export const SunMoonAstronomy: React.FC<SunMoonAstronomyProps> = ({ initialCity }) => {
  const { language, languageInfo } = useLanguage();
  const isEn = language === 'en';
  const now = useMemo(() => new Date(), []);

  const sortedCities = useMemo(
    () =>
      [...CITIES_DATABASE].sort((a, b) =>
        getTranslatedCity(a, language).localeCompare(getTranslatedCity(b, language))
      ),
    [language]
  );

  const [selectedCityId, setSelectedCityId] = useState<string>(initialCity?.id || 'santo-domingo');
  const city = useMemo(
    () => CITIES_DATABASE.find((c) => c.id === selectedCityId) || CITIES_DATABASE[0],
    [selectedCityId]
  );

  const sunTimes = useMemo(
    () => calculateSunTimes(city.lat, city.lng, city.timezone, now),
    [city.lat, city.lng, city.timezone, now]
  );
  const offsetMins = useMemo(
    () => getOffsetMinutesForTimezone(city.timezone, now),
    [city.timezone, now]
  );
  const photoWindows = useMemo(
    () => calculatePhotographyWindows(city.lat, city.lng, offsetMins, now),
    [city.lat, city.lng, offsetMins, now]
  );
  const lunar = useMemo(() => getLunarPhase(now), [now]);

  const formatShortDate = (d: Date) =>
    new Intl.DateTimeFormat(languageInfo.locale, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(d);

  const cityName = getTranslatedCity(city, language);

  return (
    <section className="tool-page" aria-label={isEn ? 'Sun, Golden Hour & Moon Phases' : 'Sol, Hora Dorada y Fases Lunares'}>
      <header className="tool-header">
        <span className="tool-eyebrow">
          <Sun size={13} aria-hidden="true" />
          <span>{isEn ? 'Solar & Lunar Astronomy' : 'Astronomía Solar y Lunar'}</span>
        </span>
        <h1 className="tool-title">
          {isEn
            ? `Sunrise, Golden Hour & Moon Phase in ${cityName}`
            : `Amanecer, Hora Dorada y Fase Lunar en ${cityName}`}
        </h1>
        <p className="tool-subtitle">
          {isEn
            ? 'Client-side NOAA solar ephemeris and synodic lunar phase calculator: sunrise, sunset, solar noon, photography Golden/Blue Hours, and next Full & New Moon.'
            : 'Cálculo astronómico instantáneo en tu navegador: amanecer, atardecer, mediodía solar, Hora Dorada y Hora Azul para fotografía, iluminación lunar y próximas Luna Llena y Luna Nueva.'}
        </p>
      </header>

      {/* City Selector */}
      <div className="surface-card tool-stage-card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div style={{ minWidth: '240px', flex: '1 1 280px' }}>
          <label htmlFor="astro-city" className="tool-pane-label" style={{ display: 'block', marginBottom: '0.4rem' }}>
            {isEn ? 'Select Location' : 'Seleccionar ubicación'}
          </label>
          <select
            id="astro-city"
            className="tool-select"
            value={selectedCityId}
            onChange={(e) => setSelectedCityId(e.target.value)}
          >
            {sortedCities.map((c) => (
              <option key={c.id} value={c.id}>
                {getTranslatedCity(c, language)} — {c.country} ({c.lat.toFixed(1)}°, {c.lng.toFixed(1)}°)
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="tool-badge tool-badge--muted">
            {city.lat.toFixed(2)}°, {city.lng.toFixed(2)}°
          </span>
          <span className={`tool-badge ${sunTimes.isDaylight ? 'tool-badge--solar' : 'tool-badge--accent'}`}>
            {sunTimes.isDaylight
              ? isEn
                ? 'Daylight Now'
                : 'De día ahora'
              : isEn
                ? 'Nighttime Now'
                : 'De noche ahora'}
          </span>
        </div>
      </div>

      {/* Solar Telemetry Cards */}
      <div className="tool-metrics-grid">
        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Sunrise size={14} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
            {isEn ? 'Sunrise' : 'Amanecer'}
          </span>
          <span className="tool-metric-value">{sunTimes.sunrise}</span>
        </div>
        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Sun size={14} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
            {isEn ? 'Solar Noon' : 'Mediodía Solar'}
          </span>
          <span className="tool-metric-value">{sunTimes.solarNoon}</span>
        </div>
        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Sunset size={14} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            {isEn ? 'Sunset' : 'Atardecer'}
          </span>
          <span className="tool-metric-value">{sunTimes.sunset}</span>
        </div>
        <div className="tool-metric-card">
          <span className="tool-metric-label">
            <Sparkles size={14} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            {isEn ? 'Day Length' : 'Duración del día'}
          </span>
          <span className="tool-metric-value">{sunTimes.dayLength}</span>
        </div>
      </div>

      {/* Photography Golden & Blue Hours */}
      <div className="surface-card tool-stage-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
          <Camera size={16} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
            {isEn ? 'Golden Hour & Blue Hour (Photography)' : 'Hora Dorada y Hora Azul (Fotografía)'}
          </h2>
        </div>

        <div className="tool-metrics-grid" style={{ marginBottom: 0 }}>
          <div className="tool-metric-card" style={{ background: 'var(--surface-subtle)' }}>
            <span className="tool-metric-label">{isEn ? 'Morning Blue Hour' : 'Hora Azul (Mañana)'}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem' }}>{photoWindows.blueHourMorning}</span>
          </div>
          <div className="tool-metric-card" style={{ background: 'var(--status-solar-soft)' }}>
            <span className="tool-metric-label">{isEn ? 'Morning Golden Hour' : 'Hora Dorada (Mañana)'}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem' }}>{photoWindows.goldenHourMorning}</span>
          </div>
          <div className="tool-metric-card" style={{ background: 'var(--status-solar-soft)' }}>
            <span className="tool-metric-label">{isEn ? 'Evening Golden Hour' : 'Hora Dorada (Tarde)'}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem' }}>{photoWindows.goldenHourEvening}</span>
          </div>
          <div className="tool-metric-card" style={{ background: 'var(--surface-subtle)' }}>
            <span className="tool-metric-label">{isEn ? 'Evening Blue Hour' : 'Hora Azul (Tarde)'}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem' }}>{photoWindows.blueHourEvening}</span>
          </div>
        </div>
      </div>

      {/* Lunar Phase Card */}
      <div className="surface-card tool-stage-card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <MoonPhaseSvg phaseFraction={lunar.phaseFraction} />
          <div>
            <span className="tool-pane-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Moon size={13} aria-hidden="true" />
              {isEn ? 'Current Lunar Phase' : 'Fase Lunar Actual'}
            </span>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--ink-primary)', marginTop: '0.15rem' }}>
              {isEn ? lunar.nameEn : lunar.nameEs}
            </h2>
            <div className="mono" style={{ fontSize: '0.88rem', color: 'var(--accent-primary)', marginTop: '0.2rem' }}>
              {lunar.illuminationPercent}% {isEn ? 'illuminated' : 'iluminada'} · {isEn ? 'Age' : 'Edad'}: {lunar.ageDays} {isEn ? 'days' : 'días'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div className="tool-metric-card" style={{ minWidth: '155px' }}>
            <span className="tool-metric-label">{isEn ? 'Next Full Moon' : 'Próxima Luna Llena'}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem', textTransform: 'capitalize' }}>
              {formatShortDate(lunar.nextFullMoon)}
            </span>
          </div>
          <div className="tool-metric-card" style={{ minWidth: '155px' }}>
            <span className="tool-metric-label">{isEn ? 'Next New Moon' : 'Próxima Luna Nueva'}</span>
            <span className="tool-metric-value" style={{ fontSize: '1rem', textTransform: 'capitalize' }}>
              {formatShortDate(lunar.nextNewMoon)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
