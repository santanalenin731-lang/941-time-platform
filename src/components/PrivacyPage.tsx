import React from 'react';
import { useLanguage } from '../lib/i18n.tsx';
import { PRIVACY_CONTENT } from '../data/privacyContent';
import { SITE_LEGAL_CONFIG } from '../config/siteLegal';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';
import { TabType } from '../App';
import '../styles/blog.css';

interface PrivacyPageProps {
  onGoHome: () => void;
  onNavigate?: (tab: TabType) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onGoHome, onNavigate }) => {
  const { language } = useLanguage();
  const content = PRIVACY_CONTENT[language] || PRIVACY_CONTENT.en;
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).privacy;
  const lastUpdated = SITE_LEGAL_CONFIG.lastUpdated[language] ?? SITE_LEGAL_CONFIG.lastUpdated.en;
  const location = SITE_LEGAL_CONFIG.location[language] ?? SITE_LEGAL_CONFIG.location.en;
  const section7Heading = `${ui.section7Prefix} ${content.legalTitle.replace(/^[47৪৭]\.\s*/, '')}`;

  const go = (tab: TabType) => {
    if (onNavigate) onNavigate(tab);
    else onGoHome();
  };

  return (
    <article
      className="article-shell"
      style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
    >
      <header className="blog-hero">
        <span className="blog-hero-eyebrow">
          <span className="live-dot" aria-hidden="true" />
          <span>Time 941</span>
        </span>
        <h1 className="blog-hero-title">{content.title}</h1>
        <p className="blog-hero-subtitle">
          {ui.lastUpdatedPrefix} {lastUpdated} · {content.subtitle}
        </p>
      </header>

      <div className="article-body">
        <p>
          {ui.introParagraph(SITE_LEGAL_CONFIG.brandName, SITE_LEGAL_CONFIG.domain, location)}
        </p>

        <section>
          <h2>{content.principlesTitle}</h2>
          <p>{content.principlesP1}</p>
          <p>{content.principlesP2}</p>
        </section>

        <section>
          <h2>{content.noCookiesTitle}</h2>
          <p>{content.noCookiesIntro}</p>
          <p><strong>{content.noCookiesItem1Title}</strong> {content.noCookiesItem1Desc}</p>
          <p><strong>{content.noCookiesItem2Title}</strong> {content.noCookiesItem2Desc}</p>
          <p><strong>{content.noCookiesItem3Title}</strong> {content.noCookiesItem3Desc}</p>
          <p>{ui.web3formsRelayParagraph}</p>
        </section>

        <section>
          <h2>{content.localStorageTitle}</h2>
          <p>{content.localStorageP1}</p>
          <p>{content.localStorageP2}</p>
          <p>{ui.pwaCacheParagraph}</p>
        </section>

        <section>
          <h2>{ui.adsSectionTitle}</h2>
          <p>{ui.adsSectionP1}</p>
          <p>{ui.adsSectionP2}</p>
          <ul>
            <li>
              <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
                {ui.optOutGoogleAdsSettings}
              </a>
            </li>
            <li>
              <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">
                {ui.optOutGoogleMyAdCenter}
              </a>
            </li>
            <li>
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
                {ui.optOutDaa}
              </a>
            </li>
            <li>
              <a href="https://thenai.org/how-to-opt-out/" target="_blank" rel="noopener noreferrer">
                {ui.optOutNai}
              </a>
            </li>
            <li>
              <a href="https://youronlinechoices.eu/" target="_blank" rel="noopener noreferrer">
                {ui.optOutEdaa}
              </a>
            </li>
          </ul>
          <p>
            {ui.adsPolicyPrefix}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              policies.google.com/technologies/partner-sites
            </a>
            {ui.adsPolicySuffix}
          </p>
        </section>

        <section>
          <h2>{ui.childrenTitle}</h2>
          <p>{ui.childrenBody}</p>
        </section>

        <section>
          <h2>{ui.rightsTitle}</h2>
          <p>{ui.rightsBody(SITE_LEGAL_CONFIG.contactEmail)}</p>
        </section>

        <section>
          <h2>{section7Heading}</h2>
          <p>{content.legalP1}</p>
          <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>{content.legalP2}</p>
        </section>

        <div className="legal-cta-row">
          <button type="button" className="btn-secondary" onClick={() => go('terms')}>
            {ui.ctaTerms}
          </button>
          <button type="button" className="btn-secondary" onClick={() => go('about')}>
            {ui.ctaAbout}
          </button>
          <button type="button" className="btn-primary" onClick={() => go('contact')}>
            {ui.ctaContact}
          </button>
        </div>
      </div>
    </article>
  );
};
