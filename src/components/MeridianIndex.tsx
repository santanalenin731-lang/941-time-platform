import React, { useState, useMemo } from 'react';
import { Sun, Moon } from 'lucide-react';
import { CITIES_DATABASE, City } from '../data/cities';
import { getTimeInTimezoneAt } from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { useLanguage, getTranslatedCity, getTranslatedCountry } from '../lib/i18n.tsx';
import { getCityPath, isModifiedClick } from '../lib/routes';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';

interface MeridianIndexProps {
  onSelectCity: (city: City, source?: string) => void;
  is24Hour: boolean;
}

type RegionKey = 'all' | 'americas' | 'europe' | 'asia' | 'mea';

const REGION_CITIES: Record<Exclude<RegionKey, 'all'>, string[]> = {
  americas: [
    'santo-domingo',
    'new-york',
    'los-angeles',
    'mexico-city',
    'bogota',
    'lima',
    'sao-paulo',
    'buenos-aires',
    'toronto',
    'santiago',
    'miami',
    'san-juan'
  ],
  europe: [
    'london',
    'madrid',
    'paris',
    'berlin',
    'rome',
    'amsterdam',
    'zurich',
    'lisbon',
    'barcelona',
    'vienna',
    'athens',
    'brussels'
  ],
  asia: [
    'tokyo',
    'seoul',
    'singapore',
    'hong-kong',
    'shanghai',
    'sydney',
    'bangkok',
    'new-delhi',
    'mumbai',
    'beijing'
  ],
  mea: [
    'dubai',
    'istanbul',
    'cairo',
    'johannesburg',
    'moscow'
  ]
};

export const MeridianIndex: React.FC<MeridianIndexProps> = ({ onSelectCity, is24Hour }) => {
  const { language, languageInfo } = useLanguage();
  const nowTs = useClock();
  const [region, setRegion] = useState<RegionKey>('all');

  const cityMap = useMemo(() => new Map(CITIES_DATABASE.map((c) => [c.id, c])), []);

  const visibleCities = useMemo(() => {
    const ids =
      region === 'all'
        ? [
            'new-york',
            'london',
            'madrid',
            'tokyo',
            'paris',
            'santo-domingo',
            'mexico-city',
            'buenos-aires',
            'dubai',
            'singapore',
            'sydney',
            'los-angeles',
            'berlin',
            'seoul',
            'sao-paulo',
            'zurich'
          ]
        : REGION_CITIES[region];

    return ids.map((id) => cityMap.get(id)).filter((c): c is City => Boolean(c));
  }, [region, cityMap]);

  const nowDate = useMemo(() => new Date(nowTs), [nowTs]);

  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).meridian;
  const regionLabels: { key: RegionKey; label: string }[] = [
    { key: 'all', label: ui.regions.all },
    { key: 'americas', label: ui.regions.americas },
    { key: 'europe', label: ui.regions.europe },
    { key: 'asia', label: ui.regions.asia },
    { key: 'mea', label: ui.regions.mea }
  ];

  return (
    <section className="meridian-section" aria-label={ui.sectionAria}>
      <div className="meridian-header">
        <h2 className="meridian-title">
          {ui.title}
        </h2>

        <div className="segmented-control" role="tablist" aria-label={ui.filterByRegionAria}>
          {regionLabels.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={region === item.key}
              data-active={region === item.key}
              className="segmented-item"
              onClick={() => setRegion(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="meridian-grid">
        {visibleCities.map((city) => {
          const info = getTimeInTimezoneAt(city.timezone, nowDate, is24Hour, false, languageInfo.locale);
          const isDay = info.hours >= 6 && info.hours < 19;

          return (
            <a
              key={city.id}
              href={getCityPath(city.id)}
              className="meridian-item"
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onSelectCity(city, 'meridian_index');
              }}
            >
              <span className="meridian-item-left">
                <span className="meridian-item-city">{getTranslatedCity(city, language)}</span>
                <span className="meridian-item-country">
                  {getTranslatedCountry(city.countryCode, languageInfo.locale, city.country)}
                </span>
              </span>

              <span className="meridian-item-right">
                <span className="meridian-item-time tabular-nums" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span style={{ color: isDay ? 'var(--status-solar)' : 'var(--accent-primary)', display: 'inline-flex' }} aria-hidden="true">
                    {isDay ? <Sun size={12} /> : <Moon size={12} />}
                  </span>
                  {info.timeDigits}
                  {!is24Hour && info.period ? ` ${info.period}` : ''}
                </span>
                <span className="meridian-item-offset">{info.utcOffset}</span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
};
