import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { BLOG_POSTS, BLOG_CATEGORIES, BlogCategory } from '../data/blogPosts';
import { useLanguage } from '../lib/i18n.tsx';
import { getBlogPostPath, isModifiedClick } from '../lib/routes';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';
import '../styles/blog.css';

interface BlogListPageProps {
  onSelectPost: (slug: string) => void;
  onGoHome?: () => void;
}

export const BlogListPage: React.FC<BlogListPageProps> = ({ onSelectPost }) => {
  const { language, t } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).blog;
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'all'>('all');

  const filteredPosts = BLOG_POSTS.filter(
    (post) => selectedCategory === 'all' || post.category === selectedCategory
  );

  return (
    <section className="blog-page" aria-label={t.nav.blog}>
      {/* Editorial Header */}
      <header className="blog-hero">
        <span className="blog-hero-eyebrow">
          <span className="live-dot" aria-hidden="true" />
          <span>Time 941 · {t.nav.blog}</span>
        </span>
        <h1 className="blog-hero-title">
          {ui.heroTitle}
        </h1>
        <p className="blog-hero-subtitle">{t.blog.subtitle}</p>
      </header>

      {/* Category Filter Pills */}
      <div className="blog-categories" role="tablist" aria-label={ui.filterCategoryAria}>
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          data-active={selectedCategory === 'all'}
          className="blog-cat-pill"
          onClick={() => setSelectedCategory('all')}
        >
          {t.blog.allCategories}
        </button>

        {BLOG_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const catName = cat.name[language] || cat.name.es;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-active={isSelected}
              className="blog-cat-pill"
              onClick={() => setSelectedCategory(cat.id)}
            >
              {catName}
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredPosts.length === 0 ? (
        <div
          className="surface-card"
          style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}
        >
          <p style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--ink-secondary)', marginBottom: '1rem' }}>
            {t.blog.noResults}
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setSelectedCategory('all')}
          >
            {t.blog.allCategories}
          </button>
        </div>
      ) : (
        <div className="blog-grid">
          {filteredPosts.map((post) => {
            const langPost = post.translations[language] || post.translations.es;
            const catLabel = post.categoryName[language] || post.categoryName.es;

            return (
              <a
                key={post.id}
                href={getBlogPostPath(post.slug)}
                className="blog-card"
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  onSelectPost(post.slug);
                }}
              >
                <div>
                  <span className="blog-card-cat">{catLabel}</span>
                  <h2 className="blog-card-title">{langPost.title}</h2>
                  <p className="blog-card-excerpt">{langPost.excerpt}</p>
                </div>

                <div className="blog-card-footer">
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    {langPost.readTime}
                  </span>
                  <span className="blog-card-cta">
                    <span>{t.blog.readMore}</span>
                    <ChevronRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
};
