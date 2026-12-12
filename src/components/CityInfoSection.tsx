import React, { useMemo } from 'react';
import { ArrowLeftRight, Plane, Compass, Sun } from 'lucide-react';
import { City, getCityAirport } from '../data/cities';
import {
  calculateSunTimes,
  getCityDstStatus,
  formatCoordinates
} from '../lib/timeEngine';
import { useLanguage, getTranslatedCity } from '../lib/i18n.tsx';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';
import '../styles/cityDetail.css';

interface CityInfoSectionProps {
  city: City;
  is24Hour: boolean;
  onSelectCity: (city: City) => void;
  onOpenMeetingPlanner: (city: City) => void;
}

/**
 * Slim single-row Technical Telemetry Bar (no duplicated sunrise/sunset from HeroClock).
 */
export const CityInfoSection: React.FC<CityInfoSectionProps> = ({
  city,
  onOpenMeetingPlanner
}) => {
  const { t, language } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).cityInfo;

  const sunTimes = useMemo(
    () => calculateSunTimes(city.lat, city.lng, city.timezone, new Date()),
    [city.lat, city.lng, city.timezone]
  );
  const dstInfo = useMemo(() => getCityDstStatus(city.timezone), [city.timezone]);
  const coords = useMemo(() => formatCoordinates(city.lat, city.lng), [city.lat, city.lng]);
  const airport = useMemo(() => getCityAirport(city), [city]);

  const dstLabel = dstInfo.hasDst
    ? dstInfo.isDstActive
      ? ui.dstActive
      : ui.dstStandard
    : ui.noDst;

  return (
    <section
      className="city-info-section"
      aria-label={ui.telemetryForAria(getTranslatedCity(city, language))}
    >
      <div
        className="surface-card"
        style={{
          padding: '1.15rem 1.4rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem 2.25rem',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div className="city-metric-label">IANA</div>
          <div className="city-metric-value" style={{ wordBreak: 'break-word' }}>{city.timezone}</div>
        </div>

        <div style={{ minWidth: 0 }}>
          <div className="city-metric-label">{ui.offsetDst}</div>
          <div className="city-metric-value" style={{ whiteSpace: 'nowrap' }}>
            {dstInfo.utcOffsetString}{' '}
            <span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--ink-muted)' }}>
              ({dstLabel})
            </span>
          </div>
        </div>

        <div style={{ minWidth: 0 }}>
          <div className="city-metric-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Sun size={12} aria-hidden="true" />
            {t.cityDetail.solarNoon}
          </div>
          <div className="city-metric-value tabular-nums" style={{ whiteSpace: 'nowrap' }}>{sunTimes.solarNoon}</div>
        </div>

        <div style={{ minWidth: 0 }}>
          <div className="city-metric-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Compass size={12} aria-hidden="true" />
            {t.cityDetail.coordinates}
          </div>
          <div className="city-metric-value tabular-nums" style={{ fontSize: '0.84rem', whiteSpace: 'nowrap' }}>
            {coords.decimal}
          </div>
        </div>

        {airport.iata !== '—' && (
          <div style={{ minWidth: 0 }}>
            <div className="city-metric-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Plane size={12} aria-hidden="true" />
              IATA
            </div>
            <div className="city-metric-value" title={airport.name}>{airport.iata}</div>
          </div>
        )}

        <div style={{ marginLeft: 'auto' }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: 36, padding: '0 0.9rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
            onClick={() => onOpenMeetingPlanner(city)}
          >
            <ArrowLeftRight size={13} aria-hidden="true" />
            <span>{ui.planMeeting}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
