import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { Globe } from 'lucide-react';
import type { City } from '../data/cities';
import { useLanguage } from '../lib/i18n.tsx';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';

const RealisticEarthGlobe = lazy(() =>
  import('./RealisticEarthGlobe').then((m) => ({ default: m.RealisticEarthGlobe }))
);

interface DeferredEarthGlobeProps {
  city: City;
  onSelectCity?: (city: City, source?: string) => void;
}

/**
 * Defers loading the Three.js WebGL globe & 1.46 MB Earth texture until
 * the globe container approaches the viewport and the main thread is idle,
 * keeping mobile LCP fast while preserving exact layout dimensions (CLS = 0).
 */
export const DeferredEarthGlobe: React.FC<DeferredEarthGlobeProps> = ({ city, onSelectCity }) => {
  const { language } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).globe;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;
    const node = containerRef.current;
    if (!node) return;

    let idleId: number | null = null;
    let timeoutId: number | null = null;

    const scheduleMount = () => {
      const win = window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(() => setShouldLoad(true), { timeout: 1200 });
      } else {
        timeoutId = window.setTimeout(() => setShouldLoad(true), 250);
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      scheduleMount();
      return () => {
        if (timeoutId !== null) window.clearTimeout(timeoutId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          scheduleMount();
        }
      },
      { rootMargin: '120px' }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      const win = window as unknown as { cancelIdleCallback?: (id: number) => void };
      if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [shouldLoad]);

  if (shouldLoad) {
    return (
      <Suspense
        fallback={
          <section className="globe-section" aria-label={ui.ariaLabel}>
            <div className="globe-frame">
              <div
                className="globe-canvas-wrap"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--ink-muted)'
                }}
              >
                <Globe size={28} aria-hidden="true" />
              </div>
            </div>
          </section>
        }
      >
        <RealisticEarthGlobe city={city} onSelectCity={onSelectCity} />
      </Suspense>
    );
  }

  return (
    <section ref={containerRef} className="globe-section" aria-label={ui.ariaLabel}>
      <div
        className="globe-frame"
        onClick={() => setShouldLoad(true)}
        style={{ cursor: 'pointer' }}
      >
        <div
          className="globe-canvas-wrap"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            color: 'var(--ink-muted)'
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: '9999px',
              background: 'radial-gradient(circle at 35% 35%, rgba(88, 188, 255, 0.25), rgba(2, 132, 199, 0.08))',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-primary)'
            }}
          >
            <Globe size={34} aria-hidden="true" />
          </div>
          <span
            style={{
              fontSize: '0.82rem',
              fontWeight: 500,
              color: 'var(--ink-secondary)'
            }}
          >
            {ui.solarTerminator}
          </span>
        </div>
      </div>
    </section>
  );
};
