import React, { useMemo } from 'react';
import { Clock, ArrowLeftRight, ChevronDown, MapPin } from 'lucide-react';
import { CITIES_DATABASE, City, getCityAirport } from '../data/cities';
import {
  calculateSunTimes,
  getCityDstStatus,
  findNextDstTransition,
  getTimeInTimezoneAt,
  getTimeDifference,
  formatCoordinates
} from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import {
  useLanguage,
  getTranslatedCity,
  getTranslatedCountry,
  getTranslatedRegion
} from '../lib/i18n.tsx';
import { getCityPath, isModifiedClick } from '../lib/routes';
import { CITY_SEO_TRANSLATIONS } from '../data/citySeoTranslations';
import '../styles/cityDetail.css';

interface CitySeoSectionProps {
  city: City;
  is24Hour: boolean;
  onSelectCity: (city: City, source?: string) => void;
  onCompareWithCity: (cityA: City, cityB: City) => void;
}

const MAJOR_CAPITAL_IDS = [
  'new-york',
  'london',
  'madrid',
  'paris',
  'tokyo',
  'dubai',
  'sydney',
  'los-angeles'
];

export const CitySeoSection: React.FC<CitySeoSectionProps> = ({
  city,
  is24Hour,
  onSelectCity,
  onCompareWithCity
}) => {
  const { language, languageInfo } = useLanguage();
  const ui = CITY_SEO_TRANSLATIONS[language] ?? CITY_SEO_TRANSLATIONS.en;
  const nowTs = useClock();
  const nowDate = useMemo(() => new Date(nowTs), [nowTs]);

  const cityName = getTranslatedCity(city, language);
  const countryName = getTranslatedCountry(city.countryCode, languageInfo.locale, city.country);
  const regionName = getTranslatedRegion(city.region, language);

  const dstInfo = useMemo(() => getCityDstStatus(city.timezone), [city.timezone]);
  const nextDst = useMemo(() => findNextDstTransition(city.timezone), [city.timezone]);
  const coords = useMemo(() => formatCoordinates(city.lat, city.lng).cardinal, [city.lat, city.lng]);
  const airport = useMemo(() => getCityAirport(city), [city]);
  const validIata = airport.iata && airport.iata !== '—' ? airport.iata : null;

  const dayKey = `${city.id}-${nowDate.getUTCFullYear()}-${nowDate.getUTCMonth()}-${nowDate.getUTCDate()}`;
  const sunTimes = useMemo(
    () => calculateSunTimes(city.lat, city.lng, city.timezone, nowDate),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dayKey]
  );

  const nextDstSentence = useMemo(() => {
    if (!nextDst.hasDst || !nextDst.nextTransition) return '';
    const dateStr = new Intl.DateTimeFormat(languageInfo.locale, {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: city.timezone
    }).format(nextDst.nextTransition);
    const daysLeft = Math.max(
      1,
      Math.ceil((nextDst.nextTransition.getTime() - Date.now()) / 86_400_000)
    );
    return ui.dstNextChange(
      dateStr,
      daysLeft,
      nextDst.direction === 'forward',
      Math.abs(nextDst.deltaMinutes)
    );
  }, [nextDst, languageInfo.locale, city.timezone, ui]);

  const capitalRows = useMemo(() => {
    const map = new Map(CITIES_DATABASE.map((c) => [c.id, c]));
    return MAJOR_CAPITAL_IDS.filter((id) => id !== city.id)
      .map((id) => map.get(id))
      .filter((c): c is City => Boolean(c));
  }, [city.id]);

  const sameRegionCities = useMemo(
    () => CITIES_DATABASE.filter((c) => c.id !== city.id && c.region === city.region).slice(0, 8),
    [city.id, city.region]
  );

  const formatDiffShort = (diffHours: number) => {
    const totalMins = Math.round(diffHours * 60);
    if (totalMins === 0) return `0${ui.unitH}`;
    const sign = totalMins > 0 ? '+' : '-';
    const abs = Math.abs(totalMins);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return m > 0 ? `${sign}${h}${ui.unitH} ${m}${ui.unitM}` : `${sign}${h}${ui.unitH}`;
  };

  const refCity1 = useMemo(
    () =>
      CITIES_DATABASE.find((c) => c.id === (city.id === 'new-york' ? 'tokyo' : 'new-york')) ||
      city,
    [city]
  );
  const refCity2 = useMemo(
    () =>
      CITIES_DATABASE.find((c) => c.id === (city.id === 'london' ? 'tokyo' : 'london')) ||
      city,
    [city]
  );

  const ref1Name = getTranslatedCity(refCity1, language);
  const ref2Name = getTranslatedCity(refCity2, language);
  const ref1Diff = useMemo(
    () => formatDiffShort(getTimeDifference(refCity1, city).diffHours),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [refCity1, city, ui.unitH, ui.unitM]
  );
  const ref2Diff = useMemo(
    () => formatDiffShort(getTimeDifference(refCity2, city).diffHours),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [refCity2, city, ui.unitH, ui.unitM]
  );

  const dstBadgeText = dstInfo.hasDst
    ? dstInfo.isDstActive
      ? ui.dstActiveBadge
      : ui.dstStandardBadge
    : ui.dstNoneBadge;

  return (
    <section className="city-seo-section" aria-label={ui.sectionAria(cityName)}>
      {/* 1. Editorial Summary + DST Card */}
      <div className="city-seo-top-grid">
        <article className="surface-card city-seo-card">
          <h2 className="city-seo-heading">{ui.overviewHeading(cityName, countryName)}</h2>
          <p className="city-seo-text">
            {ui.overviewBody({
              city: cityName,
              country: countryName,
              timezone: city.timezone,
              offset: dstInfo.utcOffsetString,
              sunrise: sunTimes.sunrise,
              sunset: sunTimes.sunset,
              dayLength: sunTimes.dayLength
            })}
          </p>
        </article>

        <article className="surface-card city-seo-card">
          <div className="city-seo-dst-head">
            <span className="city-seo-dst-title">
              <Clock size={15} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              {ui.dstCardTitle}
            </span>
            <span className="hero-meta-pill" style={{ fontSize: '0.75rem' }}>
              {dstBadgeText}
            </span>
          </div>
          <p className="city-seo-text">
            {dstInfo.hasDst
              ? nextDstSentence || ui.faq2AWithDst(cityName, dstInfo.isDstActive, dstInfo.utcOffsetString, '')
              : ui.dstNoChangeDesc(cityName, dstInfo.utcOffsetString)}
          </p>
        </article>
      </div>

      {/* 2. Time Difference Table with Major Capitals */}
      <div className="surface-card city-seo-card">
        <h2 className="city-seo-heading">{ui.capitalsHeading(cityName)}</h2>
        <div className="city-seo-table-wrap">
          <table className="city-seo-table">
            <thead>
              <tr>
                <th>{ui.colCity}</th>
                <th>{ui.colLocalTime}</th>
                <th>{ui.colDifference}</th>
                <th style={{ textAlign: 'end' }}>{ui.colAction}</th>
              </tr>
            </thead>
            <tbody>
              {capitalRows.map((cap) => {
                const capName = getTranslatedCity(cap, language);
                const capCountry = getTranslatedCountry(
                  cap.countryCode,
                  languageInfo.locale,
                  cap.country
                );
                const capTime = getTimeInTimezoneAt(
                  cap.timezone,
                  nowDate,
                  is24Hour,
                  false,
                  languageInfo.locale
                );
                const diff = getTimeDifference(city, cap);
                return (
                  <tr key={cap.id}>
                    <td>
                      <a
                        href={getCityPath(cap.id)}
                        className="city-seo-link"
                        onClick={(e) => {
                          if (isModifiedClick(e)) return;
                          e.preventDefault();
                          onSelectCity(cap, 'city_seo_table');
                        }}
                      >
                        <strong>{capName}</strong>
                        <span className="city-seo-sub"> · {capCountry}</span>
                      </a>
                    </td>
                    <td className="mono tabular-nums">
                      {capTime.timeDigits}
                      {!is24Hour && capTime.period ? ` ${capTime.period}` : ''}
                    </td>
                    <td className="mono tabular-nums">{formatDiffShort(diff.diffHours)}</td>
                    <td style={{ textAlign: 'end' }}>
                      <a
                        href={`/meeting-planner/?c=${city.id},${cap.id}`}
                        className="city-seo-compare-link"
                        onClick={(e) => {
                          if (isModifiedClick(e)) return;
                          e.preventDefault();
                          onCompareWithCity(city, cap);
                        }}
                      >
                        <ArrowLeftRight size={12} aria-hidden="true" />
                        <span>{ui.compareAction}</span>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Visible FAQ Accordion (aligned with FAQPage JSON-LD) */}
      <div className="surface-card city-seo-card">
        <h2 className="city-seo-heading">{ui.faqHeading(cityName)}</h2>
        <div className="tool-guide-faqs">
          <details className="tool-guide-faq" open>
            <summary className="tool-guide-faq-q">
              <span>{ui.faq1Q(cityName)}</span>
              <ChevronDown size={15} className="tool-guide-chevron" aria-hidden="true" />
            </summary>
            <p className="tool-guide-faq-a">
              {ui.faq1A(cityName, countryName, city.timezone, dstInfo.utcOffsetString)}
            </p>
          </details>

          <details className="tool-guide-faq">
            <summary className="tool-guide-faq-q">
              <span>{ui.faq2Q(cityName)}</span>
              <ChevronDown size={15} className="tool-guide-chevron" aria-hidden="true" />
            </summary>
            <p className="tool-guide-faq-a">
              {dstInfo.hasDst
                ? ui.faq2AWithDst(cityName, dstInfo.isDstActive, dstInfo.utcOffsetString, nextDstSentence)
                : ui.faq2ANoDst(cityName, dstInfo.utcOffsetString)}
            </p>
          </details>

          <details className="tool-guide-faq">
            <summary className="tool-guide-faq-q">
              <span>{ui.faq3Q(cityName, ref1Name, ref2Name)}</span>
              <ChevronDown size={15} className="tool-guide-chevron" aria-hidden="true" />
            </summary>
            <p className="tool-guide-faq-a">
              {ui.faq3A(cityName, dstInfo.utcOffsetString, ref1Name, ref1Diff, ref2Name, ref2Diff)}
            </p>
          </details>

          <details className="tool-guide-faq">
            <summary className="tool-guide-faq-q">
              <span>{ui.faq4Q(cityName)}</span>
              <ChevronDown size={15} className="tool-guide-chevron" aria-hidden="true" />
            </summary>
            <p className="tool-guide-faq-a">
              {ui.faq4A({
                city: cityName,
                sunrise: sunTimes.sunrise,
                sunset: sunTimes.sunset,
                coords,
                iata: validIata
              })}
            </p>
          </details>
        </div>
      </div>

      {/* 4. Same-region Cities Strip */}
      {sameRegionCities.length > 0 && (
        <div className="surface-card city-seo-card">
          <h2 className="city-seo-heading">{ui.sameRegionHeading(regionName)}</h2>
          <div className="city-seo-region-chips">
            {sameRegionCities.map((rel) => (
              <a
                key={rel.id}
                href={getCityPath(rel.id)}
                className="city-seo-region-chip"
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  onSelectCity(rel, 'city_seo_region');
                }}
              >
                <MapPin size={12} aria-hidden="true" />
                <span>{getTranslatedCity(rel, language)}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
