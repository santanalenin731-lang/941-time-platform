const LEGACY_TO_CANONICAL_BLOG_SLUG: Record<string, string> = {
  'por-que-los-anuncios-de-apple-muestran-las-9-41-am': 'why-apple-ads-show-9-41-am',
  'diferencia-horaria-espana-mexico-guia-completa': 'spain-mexico-time-difference-guide',
  'como-coordinar-reuniones-internacionales-sin-errores': 'how-to-coordinate-international-meetings',
  'como-evitar-superar-jet-lag-vuelos-transatlanticos': 'how-to-beat-jet-lag-transatlantic-flights',
  'diferencia-real-entre-utc-y-gmt': 'difference-between-utc-and-gmt',
  'diferencia-horaria-entre-nueva-york-y-madrid': 'new-york-madrid-time-difference',
  'la-historia-del-9-de-enero-de-2007-steve-jobs': 'january-9-2007-steve-jobs-iphone-9-41',
  'horarios-comerciales-globales-apertura-bolsas-wall-street-londres-tokio':
    'global-stock-market-hours-wall-street-london-tokyo',
  'linea-internacional-de-cambio-de-fecha-el-enigma-de-viajar-al-pasado':
    'international-date-line-explained',
  'como-funciona-un-reloj-atomico-sincronizacion-9-41-am-14ms':
    'how-atomic-clocks-work-time-941'
};

const CANONICAL_BLOG_SLUGS = new Set<string>(Object.values(LEGACY_TO_CANONICAL_BLOG_SLUG));

/**
 * Resolves either a canonical English blog slug or a legacy Spanish slug
 * to its canonical slug without importing the full 248 KB blogPosts bundle.
 */
export function resolveCanonicalBlogSlug(rawSlug: string): string | null {
  const clean = (rawSlug || '').trim();
  if (!clean) return null;
  if (CANONICAL_BLOG_SLUGS.has(clean)) return clean;
  return LEGACY_TO_CANONICAL_BLOG_SLUG[clean] || null;
}
