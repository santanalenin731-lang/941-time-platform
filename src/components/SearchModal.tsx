import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, Sun, Moon, CornerDownLeft } from 'lucide-react';
import { CITIES_DATABASE, City } from '../data/cities';
import { getTimeInTimezoneAt } from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { useLanguage, getTranslatedCity, getTranslatedCountry } from '../lib/i18n.tsx';
import { trackCitySearch } from '../lib/firebase';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCity: (city: City) => void;
  is24Hour: boolean;
  title?: string;
}

const normalizeText = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectCity,
  is24Hour,
  title
}) => {
  const { t, language, languageInfo } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).searchModal;
  const nowTs = useClock();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (isOpen && itemRefs.current[selectedIndex]) {
      itemRefs.current[selectedIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [isOpen, selectedIndex]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [isOpen]);

  const filteredCities = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return CITIES_DATABASE.slice(0, 16);
    }
    const cleanQ = normalizeText(trimmed);
    return CITIES_DATABASE.filter((city) => {
      const tCity = normalizeText(getTranslatedCity(city, language));
      const tCountry = normalizeText(getTranslatedCountry(city.countryCode, languageInfo.locale, city.country));
      return (
        normalizeText(city.name).includes(cleanQ) ||
        tCity.includes(cleanQ) ||
        normalizeText(city.country).includes(cleanQ) ||
        tCountry.includes(cleanQ) ||
        city.countryCode.toLowerCase() === cleanQ ||
        normalizeText(city.timezone).includes(cleanQ)
      );
    }).slice(0, 36);
  }, [query, language, languageInfo.locale]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredCities.length, query]);

  useEffect(() => {
    if (!isOpen) return;
    const trimmed = query.trim();
    if (trimmed.length < 2) return;
    const timerId = window.setTimeout(() => {
      trackCitySearch(trimmed, filteredCities.length);
    }, 650);
    return () => window.clearTimeout(timerId);
  }, [isOpen, query, filteredCities.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filteredCities.length > 0 ? (prev + 1) % filteredCities.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredCities.length > 0 ? (prev - 1 + filteredCities.length) % filteredCities.length : 0
        );
      } else if (e.key === 'Enter' && filteredCities[selectedIndex]) {
        e.preventDefault();
        onSelectCity(filteredCities[selectedIndex]);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCities, selectedIndex, onSelectCity, onClose]);

  if (!isOpen) return null;

  const nowDate = new Date(nowTs);

  return (
    <div
      className="search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title || t.search.placeholder}
      onClick={onClose}
    >
      <div
        className="search-dialog animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="search-input-bar">
          <Search size={18} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={title || t.search.placeholder}
            aria-label={title || t.search.placeholder}
          />
          {query && (
            <button
              type="button"
              className="btn-icon"
              style={{ width: 28, height: 28 }}
              onClick={() => setQuery('')}
              aria-label={ui.clearSearchAria}
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="kbd-badge"
            onClick={onClose}
            aria-label={ui.closeSearchAria}
            style={{ cursor: 'pointer' }}
          >
            ESC
          </button>
        </div>

        <div className="search-results" role="listbox">
          {filteredCities.length === 0 ? (
            <div style={{ padding: '2.5rem 1rem', textAlign: 'center', color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
              {t.search.noResults}
            </div>
          ) : (
            filteredCities.map((city, idx) => {
              const info = getTimeInTimezoneAt(city.timezone, nowDate, is24Hour, false, languageInfo.locale);
              const isDay = info.hours >= 6 && info.hours < 19;
              const translatedCity = getTranslatedCity(city, language);
              const translatedCountry = getTranslatedCountry(city.countryCode, languageInfo.locale, city.country);

              return (
                <button
                  key={city.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={idx === selectedIndex}
                  data-selected={idx === selectedIndex}
                  className="search-result-item"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    onSelectCity(city);
                    onClose();
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0 }}>
                    <span
                      style={{
                        color: isDay ? 'var(--status-solar)' : 'var(--accent-primary)',
                        display: 'inline-flex',
                        flexShrink: 0
                      }}
                      aria-hidden="true"
                    >
                      {isDay ? <Sun size={15} /> : <Moon size={15} />}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '-0.015em', color: 'var(--ink-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {translatedCity}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {translatedCountry} · <span className="mono">{info.utcOffset}</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                    <span className="mono tabular-nums" style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                      {info.timeDigits}
                      {!is24Hour && info.period ? ` ${info.period}` : ''}
                    </span>
                    {idx === selectedIndex && (
                      <CornerDownLeft size={13} style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="search-footer">
          <span>↑↓ {ui.navigate} · ↵ {ui.select}</span>
          <span className="mono">{ui.citiesCount(filteredCities.length)}</span>
        </div>
      </div>
    </div>
  );
};
