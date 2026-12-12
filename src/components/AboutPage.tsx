import React from 'react';
import { useLanguage } from '../lib/i18n.tsx';
import { ABOUT_CONTENT } from '../data/aboutContent';
import { SITE_LEGAL_CONFIG } from '../config/siteLegal';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';
import { TabType } from '../App';
import '../styles/blog.css';

interface AboutPageProps {
  onGoHome: () => void;
  onNavigate?: (tab: TabType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onGoHome, onNavigate }) => {
  const { language } = useLanguage();
  const content = ABOUT_CONTENT[language] || ABOUT_CONTENT.en;
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).about;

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
        <p className="blog-hero-subtitle">{content.subtitle}</p>
      </header>

      <div className="article-body">
        <div className="legal-cards-grid">
          <div className="legal-card">
            <span className="legal-card-label">{ui.cardExecLabel}</span>
            <span className="legal-card-value">{ui.cardExecValue}</span>
            <span className="legal-card-desc">{ui.cardExecDesc}</span>
          </div>
          <div className="legal-card">
            <span className="legal-card-label">{ui.cardAccessLabel}</span>
            <span className="legal-card-value">{ui.cardAccessValue}</span>
            <span className="legal-card-desc">{ui.cardAccessDesc}</span>
          </div>
          <div className="legal-card">
            <span className="legal-card-label">{ui.cardPrecisionLabel}</span>
            <span className="legal-card-value">{ui.cardPrecisionValue}</span>
            <span className="legal-card-desc">{ui.cardPrecisionDesc}</span>
          </div>
        </div>

        <section>
          <h2>{content.visionTitle}</h2>
          <p>{content.visionP1}</p>
          <p>{content.visionP2}</p>
        </section>

        <section>
          <h2>{content.pillarsTitle}</h2>
          <p>{content.pillarsIntro}</p>
          <p><strong>{content.pillar1Title}</strong> {content.pillar1Desc}</p>
          <p><strong>{content.pillar2Title}</strong> {content.pillar2Desc}</p>
          <p><strong>{content.pillar3Title}</strong> {content.pillar3Desc}</p>
          <p><strong>{content.pillar4Title}</strong> {content.pillar4Desc}</p>
        </section>

        <section>
          <h2>{content.techTitle}</h2>
          <p>{content.techP1}</p>
          <p>{content.techP2}</p>
        </section>

        <section>
          <h2>{ui.sourcesTitle}</h2>
          <p>{ui.sourcesP1}</p>
          <p>{ui.sourcesP2(SITE_LEGAL_CONFIG.contactEmail)}</p>
        </section>

        <section>
          <h2>{ui.editorialTitle}</h2>
          <p>{ui.editorialP1}</p>
          <p>{ui.editorialP2}</p>
        </section>

        <section>
          <h2>{content.storyTitle}</h2>
          <p>{content.storyP1}</p>
          <p>{content.storyP2}</p>
          <p>{content.storyP3}</p>
        </section>

        <section>
          <h2>{content.i18nTitle}</h2>
          <p>{content.i18nP1}</p>
        </section>

        <section>
          <h2>{ui.contactSectionTitle}</h2>
          <div className="legal-cards-grid">
            <div className="legal-card">
              <span className="legal-card-label">{ui.officialEmailLabel}</span>
              <span className="legal-card-value mono" style={{ fontSize: '0.92rem' }}>
                {SITE_LEGAL_CONFIG.contactEmail}
              </span>
            </div>
            <div className="legal-card">
              <span className="legal-card-label">{ui.technicalLeadLabel}</span>
              <span className="legal-card-value">
                {SITE_LEGAL_CONFIG.editorialLead[language] ?? SITE_LEGAL_CONFIG.editorialLead.en}
              </span>
              <span className="legal-card-desc">
                {SITE_LEGAL_CONFIG.location[language] ?? SITE_LEGAL_CONFIG.location.en}
              </span>
            </div>
            <div className="legal-card">
              <span className="legal-card-label">{ui.responseTimeLabel}</span>
              <span className="legal-card-value" style={{ fontSize: '0.92rem' }}>
                {SITE_LEGAL_CONFIG.responseTimeShort[language] ?? SITE_LEGAL_CONFIG.responseTimeShort.en}
              </span>
            </div>
          </div>
        </section>

        <div className="legal-cta-row">
          <button type="button" className="btn-secondary" onClick={() => go('privacy')}>
            {ui.ctaPrivacy}
          </button>
          <button type="button" className="btn-secondary" onClick={() => go('terms')}>
            {ui.ctaTerms}
          </button>
          <button type="button" className="btn-primary" onClick={() => go('contact')}>
            {ui.ctaContact}
          </button>
        </div>
      </div>
    </article>
  );
};
