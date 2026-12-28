import React from 'react';
import { TabType, TAB_TO_PATH, isModifiedClick } from '../lib/routes';
import { useLanguage } from '../lib/i18n.tsx';
import { SITE_LEGAL_CONFIG } from '../config/siteLegal';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';

interface FooterProps {
  onNavigate: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).footer;

  const renderFooterLink = (tab: TabType, label: string) => (
    <a
      href={TAB_TO_PATH[tab]}
      className="footer-link-btn"
      onClick={(e) => {
        if (isModifiedClick(e)) return;
        e.preventDefault();
        onNavigate(tab);
      }}
    >
      {label}
    </a>
  );

  return (
    <footer className="app-footer">
      <div className="app-footer-inner">
        <div>
          <a
            href="/"
            className="brand-btn"
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('home');
            }}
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
          </a>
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
            <li>{renderFooterLink('home', t.nav.home)}</li>
            <li>{renderFooterLink('world-clock', t.nav.worldClock)}</li>
            <li>{renderFooterLink('compare', t.nav.compare)}</li>
            <li>{renderFooterLink('tz-map', ui.tzMap)}</li>
            <li>{renderFooterLink('tz-converter', ui.tzConverter)}</li>
            <li>{renderFooterLink('city-diff', ui.cityDiff)}</li>
            <li>{renderFooterLink('dst', ui.dstChange)}</li>
            <li>{renderFooterLink('unix', ui.unixConverter)}</li>
            <li>{renderFooterLink('date-calc', ui.dateCalc)}</li>
            <li>{renderFooterLink('calendar', ui.calendarHolidays)}</li>
            <li>{renderFooterLink('age', ui.ageCalc)}</li>
            <li>{renderFooterLink('sun-moon', ui.sunMoon)}</li>
            <li>{renderFooterLink('alarm', t.tools.alarm)}</li>
            <li>{renderFooterLink('timer', t.tools.timer)}</li>
            <li>{renderFooterLink('stopwatch', t.tools.stopwatch)}</li>
          </ul>
        </div>

        <div data-nosnippet="">
          <h3 className="footer-heading">{t.footer.legalTitle}</h3>
          <ul className="footer-link-list">
            <li>{renderFooterLink('blog', t.nav.blog)}</li>
            <li>{renderFooterLink('about', t.about.title)}</li>
            <li>{renderFooterLink('privacy', t.privacy.title)}</li>
            <li>{renderFooterLink('terms', ui.termsConditions)}</li>
            <li>{renderFooterLink('contact', ui.directContact)}</li>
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
