import fs from 'node:fs';
import path from 'node:path';
import { CITIES_DATABASE, City, getCityAirport } from '../src/data/cities';
import { BLOG_POSTS, BlogPost, getRelatedBlogPosts } from '../src/data/blogPosts';
import { TOOL_GUIDES, ToolGuideId } from '../src/data/toolGuides';
import {
  SITE_ORIGIN,
  TAB_TO_PATH,
  TOOL_TABS,
  INSTITUTIONAL_TABS,
  TabType,
  getCityPath,
  getBlogPostPath,
  toCanonicalUrl
} from '../src/lib/routes';
import { EN_ROUTE_SEO } from '../src/lib/seoMeta';
import { getCityDstStatus, formatCoordinates } from '../src/lib/timeEngine';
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
  <section>
    <h2>More Time 941 Tools</h2>
    <ul>
      ${siblingLinks}
    </ul>
  </section>
</article>`;
}

function buildCityBodyHtml(city: City, cityEn: string, countryEn: string, regionEn: string): string {
  const dst = getCityDstStatus(city.timezone);
  const coords = formatCoordinates(city.lat, city.lng).cardinal;
  const airport = getCityAirport(city);
  const dstSummary = dst.hasDst
    ? dst.isDstActive
      ? `${cityEn} observes Daylight Saving Time and is currently on DST (${dst.currentOffset}).`
      : `${cityEn} observes Daylight Saving Time and is currently on Standard Time (${dst.currentOffset}).`
    : `${cityEn} does not observe Daylight Saving Time and stays on ${dst.currentOffset} year-round.`;

  const sameRegionCities = CITIES_DATABASE.filter(
    (c) => c.id !== city.id && c.region === city.region
  ).slice(0, 8);

  return `
<article>
  <nav aria-label="Breadcrumb">
    <a href="/">Home</a> &rsaquo; <a href="${TAB_TO_PATH['world-clock']}">World Clock</a> &rsaquo; <span>${escapeHtml(cityEn)}, ${escapeHtml(countryEn)}</span>
  </nav>
  <h1>Current Local Time in ${escapeHtml(cityEn)}, ${escapeHtml(countryEn)}</h1>
  <p>Check the exact current local time in ${escapeHtml(cityEn)}, ${escapeHtml(countryEn)} (${escapeHtml(city.timezone)}), live UTC offset, sunrise and sunset telemetry, and Daylight Saving Time status on Time 941.</p>
  <section>
    <h2>Time Zone &amp; Geographic Telemetry</h2>
    <ul>
      <li><strong>IANA Time Zone:</strong> ${escapeHtml(city.timezone)}</li>
      <li><strong>Current UTC Offset:</strong> ${escapeHtml(dst.currentOffset)}</li>
      <li><strong>Daylight Saving Time:</strong> ${escapeHtml(dstSummary)}</li>
      <li><strong>Coordinates:</strong> ${escapeHtml(coords)}</li>
      <li><strong>Region:</strong> ${escapeHtml(regionEn)}</li>
      <li><strong>Main Airport Code:</strong> ${escapeHtml(airport.iata)} (${escapeHtml(airport.name)})</li>
      <li><strong>Population:</strong> ${city.population.toLocaleString('en-US')}</li>
    </ul>
  </section>
  <section>
    <h2>Frequently Asked Questions about Time in ${escapeHtml(cityEn)}</h2>
    <details open>
      <summary><strong>What time zone is ${escapeHtml(cityEn)} in?</strong></summary>
      <p>${escapeHtml(cityEn)}, ${escapeHtml(countryEn)} uses the ${escapeHtml(city.timezone)} time zone (currently ${escapeHtml(dst.currentOffset)}).</p>
    </details>
    <details open>
      <summary><strong>Does ${escapeHtml(cityEn)} observe Daylight Saving Time?</strong></summary>
      <p>${escapeHtml(dstSummary)}</p>
    </details>
    <details open>
      <summary><strong>What are the geographic coordinates and main airport code for ${escapeHtml(cityEn)}?</strong></summary>
      <p>${escapeHtml(cityEn)} is located at ${escapeHtml(coords)} in ${escapeHtml(regionEn)}, and its primary IATA airport code is ${escapeHtml(airport.iata)}.</p>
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
          image: `${SITE_ORIGIN}/favicon-512x512.png`,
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
    const coords = formatCoordinates(city.lat, city.lng).cardinal;
    const airport = getCityAirport(city);

    const routePath = getCityPath(city.id);
    const canonicalUrl = toCanonicalUrl(routePath);
    const title = buildCityTitle(cityEn, countryEn, city.timezone);
    const description = `Check the exact current local time in ${cityEn}, ${countryEn}. View ${city.timezone} UTC offset, Daylight Saving Time status, sunrise, sunset, and compare time zones on Time 941.`;

    const dstAnswer = dst.hasDst
      ? dst.isDstActive
        ? `${cityEn} observes Daylight Saving Time and is currently on DST (${dst.currentOffset}).`
        : `${cityEn} observes Daylight Saving Time and is currently on Standard Time (${dst.currentOffset}).`
      : `${cityEn} does not observe Daylight Saving Time and remains on ${dst.currentOffset} year-round.`;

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
                text: `${cityEn}, ${countryEn} uses the ${city.timezone} time zone (currently ${dst.currentOffset}).`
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
              name: `What are the geographic coordinates and main airport code for ${cityEn}?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${cityEn} is located at ${coords} in ${regionEn}, with primary IATA airport code ${airport.iata}.`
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

  // 7. GitHub Pages 404 SPA fallback
  fs.writeFileSync(path.join(distDir, '404.html'), homeHtml, 'utf8');

  // 8. Write sitemap.xml to both dist/ and public/
  const sitemapXml = renderSitemapXml(sitemapEntries);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

  console.log(
    `[SEO Prerender] Generated ${writtenPaths.size} HTML routes + 404.html + ${sitemapEntries.length} sitemap URLs.`
  );
}
