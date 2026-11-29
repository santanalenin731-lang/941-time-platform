import React from 'react';
import { useLanguage } from '../lib/i18n.tsx';
import { ABOUT_CONTENT } from '../data/aboutContent';
import '../styles/blog.css';

interface AboutPageProps {
  onGoHome: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = () => {
  const { language } = useLanguage();
  const content = ABOUT_CONTENT[language] || ABOUT_CONTENT.es;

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
          <h2>{content.storyTitle}</h2>
          <p>{content.storyP1}</p>
          <p>{content.storyP2}</p>
          <p>{content.storyP3}</p>
        </section>

        <section>
          <h2>{content.i18nTitle}</h2>
          <p>{content.i18nP1}</p>
        </section>
      </div>
    </article>
  );
};
