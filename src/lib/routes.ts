import type { City } from '../data/cities';
import type { BlogPost } from '../data/blogPosts';

export const SITE_ORIGIN = 'https://time941.com';

export type TabType =
  | 'home'
  | 'world-clock'
  | 'compare'
  | 'tz-map'
  | 'tz-converter'
  | 'city-diff'
  | 'dst'
  | 'unix'
  | 'date-calc'
  | 'calendar'
  | 'age'
  | 'sun-moon'
  | 'stopwatch'
  | 'timer'
  | 'alarm'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'contact'
  | 'blog';

export const TAB_TO_PATH: Record<TabType, string> = {
  home: '/',
  'world-clock': '/world-clock/',
  compare: '/meeting-planner/',
  'tz-map': '/time-zone-map/',
  'tz-converter': '/time-zone-converter/',
  'city-diff': '/time-difference/',
  dst: '/dst/',
  unix: '/unix-timestamp/',
  'date-calc': '/date-calculator/',
  calendar: '/calendar/',
  age: '/age-calculator/',
  'sun-moon': '/sun-moon/',
  stopwatch: '/stopwatch/',
  timer: '/timer/',
  alarm: '/alarm/',
  blog: '/blog/',
  about: '/about/',
  privacy: '/privacy/',
  terms: '/terms/',
  contact: '/contact/'
};

export const SEGMENT_TO_TAB: Record<string, TabType> = {
  'world-clock': 'world-clock',
  'reloj-mundial': 'world-clock',
  'meeting-planner': 'compare',
  compare: 'compare',
  comparador: 'compare',
  'time-zone-map': 'tz-map',
  'tz-map': 'tz-map',
  'mapa-husos': 'tz-map',
  'time-zone-converter': 'tz-converter',
  'tz-converter': 'tz-converter',
  converter: 'tz-converter',
  convertidor: 'tz-converter',
  'time-difference': 'city-diff',
  'diferencia-horaria': 'city-diff',
  'city-diff': 'city-diff',
  dst: 'dst',
  'cambio-de-hora': 'dst',
  'unix-timestamp': 'unix',
  unix: 'unix',
  epoch: 'unix',
  timestamp: 'unix',
  'date-calculator': 'date-calc',
  'calculadora-fechas': 'date-calc',
  'business-days': 'date-calc',
  calendar: 'calendar',
  calendario: 'calendar',
  holidays: 'calendar',
  feriados: 'calendar',
  'age-calculator': 'age',
  edad: 'age',
  'sun-moon': 'sun-moon',
  amanecer: 'sun-moon',
  astronomy: 'sun-moon',
  stopwatch: 'stopwatch',
  cronometro: 'stopwatch',
  timer: 'timer',
  temporizador: 'timer',
  alarm: 'alarm',
  alarma: 'alarm',
  about: 'about',
  'acerca-de': 'about',
  'sobre-nosotros': 'about',
  privacy: 'privacy',
  privacidad: 'privacy',
  terms: 'terms',
  terminos: 'terms',
  contact: 'contact',
  contacto: 'contact',
  blog: 'blog'
};

export const TOOL_TABS: Exclude<
  TabType,
  'home' | 'blog' | 'about' | 'privacy' | 'terms' | 'contact'
>[] = [
  'world-clock',
  'compare',
  'tz-map',
  'tz-converter',
  'city-diff',
  'dst',
  'unix',
  'date-calc',
  'calendar',
  'age',
  'sun-moon',
  'stopwatch',
  'timer',
  'alarm'
];

export const INSTITUTIONAL_TABS: Extract<TabType, 'about' | 'privacy' | 'terms' | 'contact'>[] = [
  'about',
  'privacy',
  'terms',
  'contact'
];

export function getCityPath(cityId: string): string {
  return `/time/${cityId}/`;
}

export function getBlogPostPath(slug: string): string {
  return `/blog/${slug}/`;
}

export function toCanonicalUrl(path: string): string {
  let clean = (path || '/').trim();
  if (!clean.startsWith('/')) clean = `/${clean}`;
  if (!clean.endsWith('/')) clean = `${clean}/`;
  return `${SITE_ORIGIN}${clean}`;
}

export function isModifiedClick(e: {
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  button: number;
}): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}

export interface ParsedRoute {
  tab: TabType;
  blogSlug: string | null;
  city: City | null;
  isSpecificCity: boolean;
  canonicalPath: string;
  needsReplace: boolean;
  migratedSearch: string;
}

function findCityBySegment(segment: string, cities: City[]): City | null {
  const cleanSlug = segment.replace(/^hora-en-/, '').replace(/^time-in-/, '');
  return (
    cities.find(
      (c) =>
        c.id === segment ||
        c.id === cleanSlug ||
        c.seoSlug === segment ||
        c.seoSlug === `hora-en-${cleanSlug}`
    ) || null
  );
}

export function parseRoute(
  pathname: string,
  hash: string,
  search: string,
  cities: City[],
  resolveBlogPost: (slug: string) => BlogPost | undefined
): ParsedRoute {
  const rawPathname = pathname || '/';
  const trimmedPath = rawPathname.replace(/^\/+|\/+$/g, '');
  const rawHashWithQuery = (hash || '').replace(/^#\/?/, '').trim();

  // Legacy hash URL migration when pathname is root
  if (!trimmedPath && rawHashWithQuery) {
    const qIdx = rawHashWithQuery.indexOf('?');
    const hashSeg = (qIdx === -1 ? rawHashWithQuery : rawHashWithQuery.slice(0, qIdx)).replace(
      /^\/+|\/+$/g,
      ''
    );
    const hashQuery = qIdx === -1 ? '' : rawHashWithQuery.slice(qIdx);
    const migratedSearch = search || hashQuery;

    const resolved = parseNormalizedSegments(hashSeg, cities, resolveBlogPost);
    return {
      ...resolved,
      needsReplace: true,
      migratedSearch
    };
  }

  const resolved = parseNormalizedSegments(trimmedPath, cities, resolveBlogPost);
  const hasHash = Boolean(rawHashWithQuery);
  return {
    ...resolved,
    needsReplace: resolved.needsReplace || rawPathname !== resolved.canonicalPath || hasHash,
    migratedSearch: search || ''
  };
}

function parseNormalizedSegments(
  trimmed: string,
  cities: City[],
  resolveBlogPost: (slug: string) => BlogPost | undefined
): Omit<ParsedRoute, 'migratedSearch'> {
  if (!trimmed) {
    return {
      tab: 'home',
      blogSlug: null,
      city: null,
      isSpecificCity: false,
      canonicalPath: '/',
      needsReplace: false
    };
  }

  if (trimmed === 'blog') {
    return {
      tab: 'blog',
      blogSlug: null,
      city: null,
      isSpecificCity: false,
      canonicalPath: '/blog/',
      needsReplace: false
    };
  }

  if (trimmed.startsWith('blog/')) {
    const rawSlug = trimmed.slice('blog/'.length).trim();
    if (!rawSlug) {
      return {
        tab: 'blog',
        blogSlug: null,
        city: null,
        isSpecificCity: false,
        canonicalPath: '/blog/',
        needsReplace: true
      };
    }
    const post = resolveBlogPost(rawSlug);
    const canonicalSlug = post ? post.slug : rawSlug;
    return {
      tab: 'blog',
      blogSlug: canonicalSlug,
      city: null,
      isSpecificCity: false,
      canonicalPath: getBlogPostPath(canonicalSlug),
      needsReplace: canonicalSlug !== rawSlug
    };
  }

  if (trimmed.startsWith('time/')) {
    const citySeg = trimmed.slice('time/'.length).trim();
    const matched = citySeg ? findCityBySegment(citySeg, cities) : null;
    if (matched) {
      return {
        tab: 'home',
        blogSlug: null,
        city: matched,
        isSpecificCity: true,
        canonicalPath: getCityPath(matched.id),
        needsReplace: citySeg !== matched.id
      };
    }
  }

  if (SEGMENT_TO_TAB[trimmed]) {
    const tab = SEGMENT_TO_TAB[trimmed];
    return {
      tab,
      blogSlug: null,
      city: null,
      isSpecificCity: false,
      canonicalPath: TAB_TO_PATH[tab],
      needsReplace: `/${trimmed}/` !== TAB_TO_PATH[tab]
    };
  }

  const matchedCity = findCityBySegment(trimmed, cities);
  if (matchedCity) {
    return {
      tab: 'home',
      blogSlug: null,
      city: matchedCity,
      isSpecificCity: true,
      canonicalPath: getCityPath(matchedCity.id),
      needsReplace: true
    };
  }

  return {
    tab: 'home',
    blogSlug: null,
    city: null,
    isSpecificCity: false,
    canonicalPath: '/',
    needsReplace: true
  };
}
