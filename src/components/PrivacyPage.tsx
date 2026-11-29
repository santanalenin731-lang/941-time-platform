import React from 'react';
import { useLanguage } from '../lib/i18n.tsx';
import { PRIVACY_CONTENT } from '../data/privacyContent';
import '../styles/blog.css';

interface PrivacyPageProps {
  onGoHome: () => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = () => {
  const { language } = useLanguage();
  const content = PRIVACY_CONTENT[language] || PRIVACY_CONTENT.es;

  return (
    <article
      className="article-shell"
      style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
    >
      <header className="blog-hero">
        <span className="blog-hero-eyebrow">
          <span className="live-dot" aria-hidden="true" />
          <span>9:41 AM</span>
        </span>
        <h1 className="blog-hero-title">{content.title}</h1>
        <p className="blog-hero-subtitle">{content.subtitle}</p>
      </header>

      <div className="article-body">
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
        </section>

        <section>
          <h2>{content.localStorageTitle}</h2>
          <p>{content.localStorageP1}</p>
          <p>{content.localStorageP2}</p>
        </section>

        <section>
          <h2>{content.legalTitle}</h2>
          <p>{content.legalP1}</p>
          <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>{content.legalP2}</p>
        </section>
      </div>
    </article>
  );
};
