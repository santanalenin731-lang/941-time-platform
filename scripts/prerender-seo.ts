import fs from 'node:fs';
import path from 'node:path';
import { CITIES_DATABASE, City, getCityAirport } from '../src/data/cities';
import { BLOG_POSTS, BlogPost, getRelatedBlogPosts } from '../src/data/blogPosts';
import { TOOL_GUIDES, ToolGuideId } from '../src/data/toolGuides';
import { TIMEZONE_ABBREVS, TimezoneAbbrev } from '../src/data/timezones';
import { PSEO_TZ_PAIRS, PSEO_CITY_DIFF_PAIRS } from '../src/data/pseoPairs';
import {
  SITE_ORIGIN,
  TAB_TO_PATH,
  TOOL_TABS,
  INSTITUTIONAL_TABS,
  TabType,
  getCityPath,
  getBlogPostPath,
  getTzPairPath,
  getCityDiffPairPath,
  toCanonicalUrl
} from '../src/lib/routes';
import { EN_ROUTE_SEO } from '../src/lib/seoMeta';
import {
  getCityDstStatus,
  findNextDstTransition,
  getTimeDifference,
  getOffsetMinutesForTimezone,
  formatOffsetMinutes,
  haversineDistanceKm,
  estimateFlightDuration,
  formatCoordinates
} from '../src/lib/timeEngine';
import {
  getTranslatedCity,
  getTranslatedCountry,
  getTranslatedRegion
} from '../src/lib/i18n.tsx';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function getBuildDateIso(): string {
  return new Date().toISOString().slice(0, 10);
}

const ORG_NODE = {
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'Time 941',
  url: `${SITE_ORIGIN}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_ORIGIN}/favicon-512x512.png`,
    width: 512,
    height: 512
  },
  email: 'support@time941.com'
};

const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': `${SITE_ORIGIN}/#website`,
  url: `${SITE_ORIGIN}/`,
  name: 'Time 941',
  alternateName: ['time941', 'Time941', 'time941.com'],
  description: EN_ROUTE_SEO.home.description,
  inLanguage: ['en', 'es', 'fr', 'pt', 'zh', 'hi', 'ar', 'bn', 'ru', 'ja'],
  publisher: {
    '@id': `${SITE_ORIGIN}/#organization`
  }
};

function makeBreadcrumb(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}

function renderNavBarHtml(): string {
  const navItems: Array<{ href: string; label: string }> = [
    { href: '/', label: 'Home' },
    { href: TAB_TO_PATH['world-clock'], label: 'World Clock' },
    { href: TAB_TO_PATH.compare, label: 'Meeting Planner' },
    { href: TAB_TO_PATH['tz-converter'], label: 'Time Zone Converter' },
    { href: TAB_TO_PATH['tz-map'], label: 'Time Zone Map' },
    { href: TAB_TO_PATH.timer, label: 'Timer' },
    { href: TAB_TO_PATH.alarm, label: 'Alarm' },
    { href: TAB_TO_PATH.blog, label: 'Blog' }
  ];
  return `<header class="seo-prerender-header" style="max-width:1120px;margin:0 auto;padding:16px 20px;display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between;border-bottom:1px solid #e2e8f0">
  <a href="/" style="font-weight:700;font-size:1.1rem;text-decoration:none;color:inherit">Time 941</a>
  <nav aria-label="Main navigation" style="display:flex;flex-wrap:wrap;gap:14px;font-size:0.92rem">
    ${navItems.map((i) => `<a href="${escapeHtml(i.href)}" style="text-decoration:none;color:inherit">${escapeHtml(i.label)}</a>`).join('\n    ')}
  </nav>
</header>`;
}

function renderFooterHtml(): string {
  return `<footer class="seo-prerender-footer" style="max-width:1120px;margin:40px auto 0;padding:24px 20px;border-top:1px solid #e2e8f0;font-size:0.88rem">
  <nav aria-label="Footer navigation" style="display:flex;flex-wrap:wrap;gap:10px 18px;margin-bottom:12px">
    ${TOOL_TABS.map(
      (tab) => `<a href="${escapeHtml(TAB_TO_PATH[tab])}">${escapeHtml(EN_ROUTE_SEO[tab].h1)}</a>`
    ).join('\n    ')}
    <a href="${TAB_TO_PATH.blog}">Blog</a>
    ${INSTITUTIONAL_TABS.map(
      (tab) => `<a href="${escapeHtml(TAB_TO_PATH[tab])}">${escapeHtml(EN_ROUTE_SEO[tab].h1)}</a>`
    ).join('\n    ')}
  </nav>
  <p>Time 941 — Precision World Time, Time Zones &amp; Astronomy · <a href="mailto:support@time941.com">support@time941.com</a></p>
</footer>`;
}

function renderShellPage(
  templateHtml: string,
  opts: {
    title: string;
    description: string;
    canonicalUrl: string;
    ogType?: string;
    jsonLdGraph: unknown[];
    bodyHtml: string;
  }
): string {
  const safeTitle = escapeHtml(opts.title);
  const safeDesc = escapeHtml(opts.description);
  const safeUrl = escapeHtml(opts.canonicalUrl);
  const safeOgType = escapeHtml(opts.ogType || 'website');
  const jsonLdScript = `<script type="application/ld+json">\n${escapeJsonLd({
    '@context': 'https://schema.org',
    '@graph': opts.jsonLdGraph
  })}\n    </script>`;

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${safeOgType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    jsonLdScript
  );
  html = html.replace(
    /<div\s+id="root"><\/div>/i,
    `<div id="root">${renderNavBarHtml()}<main style="max-width:1120px;margin:0 auto;padding:24px 20px">${opts.bodyHtml}</main>${renderFooterHtml()}</div>`
  );
  return html;
}

function writeRouteHtml(distDir: string, routePath: string, html: string): void {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = clean ? path.join(distDir, clean) : distDir;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function buildCityTitle(cityEn: string, countryEn: string, timezone: string): string {
  const withTz = `Current Local Time in ${cityEn}, ${countryEn} (${timezone}) — Time 941`;
  if (withTz.length <= 68) return withTz;
  return `Current Local Time in ${cityEn}, ${countryEn} — Time 941`;
}

function buildHomeBodyHtml(): string {
  const featuredCities = CITIES_DATABASE.slice(0, 24);
  return `
<section>
  <h1>${escapeHtml(EN_ROUTE_SEO.home.h1)}</h1>
  <p>${escapeHtml(EN_ROUTE_SEO.home.description)}</p>
</section>
<section>
  <h2>Precision Time &amp; Astronomy Tools</h2>
  <ul>
    ${TOOL_TABS.map(
      (tab) =>
        `<li><a href="${escapeHtml(TAB_TO_PATH[tab])}">${escapeHtml(EN_ROUTE_SEO[tab].h1)}</a> — ${escapeHtml(EN_ROUTE_SEO[tab].description)}</li>`
    ).join('\n    ')}
  </ul>
</section>
<section>
  <h2>Major World Cities</h2>
  <ul>
    ${featuredCities
      .map((city) => {
        const cityEn = getTranslatedCity(city, 'en');
        const countryEn = getTranslatedCountry(city.countryCode, 'en-US', city.country);
        return `<li><a href="${escapeHtml(getCityPath(city.id))}">${escapeHtml(cityEn)}, ${escapeHtml(countryEn)} (${escapeHtml(city.timezone)})</a></li>`;
      })
      .join('\n    ')}
  </ul>
  <p><a href="${TAB_TO_PATH['world-clock']}">Browse all ${CITIES_DATABASE.length} world cities</a></p>
</section>
<section>
  <h2>Popular Time Zone Conversions &amp; City Comparisons</h2>
  <ul>
    ${PSEO_TZ_PAIRS.slice(0, 12)
      .map(
        (p) =>
          `<li><a href="${escapeHtml(getTzPairPath(p.from, p.to))}">${escapeHtml(p.from.toUpperCase())} to ${escapeHtml(p.to.toUpperCase())} Time Converter</a></li>`
      )
      .join('\n    ')}
    ${PSEO_CITY_DIFF_PAIRS.slice(0, 8)
      .map((p) => {
        const cA = CITIES_DATABASE.find((c) => c.id === p.a);
        const cB = CITIES_DATABASE.find((c) => c.id === p.b);
        const nA = cA ? getTranslatedCity(cA, 'en') : p.a;
        const nB = cB ? getTranslatedCity(cB, 'en') : p.b;
        return `<li><a href="${escapeHtml(getCityDiffPairPath(p.a, p.b))}">Time Difference: ${escapeHtml(nA)} &amp; ${escapeHtml(nB)}</a></li>`;
      })
      .join('\n    ')}
  </ul>
</section>
<section>
  <h2>Latest Time Intelligence &amp; Guides</h2>
  <ul>
    ${BLOG_POSTS.map((post) => {
      const enPost = post.translations.en;
      return `<li><a href="${escapeHtml(getBlogPostPath(post.slug))}">${escapeHtml(enPost.title)}</a> — ${escapeHtml(enPost.excerpt)}</li>`;
    }).join('\n    ')}
  </ul>
</section>`;
}

function buildToolBodyHtml(tab: Exclude<TabType, 'home' | 'blog' | 'about' | 'privacy' | 'terms' | 'contact'>): string {
  const meta = EN_ROUTE_SEO[tab];
  const guide = TOOL_GUIDES[tab as ToolGuideId]?.en;
  const siblingLinks = TOOL_TABS.filter((t) => t !== tab)
    .map((t) => `<li><a href="${escapeHtml(TAB_TO_PATH[t])}">${escapeHtml(EN_ROUTE_SEO[t].h1)}</a></li>`)
    .join('\n    ');

  let directoryHtml = '';
  if (tab === 'world-clock') {
    const grouped = new Map<string, City[]>();
    for (const city of CITIES_DATABASE) {
      const regionEn = getTranslatedRegion(city.region, 'en');
      const arr = grouped.get(regionEn) || [];
      arr.push(city);
      grouped.set(regionEn, arr);
    }
    directoryHtml = `
<section>
  <h2>Complete World Clock Directory (${CITIES_DATABASE.length} Cities)</h2>
  ${Array.from(grouped.entries())
    .map(
      ([regionName, cities]) => `
  <h3>${escapeHtml(regionName)}</h3>
  <ul>
    ${cities
      .map((city) => {
        const cityEn = getTranslatedCity(city, 'en');
        const countryEn = getTranslatedCountry(city.countryCode, 'en-US', city.country);
        return `<li><a href="${escapeHtml(getCityPath(city.id))}">${escapeHtml(cityEn)}, ${escapeHtml(countryEn)}</a> (${escapeHtml(city.timezone)})</li>`;
      })
      .join('\n    ')}
  </ul>`
    )
    .join('\n')}
</section>`;
  }

  return `
<article>
  <h1>${escapeHtml(meta.h1)}</h1>
  <p>${escapeHtml(guide?.summary || meta.description)}</p>
  ${
    guide
      ? `<section>
    <h2>${escapeHtml(guide.heading)}</h2>
    <ul>
      ${guide.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('\n      ')}
    </ul>
  </section>
  <section>
    <h2>Frequently Asked Questions</h2>
    ${guide.faqs
      .map(
        (faq) => `<details open>
      <summary><strong>${escapeHtml(faq.q)}</strong></summary>
      <p>${escapeHtml(faq.a)}</p>
    </details>`
      )
      .join('\n    ')}
  </section>`
      : ''
  }
  ${directoryHtml}
  ${
    tab === 'tz-converter'
      ? `<section>
    <h2>Popular Time Zone Pairs</h2>
    <ul>
      ${PSEO_TZ_PAIRS.map(
        (p) =>
          `<li><a href="${escapeHtml(getTzPairPath(p.from, p.to))}">${escapeHtml(p.from.toUpperCase())} to ${escapeHtml(p.to.toUpperCase())} Converter</a></li>`
      ).join('\n      ')}
    </ul>
  </section>`
      : ''
  }
  ${
    tab === 'city-diff'
      ? `<section>
    <h2>Popular City-to-City Time Differences</h2>
    <ul>
      ${PSEO_CITY_DIFF_PAIRS.map((p) => {
        const cA = CITIES_DATABASE.find((c) => c.id === p.a);
        const cB = CITIES_DATABASE.find((c) => c.id === p.b);
        const nA = cA ? getTranslatedCity(cA, 'en') : p.a;
        const nB = cB ? getTranslatedCity(cB, 'en') : p.b;
        return `<li><a href="${escapeHtml(getCityDiffPairPath(p.a, p.b))}">${escapeHtml(nA)} and ${escapeHtml(nB)} Time Difference</a></li>`;
      }).join('\n      ')}
    </ul>
  </section>`
      : ''
  }
  <section>
    <h2>More Time 941 Tools</h2>
    <ul>
      ${siblingLinks}
    </ul>
  </section>
</article>`;
}

const MAJOR_CAPITALS_FOR_SEO = [
  'new-york',
  'london',
  'madrid',
  'paris',
  'tokyo',
  'dubai',
  'sydney',
  'los-angeles'
];

function formatNextDstSentence(timezone: string): string {
  const nextDst = findNextDstTransition(timezone);
  if (!nextDst.hasDst || !nextDst.nextTransition) return '';
  const dateLabel = nextDst.nextTransition.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: timezone
  });
  const dirLabel = nextDst.direction === 'forward' ? 'Spring forward' : 'Fall back';
  return ` Next clock change: ${dateLabel} (${dirLabel} ${Math.abs(nextDst.deltaMinutes)} min).`;
}

function validatePrerenderedHtml(canonicalUrl: string, html: string): void {
  const forbiddenPatterns = [
    '(undefined)',
    'currently undefined',
    '>undefined<',
    'NaN',
    'Current UTC Offset:</strong> </li>'
  ];
  for (const pattern of forbiddenPatterns) {
    if (html.includes(pattern)) {
      throw new Error(`[SEO Prerender] Forbidden pattern "${pattern}" found in ${canonicalUrl}`);
    }
  }
  if (!html.includes(`<link rel="canonical" href="${canonicalUrl}"`)) {
    throw new Error(`[SEO Prerender] Missing matching canonical link in ${canonicalUrl}`);
  }
  if (!/<h1[\s>]/i.test(html)) {
    throw new Error(`[SEO Prerender] Missing <h1> tag in ${canonicalUrl}`);
  }
}

function buildCityBodyHtml(city: City, cityEn: string, countryEn: string, regionEn: string): string {
  const dst = getCityDstStatus(city.timezone);
  const nextDstText = formatNextDstSentence(city.timezone);
  const coords = formatCoordinates(city.lat, city.lng).cardinal;
  const airport = getCityAirport(city);
  const hasAirport = airport.iata && airport.iata !== '—';
  const dstSummary = dst.hasDst
    ? (dst.isDstActive
        ? `${cityEn} observes Daylight Saving Time and is currently on DST (${dst.utcOffsetString}).`
        : `${cityEn} observes Daylight Saving Time and is currently on Standard Time (${dst.utcOffsetString}).`) + nextDstText
    : `${cityEn} does not observe Daylight Saving Time and stays on ${dst.utcOffsetString} year-round.`;

  const sameRegionCities = CITIES_DATABASE.filter(
    (c) => c.id !== city.id && c.region === city.region
  ).slice(0, 8);

  const capitalComparisons = MAJOR_CAPITALS_FOR_SEO
    .filter((id) => id !== city.id)
    .map((id) => CITIES_DATABASE.find((c) => c.id === id))
    .filter((c): c is City => Boolean(c));

  const geoAnswer = hasAirport
    ? `${cityEn} is located at ${coords} in ${regionEn}, and its primary IATA airport code is ${airport.iata}.`
    : `${cityEn} is located at ${coords} in ${regionEn}.`;

  return `
<article>
  <nav aria-label="Breadcrumb">
    <a href="/">Home</a> &rsaquo; <a href="${TAB_TO_PATH['world-clock']}">World Clock</a> &rsaquo; <span>${escapeHtml(cityEn)}, ${escapeHtml(countryEn)}</span>
  </nav>
  <h1>Current Local Time in ${escapeHtml(cityEn)}, ${escapeHtml(countryEn)}</h1>
  <p>Check the exact current local time in ${escapeHtml(cityEn)}, ${escapeHtml(countryEn)} (${escapeHtml(city.timezone)}), live UTC offset (${escapeHtml(dst.utcOffsetString)}), sunrise and sunset telemetry, and Daylight Saving Time status on Time 941.</p>
  <section>
    <h2>Time Zone &amp; Geographic Telemetry</h2>
    <ul>
      <li><strong>IANA Time Zone:</strong> ${escapeHtml(city.timezone)}</li>
      <li><strong>Current UTC Offset:</strong> ${escapeHtml(dst.utcOffsetString)}</li>
      <li><strong>Daylight Saving Time:</strong> ${escapeHtml(dstSummary)}</li>
      <li><strong>Coordinates:</strong> ${escapeHtml(coords)}</li>
      <li><strong>Region:</strong> ${escapeHtml(regionEn)}</li>
      ${hasAirport ? `<li><strong>Main Airport Code:</strong> ${escapeHtml(airport.iata)} (${escapeHtml(airport.name)})</li>` : ''}
      <li><strong>Population:</strong> ${city.population.toLocaleString('en-US')}</li>
    </ul>
  </section>
  <section>
    <h2>Time Difference from ${escapeHtml(cityEn)} to Major World Capitals</h2>
    <ul>
      ${capitalComparisons
        .map((cap) => {
          const capEn = getTranslatedCity(cap, 'en');
          const capCountry = getTranslatedCountry(cap.countryCode, 'en-US', cap.country);
          const diff = getTimeDifference(city, cap);
          const diffLabelEn = formatDiffHoursLabel(Math.round(diff.diffHours * 60));
          return `<li><a href="${escapeHtml(getCityPath(cap.id))}">${escapeHtml(capEn)}, ${escapeHtml(capCountry)}</a> (${escapeHtml(diffLabelEn)})</li>`;
        })
        .join('\n      ')}
    </ul>
  </section>
  <section>
    <h2>Frequently Asked Questions about Time in ${escapeHtml(cityEn)}</h2>
    <details open>
      <summary><strong>What time zone is ${escapeHtml(cityEn)} in?</strong></summary>
      <p>${escapeHtml(cityEn)}, ${escapeHtml(countryEn)} uses the ${escapeHtml(city.timezone)} time zone (currently ${escapeHtml(dst.utcOffsetString)}).</p>
    </details>
    <details open>
      <summary><strong>Does ${escapeHtml(cityEn)} observe Daylight Saving Time?</strong></summary>
      <p>${escapeHtml(dstSummary)}</p>
    </details>
    <details open>
      <summary><strong>What are the geographic coordinates${hasAirport ? ' and main airport code' : ''} for ${escapeHtml(cityEn)}?</strong></summary>
      <p>${escapeHtml(geoAnswer)}</p>
    </details>
  </section>
  <section>
    <h2>Tools for ${escapeHtml(cityEn)}</h2>
    <ul>
      <li><a href="${TAB_TO_PATH.compare}">Plan a meeting with ${escapeHtml(cityEn)}</a></li>
      <li><a href="${TAB_TO_PATH['city-diff']}">Compare time difference from ${escapeHtml(cityEn)}</a></li>
      <li><a href="${TAB_TO_PATH['sun-moon']}">Sunrise, sunset &amp; moon phases in ${escapeHtml(cityEn)}</a></li>
      <li><a href="${TAB_TO_PATH['world-clock']}">View all world clocks</a></li>
    </ul>
  </section>
  ${
    sameRegionCities.length > 0
      ? `<section>
    <h2>Other Cities in ${escapeHtml(regionEn)}</h2>
    <ul>
      ${sameRegionCities
        .map((c) => {
          const cEn = getTranslatedCity(c, 'en');
          const cCountry = getTranslatedCountry(c.countryCode, 'en-US', c.country);
          return `<li><a href="${escapeHtml(getCityPath(c.id))}">Time in ${escapeHtml(cEn)}, ${escapeHtml(cCountry)}</a></li>`;
        })
        .join('\n      ')}
    </ul>
  </section>`
      : ''
  }
</article>`;
}

function buildBlogIndexBodyHtml(): string {
  return `
<section>
  <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>Blog</span></nav>
  <h1>${escapeHtml(EN_ROUTE_SEO.blog.h1)}</h1>
  <p>${escapeHtml(EN_ROUTE_SEO.blog.description)}</p>
  <div>
    ${BLOG_POSTS.map((post) => {
      const enPost = post.translations.en;
      const cat = post.categoryName.en;
      return `<article>
      <h2><a href="${escapeHtml(getBlogPostPath(post.slug))}">${escapeHtml(enPost.title)}</a></h2>
      <p><span>${escapeHtml(cat)}</span> · <span>${escapeHtml(post.publishedAt)}</span> · <span>${escapeHtml(enPost.readTime)}</span></p>
      <p>${escapeHtml(enPost.excerpt)}</p>
    </article>`;
    }).join('\n    ')}
  </div>
</section>`;
}

function buildBlogPostBodyHtml(post: BlogPost): string {
  const enPost = post.translations.en;
  const related = getRelatedBlogPosts(post, 3);
  const targetCity = post.targetCityId
    ? CITIES_DATABASE.find((c) => c.id === post.targetCityId)
    : undefined;
  const targetCityEn = targetCity ? getTranslatedCity(targetCity, 'en') : null;

  return `
<article>
  <nav aria-label="Breadcrumb">
    <a href="/">Home</a> &rsaquo; <a href="${TAB_TO_PATH.blog}">Blog</a> &rsaquo; <span>${escapeHtml(post.categoryName.en)}</span>
  </nav>
  <h1>${escapeHtml(enPost.title)}</h1>
  <p>By ${escapeHtml(post.author.name.en)} (${escapeHtml(post.author.role.en)}) · Published ${escapeHtml(post.publishedAt)} · ${escapeHtml(enPost.readTime)}</p>
  ${enPost.featuredSnippet ? `<aside><strong>Key Takeaway:</strong> ${escapeHtml(enPost.featuredSnippet)}</aside>` : ''}
  <div>${enPost.contentHtml}</div>
  <section>
    <h2>Explore Time 941 Tools</h2>
    <ul>
      ${targetCity && targetCityEn ? `<li><a href="${escapeHtml(getCityPath(targetCity.id))}">Current Local Time in ${escapeHtml(targetCityEn)}</a></li>` : ''}
      <li><a href="${TAB_TO_PATH['world-clock']}">World Clock</a></li>
      <li><a href="${TAB_TO_PATH.compare}">Meeting Planner</a></li>
      <li><a href="${TAB_TO_PATH['tz-converter']}">Time Zone Converter</a></li>
      <li><a href="${TAB_TO_PATH.dst}">Daylight Saving Time Tracker</a></li>
    </ul>
  </section>
  <section>
    <h2>Related Articles</h2>
    <ul>
      ${related
        .map(
          (rel) =>
            `<li><a href="${escapeHtml(getBlogPostPath(rel.slug))}">${escapeHtml(rel.translations.en.title)}</a></li>`
        )
        .join('\n      ')}
    </ul>
  </section>
</article>`;
}

function buildInstitutionalBodyHtml(tab: Extract<TabType, 'about' | 'privacy' | 'terms' | 'contact'>): string {
  const meta = EN_ROUTE_SEO[tab];
  return `
<article>
  <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>${escapeHtml(meta.h1)}</span></nav>
  <h1>${escapeHtml(meta.h1)}</h1>
  <p>${escapeHtml(meta.description)}</p>
  <p>For inquiries, editorial corrections, or support, contact <a href="mailto:support@time941.com">support@time941.com</a>.</p>
</article>`;
}

function renderSitemapXml(entries: SitemapEntry[]): string {
  const urlsXml = entries
    .map(
      (e) => `  <url>
    <loc>${escapeHtml(e.loc)}</loc>
    <lastmod>${escapeHtml(e.lastmod)}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

function formatHour12(totalMins: number): { text: string; dayShift: number } {
  const dayShift = Math.floor(totalMins / 1440);
  const norm = ((totalMins % 1440) + 1440) % 1440;
  const h = Math.floor(norm / 60);
  const m = norm % 60;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return { text: `${h12}:${m.toString().padStart(2, '0')} ${period}`, dayShift };
}

function getEffectiveTzOffset(tz: TimezoneAbbrev, now: Date): number {
  if (typeof tz.fixedOffsetMinutes === 'number') return tz.fixedOffsetMinutes;
  return getOffsetMinutesForTimezone(tz.iana, now);
}

function formatDiffHoursLabel(diffMinutes: number): string {
  if (diffMinutes === 0) return 'Same time (0h)';
  const sign = diffMinutes > 0 ? '+' : '-';
  const abs = Math.abs(diffMinutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m > 0 ? `${sign}${h}h ${m}m` : `${sign}${h}h`;
}

function buildTzPairBodyHtml(fromTz: TimezoneAbbrev, toTz: TimezoneAbbrev, diffMinutes: number): string {
  const now = new Date();
  const fromOffset = formatOffsetMinutes(getEffectiveTzOffset(fromTz, now));
  const toOffset = formatOffsetMinutes(getEffectiveTzOffset(toTz, now));
  const diffLabel = formatDiffHoursLabel(diffMinutes);
  const rowsHtml = Array.from({ length: 24 }, (_, hour) => {
    const f = formatHour12(hour * 60);
    const t = formatHour12(hour * 60 + diffMinutes);
    const toHour = Math.floor((((hour * 60 + diffMinutes) % 1440) + 1440) % 1440 / 60);
    const overlap = hour >= 9 && hour < 18 && toHour >= 9 && toHour < 18;
    const shiftNote = t.dayShift > 0 ? ' (+1d)' : t.dayShift < 0 ? ' (-1d)' : '';
    return `<tr><td>${escapeHtml(f.text)}</td><td>${escapeHtml(t.text)}${shiftNote}</td><td>${overlap ? 'Business hours overlap' : '—'}</td></tr>`;
  }).join('\n      ');

  const relatedLinks = PSEO_TZ_PAIRS.filter(
    (p) => (p.from === fromTz.id || p.to === toTz.id) && !(p.from === fromTz.id && p.to === toTz.id)
  )
    .slice(0, 8)
    .map(
      (p) =>
        `<li><a href="${escapeHtml(getTzPairPath(p.from, p.to))}">${escapeHtml(p.from.toUpperCase())} to ${escapeHtml(p.to.toUpperCase())} Converter</a></li>`
    )
    .join('\n      ');

  return `
<article>
  <nav aria-label="Breadcrumb">
    <a href="/">Home</a> &rsaquo; <a href="${TAB_TO_PATH['tz-converter']}">Time Zone Converter</a> &rsaquo; <span>${escapeHtml(fromTz.abbr)} to ${escapeHtml(toTz.abbr)}</span>
  </nav>
  <h1>${escapeHtml(fromTz.abbr)} to ${escapeHtml(toTz.abbr)} Time Zone Converter</h1>
  <p>Convert ${escapeHtml(fromTz.nameEn)} (${escapeHtml(fromOffset)}) to ${escapeHtml(toTz.nameEn)} (${escapeHtml(toOffset)}). Current time difference: ${escapeHtml(diffLabel)}.</p>
  <section>
    <h2>24-Hour ${escapeHtml(fromTz.abbr)} to ${escapeHtml(toTz.abbr)} Conversion Table</h2>
    <table>
      <thead>
        <tr><th>${escapeHtml(fromTz.abbr)}</th><th>${escapeHtml(toTz.abbr)}</th><th>Meeting Window</th></tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>
  </section>
  <section>
    <h2>Frequently Asked Questions</h2>
    <details open>
      <summary><strong>What is the time difference between ${escapeHtml(fromTz.abbr)} and ${escapeHtml(toTz.abbr)}?</strong></summary>
      <p>${escapeHtml(toTz.abbr)} (${escapeHtml(toOffset)}) is ${escapeHtml(diffLabel)} compared to ${escapeHtml(fromTz.abbr)} (${escapeHtml(fromOffset)}).</p>
    </details>
    <details open>
      <summary><strong>Does ${escapeHtml(fromTz.abbr)} to ${escapeHtml(toTz.abbr)} adjust for Daylight Saving Time?</strong></summary>
      <p>Yes. Time 941 automatically tracks IANA Daylight Saving Time transitions for ${escapeHtml(fromTz.iana)} and ${escapeHtml(toTz.iana)}.</p>
    </details>
    <details open>
      <summary><strong>What are the best meeting hours between ${escapeHtml(fromTz.abbr)} and ${escapeHtml(toTz.abbr)}?</strong></summary>
      <p>Look for rows marked "Business hours overlap" in the 24-hour conversion table above, where both zones fall between 9:00 AM and 6:00 PM.</p>
    </details>
  </section>
  <section>
    <h2>Related Time Zone Conversions</h2>
    <ul>
      ${relatedLinks}
      <li><a href="${TAB_TO_PATH['tz-converter']}">Open Interactive Time Zone Converter</a></li>
      <li><a href="${TAB_TO_PATH.compare}">Open Meeting Planner</a></li>
    </ul>
  </section>
</article>`;
}

function buildCityDiffPairBodyHtml(cityA: City, cityB: City, diffMinutes: number): string {
  const nameA = getTranslatedCity(cityA, 'en');
  const nameB = getTranslatedCity(cityB, 'en');
  const countryA = getTranslatedCountry(cityA.countryCode, 'en-US', cityA.country);
  const countryB = getTranslatedCountry(cityB.countryCode, 'en-US', cityB.country);
  const dstA = getCityDstStatus(cityA.timezone);
  const dstB = getCityDstStatus(cityB.timezone);
  const diffLabel = formatDiffHoursLabel(diffMinutes);
  const distanceKm = haversineDistanceKm(cityA.lat, cityA.lng, cityB.lat, cityB.lng);
  const distanceMiles = Math.round(distanceKm * 0.621371);
  const flight = estimateFlightDuration(distanceKm);

  const rowsHtml = Array.from({ length: 24 }, (_, hour) => {
    const a = formatHour12(hour * 60);
    const b = formatHour12(hour * 60 + diffMinutes);
    const bHour = Math.floor((((hour * 60 + diffMinutes) % 1440) + 1440) % 1440 / 60);
    const overlap = hour >= 9 && hour < 18 && bHour >= 9 && bHour < 18;
    const shiftNote = b.dayShift > 0 ? ' (+1d)' : b.dayShift < 0 ? ' (-1d)' : '';
    return `<tr><td>${escapeHtml(a.text)}</td><td>${escapeHtml(b.text)}${shiftNote}</td><td>${overlap ? 'Business overlap' : '—'}</td></tr>`;
  }).join('\n      ');

  const relatedLinks = PSEO_CITY_DIFF_PAIRS.filter(
    (p) => (p.a === cityA.id || p.b === cityB.id) && !(p.a === cityA.id && p.b === cityB.id)
  )
    .slice(0, 6)
    .map((p) => {
      const c1 = CITIES_DATABASE.find((c) => c.id === p.a);
      const c2 = CITIES_DATABASE.find((c) => c.id === p.b);
      const n1 = c1 ? getTranslatedCity(c1, 'en') : p.a;
      const n2 = c2 ? getTranslatedCity(c2, 'en') : p.b;
      return `<li><a href="${escapeHtml(getCityDiffPairPath(p.a, p.b))}">${escapeHtml(n1)} &amp; ${escapeHtml(n2)} Time Difference</a></li>`;
    })
    .join('\n      ');

  return `
<article>
  <nav aria-label="Breadcrumb">
    <a href="/">Home</a> &rsaquo; <a href="${TAB_TO_PATH['city-diff']}">Time Difference</a> &rsaquo; <span>${escapeHtml(nameA)} &amp; ${escapeHtml(nameB)}</span>
  </nav>
  <h1>Time Difference Between ${escapeHtml(nameA)} and ${escapeHtml(nameB)}</h1>
  <p>${escapeHtml(nameA)}, ${escapeHtml(countryA)} (${escapeHtml(dstA.utcOffsetString)}) vs ${escapeHtml(nameB)}, ${escapeHtml(countryB)} (${escapeHtml(dstB.utcOffsetString)}): ${escapeHtml(diffLabel)}. Direct distance: ${distanceKm.toLocaleString('en-US')} km (${distanceMiles.toLocaleString('en-US')} mi), estimated flight ${flight.hours}h ${flight.minutes}m.</p>
  <section>
    <h2>24-Hour Comparison: ${escapeHtml(nameA)} vs ${escapeHtml(nameB)}</h2>
    <table>
      <thead>
        <tr><th>${escapeHtml(nameA)}</th><th>${escapeHtml(nameB)}</th><th>Overlap</th></tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>
  </section>
  <section>
    <h2>Frequently Asked Questions</h2>
    <details open>
      <summary><strong>What is the time difference between ${escapeHtml(nameA)} and ${escapeHtml(nameB)}?</strong></summary>
      <p>${escapeHtml(nameB)} (${escapeHtml(dstB.utcOffsetString)}) is ${escapeHtml(diffLabel)} relative to ${escapeHtml(nameA)} (${escapeHtml(dstA.utcOffsetString)}).</p>
    </details>
    <details open>
      <summary><strong>How far apart are ${escapeHtml(nameA)} and ${escapeHtml(nameB)}?</strong></summary>
      <p>The great-circle distance between ${escapeHtml(nameA)} and ${escapeHtml(nameB)} is ${distanceKm.toLocaleString('en-US')} km (${distanceMiles.toLocaleString('en-US')} miles), with an estimated direct flight time of ${flight.hours}h ${flight.minutes}m.</p>
    </details>
    <details open>
      <summary><strong>How do I schedule a meeting between ${escapeHtml(nameA)} and ${escapeHtml(nameB)}?</strong></summary>
      <p>Use the overlapping business hours in the table above or open the interactive Time 941 Meeting Planner.</p>
    </details>
  </section>
  <section>
    <h2>Explore Cities &amp; Related Comparisons</h2>
    <ul>
      <li><a href="${escapeHtml(getCityPath(cityA.id))}">Current Local Time in ${escapeHtml(nameA)}</a></li>
      <li><a href="${escapeHtml(getCityPath(cityB.id))}">Current Local Time in ${escapeHtml(nameB)}</a></li>
      <li><a href="${TAB_TO_PATH.compare}">Open Meeting Planner</a></li>
      ${relatedLinks}
    </ul>
  </section>
</article>`;
}

export async function runPrerender(rootDir: string): Promise<void> {
  const distDir = path.join(rootDir, 'dist');
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built template at ${templatePath}`);
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf8');
  const today = getBuildDateIso();

  const sitemapEntries: SitemapEntry[] = [];
  const writtenPaths = new Set<string>();

  const registerRoute = (
    routePath: string,
    html: string,
    sitemapMeta: Omit<SitemapEntry, 'loc'>
  ) => {
    const canonicalUrl = toCanonicalUrl(routePath);
    if (writtenPaths.has(canonicalUrl)) {
      throw new Error(`Duplicate route generated: ${canonicalUrl}`);
    }
    validatePrerenderedHtml(canonicalUrl, html);
    writtenPaths.add(canonicalUrl);
    writeRouteHtml(distDir, routePath, html);
    sitemapEntries.push({ loc: canonicalUrl, ...sitemapMeta });
  };

  // 1. Home
  const homeUrl = toCanonicalUrl('/');
  const homeHtml = renderShellPage(templateHtml, {
    title: EN_ROUTE_SEO.home.title,
    description: EN_ROUTE_SEO.home.description,
    canonicalUrl: homeUrl,
    jsonLdGraph: [
      WEBSITE_NODE,
      ORG_NODE,
      {
        '@type': 'WebApplication',
        name: 'Time 941',
        url: homeUrl,
        description: EN_ROUTE_SEO.home.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      }
    ],
    bodyHtml: buildHomeBodyHtml()
  });
  registerRoute('/', homeHtml, { lastmod: today, changefreq: 'daily', priority: '1.0' });

  // 2. 14 Tool pages
  for (const tab of TOOL_TABS) {
    const routePath = TAB_TO_PATH[tab];
    const canonicalUrl = toCanonicalUrl(routePath);
    const meta = EN_ROUTE_SEO[tab];
    const guide = TOOL_GUIDES[tab as ToolGuideId]?.en;

    const graph: unknown[] = [
      {
        '@type': 'WebApplication',
        name: meta.h1,
        url: canonicalUrl,
        description: meta.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` }
      },
      makeBreadcrumb([
        { name: 'Home', url: homeUrl },
        { name: meta.h1, url: canonicalUrl }
      ])
    ];

    if (guide?.faqs?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a }
        }))
      });
    }

    const html = renderShellPage(templateHtml, {
      title: meta.title,
      description: meta.description,
      canonicalUrl,
      jsonLdGraph: graph,
      bodyHtml: buildToolBodyHtml(tab)
    });
    registerRoute(routePath, html, { lastmod: today, changefreq: 'weekly', priority: '0.9' });
  }

  // 3. Blog index
  const blogUrl = toCanonicalUrl(TAB_TO_PATH.blog);
  const blogIndexHtml = renderShellPage(templateHtml, {
    title: EN_ROUTE_SEO.blog.title,
    description: EN_ROUTE_SEO.blog.description,
    canonicalUrl: blogUrl,
    jsonLdGraph: [
      {
        '@type': 'CollectionPage',
        name: EN_ROUTE_SEO.blog.h1,
        url: blogUrl,
        description: EN_ROUTE_SEO.blog.description
      },
      {
        '@type': 'ItemList',
        itemListElement: BLOG_POSTS.map((post, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: toCanonicalUrl(getBlogPostPath(post.slug)),
          name: post.translations.en.title
        }))
      },
      makeBreadcrumb([
        { name: 'Home', url: homeUrl },
        { name: 'Blog', url: blogUrl }
      ])
    ],
    bodyHtml: buildBlogIndexBodyHtml()
  });
  registerRoute(TAB_TO_PATH.blog, blogIndexHtml, {
    lastmod: today,
    changefreq: 'weekly',
    priority: '0.8'
  });

  // 4. 10 Blog articles
  for (const post of BLOG_POSTS) {
    const enPost = post.translations.en;
    const routePath = getBlogPostPath(post.slug);
    const canonicalUrl = toCanonicalUrl(routePath);
    const title = `${enPost.title} — Time 941 Blog`;
    const description = enPost.excerpt || enPost.featuredSnippet;

    const html = renderShellPage(templateHtml, {
      title,
      description,
      canonicalUrl,
      ogType: 'article',
      jsonLdGraph: [
        {
          '@type': 'Article',
          headline: enPost.title,
          description,
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          inLanguage: 'en',
          author: {
            '@type': 'Person',
            name: post.author.name.en
          },
          publisher: ORG_NODE,
          image: `${SITE_ORIGIN}/og-941.png`,
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
          keywords: post.seoKeywords.join(', ')
        },
        makeBreadcrumb([
          { name: 'Home', url: homeUrl },
          { name: 'Blog', url: blogUrl },
          { name: enPost.title, url: canonicalUrl }
        ])
      ],
      bodyHtml: buildBlogPostBodyHtml(post)
    });
    registerRoute(routePath, html, {
      lastmod: post.publishedAt,
      changefreq: 'monthly',
      priority: '0.8'
    });
  }

  // 5. 173 City pages
  const worldClockUrl = toCanonicalUrl(TAB_TO_PATH['world-clock']);
  for (const city of CITIES_DATABASE) {
    const cityEn = getTranslatedCity(city, 'en');
    const countryEn = getTranslatedCountry(city.countryCode, 'en-US', city.country);
    const regionEn = getTranslatedRegion(city.region, 'en');
    const dst = getCityDstStatus(city.timezone);
    const nextDstText = formatNextDstSentence(city.timezone);
    const coords = formatCoordinates(city.lat, city.lng).cardinal;
    const airport = getCityAirport(city);
    const hasAirport = airport.iata && airport.iata !== '—';

    const routePath = getCityPath(city.id);
    const canonicalUrl = toCanonicalUrl(routePath);
    const title = buildCityTitle(cityEn, countryEn, city.timezone);
    const description = `Check the exact current local time in ${cityEn}, ${countryEn}. View ${city.timezone} (${dst.utcOffsetString}) UTC offset, Daylight Saving Time status, sunrise, sunset, and compare time zones on Time 941.`;

    const dstAnswer = dst.hasDst
      ? (dst.isDstActive
          ? `${cityEn} observes Daylight Saving Time and is currently on DST (${dst.utcOffsetString}).`
          : `${cityEn} observes Daylight Saving Time and is currently on Standard Time (${dst.utcOffsetString}).`) + nextDstText
      : `${cityEn} does not observe Daylight Saving Time and remains on ${dst.utcOffsetString} year-round.`;

    const geoQuestion = hasAirport
      ? `What are the geographic coordinates and main airport code for ${cityEn}?`
      : `What are the geographic coordinates for ${cityEn}?`;
    const geoAnswer = hasAirport
      ? `${cityEn} is located at ${coords} in ${regionEn}, with primary IATA airport code ${airport.iata}.`
      : `${cityEn} is located at ${coords} in ${regionEn}.`;

    const html = renderShellPage(templateHtml, {
      title,
      description,
      canonicalUrl,
      jsonLdGraph: [
        {
          '@type': 'WebPage',
          name: title,
          url: canonicalUrl,
          description,
          about: {
            '@type': 'City',
            name: cityEn,
            geo: {
              '@type': 'GeoCoordinates',
              latitude: city.lat,
              longitude: city.lng
            },
            containedInPlace: {
              '@type': 'Country',
              name: countryEn
            }
          }
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: `What time zone is ${cityEn} in?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${cityEn}, ${countryEn} uses the ${city.timezone} time zone (currently ${dst.utcOffsetString}).`
              }
            },
            {
              '@type': 'Question',
              name: `Does ${cityEn} observe Daylight Saving Time?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: dstAnswer
              }
            },
            {
              '@type': 'Question',
              name: geoQuestion,
              acceptedAnswer: {
                '@type': 'Answer',
                text: geoAnswer
              }
            }
          ]
        },
        makeBreadcrumb([
          { name: 'Home', url: homeUrl },
          { name: 'World Clock', url: worldClockUrl },
          { name: `${cityEn}, ${countryEn}`, url: canonicalUrl }
        ])
      ],
      bodyHtml: buildCityBodyHtml(city, cityEn, countryEn, regionEn)
    });
    registerRoute(routePath, html, {
      lastmod: today,
      changefreq: 'daily',
      priority: '0.7'
    });
  }

  // 6. 4 Institutional pages
  for (const tab of INSTITUTIONAL_TABS) {
    const routePath = TAB_TO_PATH[tab];
    const canonicalUrl = toCanonicalUrl(routePath);
    const meta = EN_ROUTE_SEO[tab];
    const pageType =
      tab === 'about' ? 'AboutPage' : tab === 'contact' ? 'ContactPage' : 'WebPage';

    const html = renderShellPage(templateHtml, {
      title: meta.title,
      description: meta.description,
      canonicalUrl,
      jsonLdGraph: [
        {
          '@type': pageType,
          name: meta.h1,
          url: canonicalUrl,
          description: meta.description,
          publisher: { '@id': `${SITE_ORIGIN}/#organization` }
        },
        makeBreadcrumb([
          { name: 'Home', url: homeUrl },
          { name: meta.h1, url: canonicalUrl }
        ])
      ],
      bodyHtml: buildInstitutionalBodyHtml(tab)
    });
    registerRoute(routePath, html, {
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.4'
    });
  }

  // 7. 36 pSEO Time Zone Converter Pair pages (/converter/<from>-to-<to>/)
  const tzMap = new Map(TIMEZONE_ABBREVS.map((t) => [t.id, t]));
  const tzConverterUrl = toCanonicalUrl(TAB_TO_PATH['tz-converter']);
  const buildNow = new Date();

  for (const pair of PSEO_TZ_PAIRS) {
    const fromTz = tzMap.get(pair.from);
    const toTz = tzMap.get(pair.to);
    if (!fromTz || !toTz) {
      throw new Error(`[SEO Prerender] Unknown timezone in PSEO_TZ_PAIRS: ${pair.from} -> ${pair.to}`);
    }
    const diffMinutes = getEffectiveTzOffset(toTz, buildNow) - getEffectiveTzOffset(fromTz, buildNow);
    const diffLabel = formatDiffHoursLabel(diffMinutes);
    const routePath = getTzPairPath(fromTz.id, toTz.id);
    const canonicalUrl = toCanonicalUrl(routePath);
    const fullTitle = `${fromTz.abbr} to ${toTz.abbr} Converter — Convert ${fromTz.nameEn} to ${toTz.nameEn} | Time 941`;
    const title = fullTitle.length <= 68 ? fullTitle : `${fromTz.abbr} to ${toTz.abbr} Time Zone Converter — Time 941`;
    const description = `Convert ${fromTz.abbr} (${fromTz.nameEn}) to ${toTz.abbr} (${toTz.nameEn}) instantly. Current difference: ${diffLabel}, with 24-hour conversion table and automatic DST adjustment.`;

    const html = renderShellPage(templateHtml, {
      title,
      description,
      canonicalUrl,
      jsonLdGraph: [
        {
          '@type': 'WebApplication',
          name: `${fromTz.abbr} to ${toTz.abbr} Time Zone Converter`,
          url: canonicalUrl,
          description,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` }
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: `What is the time difference between ${fromTz.abbr} and ${toTz.abbr}?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${toTz.abbr} is ${diffLabel} compared to ${fromTz.abbr}.`
              }
            },
            {
              '@type': 'Question',
              name: `Does ${fromTz.abbr} to ${toTz.abbr} adjust for Daylight Saving Time?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `Yes. Time 941 automatically tracks IANA Daylight Saving Time transitions for ${fromTz.iana} and ${toTz.iana}.`
              }
            },
            {
              '@type': 'Question',
              name: `What are the best meeting hours between ${fromTz.abbr} and ${toTz.abbr}?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `Best meeting windows occur when both ${fromTz.abbr} and ${toTz.abbr} fall between 9:00 AM and 6:00 PM in the 24-hour conversion table.`
              }
            }
          ]
        },
        makeBreadcrumb([
          { name: 'Home', url: homeUrl },
          { name: 'Time Zone Converter', url: tzConverterUrl },
          { name: `${fromTz.abbr} to ${toTz.abbr}`, url: canonicalUrl }
        ])
      ],
      bodyHtml: buildTzPairBodyHtml(fromTz, toTz, diffMinutes)
    });
    registerRoute(routePath, html, {
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.85'
    });
  }

  // 8. 30 pSEO City-to-City Time Difference Pair pages (/time-difference/<a>-and-<b>/)
  const cityMap = new Map(CITIES_DATABASE.map((c) => [c.id, c]));
  const cityDiffUrl = toCanonicalUrl(TAB_TO_PATH['city-diff']);

  for (const pair of PSEO_CITY_DIFF_PAIRS) {
    const cityA = cityMap.get(pair.a);
    const cityB = cityMap.get(pair.b);
    if (!cityA || !cityB) {
      throw new Error(`[SEO Prerender] Unknown city in PSEO_CITY_DIFF_PAIRS: ${pair.a} & ${pair.b}`);
    }
    const nameA = getTranslatedCity(cityA, 'en');
    const nameB = getTranslatedCity(cityB, 'en');
    const diffMinutes =
      getOffsetMinutesForTimezone(cityB.timezone, buildNow) -
      getOffsetMinutesForTimezone(cityA.timezone, buildNow);
    const diffLabel = formatDiffHoursLabel(diffMinutes);
    const distanceKm = haversineDistanceKm(cityA.lat, cityA.lng, cityB.lat, cityB.lng);
    const distanceMiles = Math.round(distanceKm * 0.621371);
    const flight = estimateFlightDuration(distanceKm);
    const routePath = getCityDiffPairPath(cityA.id, cityB.id);
    const canonicalUrl = toCanonicalUrl(routePath);
    const title = `Time Difference Between ${nameA} and ${nameB} (${diffLabel}) | Time 941`;
    const description = `Compare ${nameA} and ${nameB} time difference (${diffLabel}), view a 24-hour overlap table, great-circle distance (${distanceKm.toLocaleString('en-US')} km), and estimated flight duration.`;

    const html = renderShellPage(templateHtml, {
      title,
      description,
      canonicalUrl,
      jsonLdGraph: [
        {
          '@type': 'WebApplication',
          name: `Time Difference Between ${nameA} and ${nameB}`,
          url: canonicalUrl,
          description,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` }
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: `What is the time difference between ${nameA} and ${nameB}?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${nameB} is ${diffLabel} relative to ${nameA}.`
              }
            },
            {
              '@type': 'Question',
              name: `How far apart are ${nameA} and ${nameB}?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${nameA} and ${nameB} are ${distanceKm.toLocaleString('en-US')} km (${distanceMiles.toLocaleString('en-US')} mi) apart, with an estimated flight time of ${flight.hours}h ${flight.minutes}m.`
              }
            },
            {
              '@type': 'Question',
              name: `How do I schedule a meeting between ${nameA} and ${nameB}?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `Use the overlapping 9:00 AM–6:00 PM hours in the 24-hour comparison table or the Time 941 Meeting Planner.`
              }
            }
          ]
        },
        makeBreadcrumb([
          { name: 'Home', url: homeUrl },
          { name: 'Time Difference', url: cityDiffUrl },
          { name: `${nameA} & ${nameB}`, url: canonicalUrl }
        ])
      ],
      bodyHtml: buildCityDiffPairBodyHtml(cityA, cityB, diffMinutes)
    });
    registerRoute(routePath, html, {
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.85'
    });
  }

  // 9. GitHub Pages 404 SPA fallback (noindex + no canonical to prevent soft-404 indexing)
  const notFoundHtml = homeHtml
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, '')
    .replace(/<\/head>/i, '  <meta name="robots" content="noindex, follow" />\n  </head>');
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  // 8. Write sitemap.xml to both dist/ and public/
  const sitemapXml = renderSitemapXml(sitemapEntries);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

  console.log(
    `[SEO Prerender] Generated ${writtenPaths.size} HTML routes + 404.html + ${sitemapEntries.length} sitemap URLs.`
  );
}
