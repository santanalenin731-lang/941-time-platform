import React from 'react';
import { useLanguage, type LanguageCode } from '../lib/i18n.tsx';
import { TERMS_CONTENT, type TermsLocaleContent } from '../data/termsContent';
import { TabType } from '../App';
import '../styles/blog.css';

interface TermsPageProps {
  onGoHome: () => void;
  onNavigate?: (tab: TabType) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onGoHome, onNavigate }) => {
  const { language } = useLanguage();
  const termsByLang = TERMS_CONTENT as Partial<Record<LanguageCode, TermsLocaleContent>>;
  const content = termsByLang[language] || TERMS_CONTENT.en;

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
        <p>{content.intro}</p>

        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            {section.callout && (
              <div className="article-snippet" style={{ marginTop: '0.75rem' }}>
                <p className="article-snippet-text" style={{ fontSize: '0.95rem' }}>
                  {section.callout}
                </p>
              </div>
            )}
          </section>
        ))}

        <div className="legal-cta-row">
          <button type="button" className="btn-secondary" onClick={() => go('privacy')}>
            {content.ctaPrivacy}
          </button>
          <button type="button" className="btn-secondary" onClick={() => go('about')}>
            {content.ctaAbout}
          </button>
          <button type="button" className="btn-primary" onClick={() => go('contact')}>
            {content.ctaContact}
          </button>
        </div>
      </div>
    </article>
  );
};
