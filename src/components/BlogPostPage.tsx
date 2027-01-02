import React, { useEffect, useRef, useState } from 'react';
import { Share2, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { BlogPost, getBlogPostBySlug, getRelatedBlogPosts } from '../data/blogPosts';
import { useLanguage, getTranslatedCity } from '../lib/i18n.tsx';
import { syncDocumentMeta } from '../lib/seoMeta';
import { trackPageView } from '../lib/firebase';
import { TabType, TAB_TO_PATH, getBlogPostPath, getCityPath, toCanonicalUrl, isModifiedClick } from '../lib/routes';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';
import { City, CITIES_DATABASE } from '../data/cities';
import { TimeComparator } from './TimeComparator';
import { HeroClock } from './HeroClock';
import '../styles/blog.css';

interface BlogPostPageProps {
  slug: string;
  onBackToBlog: () => void;
  onSelectPost: (slug: string) => void;
  onNavigate?: (tab: TabType) => void;
  onSelectCity?: (city: City, source?: string) => void;
  is24Hour: boolean;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  slug,
  onBackToBlog,
  onSelectPost,
  onNavigate,
  onSelectCity,
  is24Hour
}) => {
  const { language, t } = useLanguage();
  const shellUi = UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en;
  const ui = shellUi.blog;
  const footerUi = shellUi.footer;
  const [copied, setCopied] = useState(false);
  const lastTrackedBlogRef = useRef<string>('');

  const post = getBlogPostBySlug(slug);
  if (!post) {
    return (
      <div className="article-shell" style={{ textAlign: 'center', padding: '4rem 1.25rem' }}>
        <p style={{ color: 'var(--ink-secondary)', marginBottom: '1.25rem' }}>{t.blog.noResults}</p>
        <button type="button" className="btn-primary" onClick={onBackToBlog}>
          {t.blog.backToBlog}
        </button>
      </div>
    );
  }

  const langPost = post.translations[language] || post.translations.es;
  const relatedPosts = getRelatedBlogPosts(post, 3);
  const targetCity: City =
    CITIES_DATABASE.find((c) => c.id === post.targetCityId) || CITIES_DATABASE[0];

  useEffect(() => {
    const canonicalPath = getBlogPostPath(post.slug);
    const title = `${langPost.title} — ${ui.blogTitleSuffix}`;
    const description = langPost.excerpt || langPost.featuredSnippet;
    syncDocumentMeta(title, description, toCanonicalUrl(canonicalPath));
    document.title = title;
    const trackKey = `${post.slug}|${language}`;
    if (lastTrackedBlogRef.current !== trackKey) {
      lastTrackedBlogRef.current = trackKey;
      trackPageView(title, canonicalPath);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [post.slug, language, langPost.title, langPost.excerpt, langPost.featuredSnippet, ui.blogTitleSuffix]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <article className="article-shell">
      {/* Top Bar: Breadcrumb + Share */}
      <div className="article-topbar">
        <nav className="article-breadcrumb" aria-label={ui.breadcrumbAria}>
          <a
            href="/blog/"
            className="article-back-btn"
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onBackToBlog();
            }}
          >
            <ChevronLeft size={15} aria-hidden="true" />
            <span>{t.nav.blog}</span>
          </a>
          <ChevronRight size={13} style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
          <span>{post.categoryName[language] || post.categoryName.es}</span>
        </nav>

        <button
          type="button"
          className="btn-secondary"
          style={{
            minHeight: 36,
            padding: '0 0.9rem',
            fontSize: '0.82rem',
            borderColor: copied ? 'var(--accent-primary)' : undefined,
            color: copied ? 'var(--accent-primary)' : undefined
          }}
          onClick={handleShare}
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Share2 size={14} aria-hidden="true" />}
          <span>{copied ? t.blog.linkCopied : t.blog.share}</span>
        </button>
      </div>

      {/* Main Post Title */}
      <h1 className="article-title">{langPost.title}</h1>

      {/* Author Metadata */}
      <div className="article-author-bar">
        <img
          src={
            post.author.avatar.startsWith('/')
              ? `${import.meta.env.BASE_URL.replace(/\/$/, '')}${post.author.avatar}`
              : post.author.avatar
          }
          alt={post.author.name[language] || post.author.name.es}
          className="article-author-avatar"
        />
        <div>
          <div className="article-author-name">
            {post.author.name[language] || post.author.name.es}
          </div>
          <div className="article-author-role">
            {post.author.role[language] || post.author.role.es} · <span className="mono">{post.publishedAt}</span> · <span className="mono">{langPost.readTime}</span>
          </div>
        </div>
      </div>

      {/* Featured Snippet Callout */}
      {langPost.featuredSnippet && (
        <aside className="article-snippet">
          <div className="article-snippet-label">{t.blog.featuredSnippetTitle}</div>
          <p className="article-snippet-text">{langPost.featuredSnippet}</p>
        </aside>
      )}

      {/* Embedded Live Widget */}
      {post.interactiveWidget && (
        <div className="article-widget">
          <div className="article-widget-label">{t.blog.liveWidgetTitle}</div>

          {post.interactiveWidget === 'clock' && (
            <HeroClock
              city={targetCity}
              is24Hour={is24Hour}
              showSeconds={true}
              onSelectCity={() => {}}
              embedded={true}
            />
          )}

          {post.interactiveWidget === 'comparator' && (
            <TimeComparator
              initialCityA={targetCity}
              initialCityB={CITIES_DATABASE[3]}
              is24Hour={is24Hour}
              embedded={true}
            />
          )}
        </div>
      )}

      {/* Rich HTML Body */}
      <div
        className="article-body blog-content-body"
        dangerouslySetInnerHTML={{ __html: langPost.contentHtml }}
      />

      {/* Internal Tool & City CTAs */}
      <section className="article-related" aria-label={t.nav.tools}>
        <h2 className="article-related-heading">{t.nav.tools}</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <a
            href={getCityPath(targetCity.id)}
            className="btn-secondary"
            style={{ textDecoration: 'none', minHeight: 36, fontSize: '0.84rem' }}
            onClick={(e) => {
              if (!onSelectCity || isModifiedClick(e)) return;
              e.preventDefault();
              onSelectCity(targetCity, 'blog_cta');
            }}
          >
            {getTranslatedCity(targetCity, language)}
          </a>
          {(
            [
              ['world-clock', t.nav.worldClock],
              ['compare', t.nav.compare],
              ['tz-converter', footerUi.tzConverter],
              ['dst', footerUi.dstChange]
            ] as Array<[TabType, string]>
          ).map(([tab, label]) => (
            <a
              key={tab}
              href={TAB_TO_PATH[tab]}
              className="btn-secondary"
              style={{ textDecoration: 'none', minHeight: 36, fontSize: '0.84rem' }}
              onClick={(e) => {
                if (!onNavigate || isModifiedClick(e)) return;
                e.preventDefault();
                onNavigate(tab);
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </section>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="article-related" aria-label={t.blog.relatedPosts}>
          <h2 className="article-related-heading">{t.blog.relatedPosts}</h2>
          <div className="article-related-grid">
            {relatedPosts.map((relPost: BlogPost) => {
              const relLang = relPost.translations[language] || relPost.translations.es;
              const relCat = relPost.categoryName[language] || relPost.categoryName.es;
              return (
                <a
                  key={relPost.id}
                  href={getBlogPostPath(relPost.slug)}
                  className="blog-card"
                  style={{ padding: '1.25rem' }}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    onSelectPost(relPost.slug);
                  }}
                >
                  <div>
                    <span className="blog-card-cat">{relCat}</span>
                    <h3 className="blog-card-title" style={{ fontSize: '1rem', marginBottom: 0 }}>
                      {relLang.title}
                    </h3>
                  </div>
                  <div className="blog-card-footer" style={{ paddingTop: '0.7rem' }}>
                    <span className="blog-card-cta">
                      <span>{t.blog.readMore}</span>
                      <ChevronRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
};
