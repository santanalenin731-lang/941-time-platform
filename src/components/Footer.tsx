import React from 'react';
import { TabType } from '../App';
import { useLanguage } from '../lib/i18n.tsx';
import { SITE_LEGAL_CONFIG } from '../config/siteLegal';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';

interface FooterProps {
  onNavigate: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).footer;

  return (
    <footer className="app-footer">
      <div className="app-footer-inner">
        <div>
          <button
            type="button"
            className="brand-btn"
            onClick={() => onNavigate('home')}
            style={{ marginBottom: '0.6rem' }}
            aria-label={ui.homeAria}
          >
            <span className="brand-time-prefix">Time</span>
            <img
              src={`${import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`}941am.PNG`}
              alt="Time 941"
              className="brand-logo-img"
              width={40}
              height={40}
            />
            <span className="brand-tagline">Time, beautifully simple</span>
          </button>
          <p style={{ fontSize: '0.875rem', color: 'var(--ink-secondary)', maxWidth: '300px', lineHeight: 1.6 }}>
            {t.footer.tagline}
          </p>
          <p data-nosnippet="" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginTop: '0.55rem' }}>
            {ui.contactPrefix}
            <a
              href={`mailto:${SITE_LEGAL_CONFIG.contactEmail}`}
              style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}
            >
              {SITE_LEGAL_CONFIG.contactEmail}
            </a>
          </p>
        </div>

        <div data-nosnippet="">
          <h3 className="footer-heading">{t.nav.tools}</h3>
          <ul className="footer-link-list">
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('home')}>
                {t.nav.home}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('world-clock')}>
                {t.nav.worldClock}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('compare')}>
                {t.nav.compare}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('tz-map')}>
                {ui.tzMap}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('tz-converter')}>
                {ui.tzConverter}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('city-diff')}>
                {ui.cityDiff}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('dst')}>
                {ui.dstChange}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('unix')}>
                {ui.unixConverter}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('date-calc')}>
                {ui.dateCalc}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('calendar')}>
                {ui.calendarHolidays}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('age')}>
                {ui.ageCalc}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('sun-moon')}>
                {ui.sunMoon}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('alarm')}>
                {t.tools.alarm}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('timer')}>
                {t.tools.timer}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('stopwatch')}>
                {t.tools.stopwatch}
              </button>
            </li>
          </ul>
        </div>

        <div data-nosnippet="">
          <h3 className="footer-heading">{t.footer.legalTitle}</h3>
          <ul className="footer-link-list">
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('blog')}>
                {t.nav.blog}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('about')}>
                {t.about.title}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('privacy')}>
                {t.privacy.title}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('terms')}>
                {ui.termsConditions}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('contact')}>
                {ui.directContact}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div data-nosnippet="" className="app-footer-bottom" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.45rem' }}>
        <p style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', lineHeight: 1.5, margin: 0 }}>
          {ui.disclaimer}
        </p>
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span>© {new Date().getFullYear()} Time 941 · {ui.allRightsReserved}</span>
          <span className="mono" style={{ fontSize: '0.75rem' }}>
            {ui.precisionWorldTime}
          </span>
        </div>
      </div>
    </footer>
  );
};
