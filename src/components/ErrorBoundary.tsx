import React from 'react';
import { detectBestLanguage, type LanguageCode } from '../lib/i18n.tsx';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

function getSafeLanguage(): LanguageCode {
  try {
    return detectBestLanguage();
  } catch {
    return 'en';
  }
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('941 ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }
      const lang = getSafeLanguage();
      const ui = (UI_SHELL_TRANSLATIONS[lang] ?? UI_SHELL_TRANSLATIONS.en).errorBoundary;

      return (
        <div
          role="alert"
          style={{
            direction: lang === 'ar' ? 'rtl' : 'ltr',
            maxWidth: '480px',
            margin: '4rem auto',
            padding: '2rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-subtle)',
            background: 'var(--surface-card)',
            textAlign: 'center'
          }}
        >
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 600, color: 'var(--ink-primary)', marginBottom: '0.5rem' }}>
            {ui.heading}
          </p>
          <p style={{ fontSize: '0.875rem', color: 'var(--ink-secondary)', marginBottom: '1.25rem' }}>
            {ui.description}
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => window.location.reload()}
          >
            {ui.reloadBtn}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
