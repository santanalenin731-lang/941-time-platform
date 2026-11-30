import React from 'react';
import { TabType } from '../App';
import { useLanguage } from '../lib/i18n.tsx';

interface FooterProps {
  onNavigate: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  const isEn = language === 'en';

  return (
    <footer className="app-footer">
      <div className="app-footer-inner">
        <div>
          <button
            type="button"
            className="brand-btn"
            onClick={() => onNavigate('home')}
            style={{ marginBottom: '0.6rem' }}
            aria-label="9:41 AM — Home"
          >
            <img
              src={`${import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`}941am.PNG`}
              alt="9:41 AM"
              className="brand-logo-img"
              width={40}
              height={40}
            />
            <span className="brand-tagline">Time, beautifully simple</span>
          </button>
          <p style={{ fontSize: '0.875rem', color: 'var(--ink-secondary)', maxWidth: '300px', lineHeight: 1.6 }}>
            {t.footer.tagline}
          </p>
        </div>

        <div>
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
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('tz-converter')}>
                {isEn ? 'Time Zone Converter' : 'Conversor de Husos'}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('city-diff')}>
                {isEn ? 'City Time Difference' : 'Diferencia entre Ciudades'}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('dst')}>
                {isEn ? 'DST Clock Change' : 'Cambio de Hora (DST)'}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('unix')}>
                {isEn ? 'Unix / Epoch Converter' : 'Conversor Unix / Epoch'}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('date-calc')}>
                {isEn ? 'Date & Business Days' : 'Calculadora de Fechas'}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('calendar')}>
                {isEn ? 'Calendar & Holidays' : 'Calendario y Feriados'}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('age')}>
                {isEn ? 'Exact Age Calculator' : 'Calculadora de Edad'}
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('sun-moon')}>
                {isEn ? 'Sun & Moon Phases' : 'Sol y Fases Lunares'}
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

        <div>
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
          </ul>
        </div>
      </div>

      <div className="app-footer-bottom">
        <span>© {new Date().getFullYear()} 9:41 AM</span>
        <span className="mono" style={{ fontSize: '0.75rem' }}>
          {isEn ? 'Precision World Time' : 'Tiempo Mundial de Precisión'}
        </span>
      </div>
    </footer>
  );
};
