import { City } from '../data/cities';

export interface TimeState {
  now: Date;
  seconds: number;
  formattedTime: string;
  formattedDate: string;
  utcOffsetString: string;
  isNight: boolean;
  accuracyMs: number;
  latencyMs: number;
}

// Cached Intl.DateTimeFormat instances to avoid re-instantiating on every second tick
const formatterCache = new Map<string, Intl.DateTimeFormat>();

function getCachedFormatter(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${locale}|${options.timeZone ?? ''}|${options.hour ?? ''}|${options.minute ?? ''}|${options.second ?? ''}|${options.hour12 ?? ''}|${options.weekday ?? ''}|${options.year ?? ''}|${options.month ?? ''}|${options.day ?? ''}|${options.timeZoneName ?? ''}`;
  let fmt = formatterCache.get(key);
  if (!fmt) {
    if (formatterCache.size > 400) {
      formatterCache.clear();
    }
    fmt = new Intl.DateTimeFormat(locale, options);
    formatterCache.set(key, fmt);
  }
  return fmt;
}

/**
 * Reliable UTC offset in minutes for a timezone at a given Date using shortOffset.
 */
export function getOffsetMinutesForTimezone(timezone: string, date: Date = new Date()): number {
  try {
    const formatter = getCachedFormatter('en-US', {
      timeZone: timezone,
      timeZoneName: 'shortOffset'
    });
    const parts = formatter.formatToParts(date);
    const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value || '';
    if (tzPart === 'GMT' || tzPart === 'UTC') return 0;
    const match = tzPart.match(/GMT([+-])(\d+)(?::(\d+))?/);
    if (match) {
      const sign = match[1] === '+' ? 1 : -1;
      const hours = parseInt(match[2], 10);
      const mins = match[3] ? parseInt(match[3], 10) : 0;
      return sign * (hours * 60 + mins);
    }
  } catch {
    // Fallback below
  }
  const invDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
  const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
  return Math.round((invDate.getTime() - utcDate.getTime()) / 60000);
}

/**
 * Real astronomical subsolar point (latitude = solar declination, longitude = -15° * (UTC_hours - 12 + EoT/60)).
 * Used by the 3D Globe to project accurate real-time day/night terminator lighting.
 */
export function getSubsolarPoint(date: Date = new Date()): { lat: number; lng: number } {
  const startOfYear = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const dayOfYear = Math.floor((date.getTime() - startOfYear.getTime()) / 86400000) + 1;
  const year = date.getUTCFullYear();
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const daysInYear = isLeapYear ? 366 : 365;
  const utcHours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;

  const gamma = ((2 * Math.PI) / daysInYear) * (dayOfYear - 1 + (utcHours - 12) / 24);

  const eqtime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const declRad =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const lat = declRad * (180 / Math.PI);
  // Subsolar longitude in degrees (-180 to +180)
  let lng = (12 - utcHours - eqtime / 60) * 15;
  while (lng > 180) lng -= 360;
  while (lng < -180) lng += 360;

  return { lat, lng };
}

const DURATION_FORMATTERS: Record<string, (h: number, m: number) => string> = {
  es: (h, m) => `${h} h ${m} min`,
  en: (h, m) => `${h}h ${m}m`,
  zh: (h, m) => `${h}小时${m}分`,
  hi: (h, m) => `${h} घंटे ${m} मिनट`,
  ar: (h, m) => `${h} س ${m} د`,
  fr: (h, m) => `${h} h ${m} min`,
  bn: (h, m) => `${h} ঘণ্টা ${m} মি.`,
  pt: (h, m) => `${h}h ${m}min`,
  ru: (h, m) => `${h} ч ${m} мин`,
  ja: (h, m) => `${h}時間${m}分`
};

export function formatDurationLocalized(hours: number, mins: number, lang: string = 'es'): string {
  const normLang = (lang || 'en').split('-')[0];
  const formatter = DURATION_FORMATTERS[normLang] || DURATION_FORMATTERS.en;
  return formatter(hours, mins);
}

function getLocalizedDayPeriod(isPm: boolean, locale: string): string {
  const normLang = (locale || 'en-US').split('-')[0];
  if (!locale || normLang === 'en') {
    return isPm ? 'PM' : 'AM';
  }
  try {
    const ref = new Date(Date.UTC(2026, 0, 1, isPm ? 18 : 9, 0, 0));
    const parts = getCachedFormatter(locale, {
      timeZone: 'UTC',
      hour: 'numeric',
      hour12: true
    }).formatToParts(ref);
    const dp = parts.find((p) => p.type === 'dayPeriod')?.value;
    if (dp) {
      return /^[ap]m$/i.test(dp) ? dp.toUpperCase() : dp;
    }
  } catch {
    // Fallback below
  }
  return isPm ? 'PM' : 'AM';
}

// Sunrise & Sunset solar calculation based on NOAA Solar Calculation Algorithm (Jean Meeus)
export function calculateSunTimes(
  lat: number,
  lng: number,
  timezone: string,
  date: Date = new Date(),
  locale: string = 'en-US'
) {
  const d = new Date(date);

  const startOfYear = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const dayOfYear = Math.floor((d.getTime() - startOfYear.getTime()) / 86400000) + 1;
  const year = d.getUTCFullYear();
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const daysInYear = isLeapYear ? 366 : 365;

  const gamma = ((2 * Math.PI) / daysInYear) * (dayOfYear - 1);

  const eqtime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const latRad = lat * (Math.PI / 180);
  const zenithRad = 90.833 * (Math.PI / 180);

  const cosH =
    (Math.cos(zenithRad) - Math.sin(latRad) * Math.sin(decl)) /
    (Math.cos(latRad) * Math.cos(decl));

  if (cosH > 1) {
    return {
      sunrise: '--:--',
      sunset: '--:--',
      solarNoon: '--:--',
      dayLength: formatDurationLocalized(0, 0, locale),
      isDaylight: false,
      daylightPercent: 0
    };
  }
  if (cosH < -1) {
    return {
      sunrise: '--:--',
      sunset: '--:--',
      solarNoon: '--:--',
      dayLength: formatDurationLocalized(24, 0, locale),
      isDaylight: true,
      daylightPercent: 50
    };
  }

  const haDeg = Math.acos(cosH) * (180 / Math.PI);
  const solarNoonMinutesUTC = 720 - 4 * lng - eqtime;
  const sunriseMinutesUTC = solarNoonMinutesUTC - haDeg * 4;
  const sunsetMinutesUTC = solarNoonMinutesUTC + haDeg * 4;

  const offsetMinutes = getOffsetMinutesForTimezone(timezone, d);

  const sunriseMinutesLocal = sunriseMinutesUTC + offsetMinutes;
  const sunsetMinutesLocal = sunsetMinutesUTC + offsetMinutes;

  const formatMinutesToTime = (totalMinutes: number) => {
    const mins = (Math.round(totalMinutes) + 1440) % 1440;
    const hours = Math.floor(mins / 60);
    const m = Math.floor(mins % 60);
    const period = getLocalizedDayPeriod(hours >= 12, locale);
    const displayHours = hours % 12 === 0 ? 12 : hours % 12;
    return `${displayHours}:${m.toString().padStart(2, '0')} ${period}`;
  };

  const dayLengthMins = Math.round((sunsetMinutesUTC - sunriseMinutesUTC + 1440) % 1440);
  const dlHours = Math.floor(dayLengthMins / 60);
  const dlMins = dayLengthMins % 60;

  // Use cached formatter for local hour & minute
  const hmParts = getCachedFormatter('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    minute: 'numeric',
    hour12: false
  }).formatToParts(d);

  let localH = 0;
  let localM = 0;
  for (const p of hmParts) {
    if (p.type === 'hour') localH = parseInt(p.value, 10) % 24;
    if (p.type === 'minute') localM = parseInt(p.value, 10);
  }
  const nowMinutesLocal = localH * 60 + localM;
  const normSunrise = (Math.round(sunriseMinutesLocal) + 1440) % 1440;
  const normSunset = (Math.round(sunsetMinutesLocal) + 1440) % 1440;

  const isDaylight =
    normSunrise <= normSunset
      ? nowMinutesLocal >= normSunrise && nowMinutesLocal < normSunset
      : nowMinutesLocal >= normSunrise || nowMinutesLocal < normSunset;

  const solarNoonMinutesLocal = (sunriseMinutesLocal + sunsetMinutesLocal) / 2;
  const daylightSpan =
    normSunset >= normSunrise ? normSunset - normSunrise : 1440 - normSunrise + normSunset;

  let daylightPercent = 0;
  if (isDaylight && daylightSpan > 0) {
    const elapsed =
      nowMinutesLocal >= normSunrise ? nowMinutesLocal - normSunrise : 1440 - normSunrise + nowMinutesLocal;
    daylightPercent = Math.round((elapsed / daylightSpan) * 100);
  } else if (!isDaylight) {
    daylightPercent = nowMinutesLocal >= normSunset ? 100 : 0;
  }

  return {
    sunrise: formatMinutesToTime(sunriseMinutesLocal),
    sunset: formatMinutesToTime(sunsetMinutesLocal),
    solarNoon: formatMinutesToTime(solarNoonMinutesLocal),
    dayLength: formatDurationLocalized(dlHours, dlMins, locale),
    isDaylight,
    daylightPercent: Math.min(100, Math.max(0, daylightPercent))
  };
}

export interface FormattedTimezoneTime {
  timeString: string;
  timeDigits: string;
  hoursStr: string;
  minutesStr: string;
  secondsStr: string;
  dateString: string;
  utcOffset: string;
  hours: number;
  minutes: number;
  seconds: number;
  period: string;
  rawDate: Date;
}

export function getTimeInTimezoneAt(
  timezone: string,
  targetTime: Date,
  is24Hour: boolean = false,
  showSeconds: boolean = true,
  locale: string = 'es-DO'
): FormattedTimezoneTime {
  const timeFormatter = getCachedFormatter('en-US', {
    timeZone: timezone,
    hour: is24Hour ? '2-digit' : 'numeric',
    minute: '2-digit',
    second: showSeconds ? '2-digit' : undefined,
    hour12: !is24Hour
  });

  const dateFormatter = getCachedFormatter(locale, {
    timeZone: timezone,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const parts = timeFormatter.formatToParts(targetTime);
  let hoursStr = '0';
  let minsStr = '00';
  let secsStr = '00';
  let period = '';

  for (const p of parts) {
    if (p.type === 'hour') hoursStr = p.value;
    if (p.type === 'minute') minsStr = p.value;
    if (p.type === 'second') secsStr = p.value;
    if (p.type === 'dayPeriod') period = p.value;
  }

  // Normalize midnight "24" in 24h mode
  if (is24Hour && hoursStr === '24') {
    hoursStr = '00';
  }

  const tzOffsetFormatter = getCachedFormatter('en-US', {
    timeZone: timezone,
    timeZoneName: 'short'
  });
  const tzParts = tzOffsetFormatter.formatToParts(targetTime);
  const tzNamePart = tzParts.find((p) => p.type === 'timeZoneName')?.value || '';

  const timeDigits = showSeconds ? `${hoursStr}:${minsStr}:${secsStr}` : `${hoursStr}:${minsStr}`;

  const hour24Formatter = getCachedFormatter('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    hour12: false
  });
  const hours24 = parseInt(hour24Formatter.format(targetTime), 10) % 24;

  let localizedPeriod = period.toUpperCase();
  if (!is24Hour && locale && locale !== 'en-US') {
    try {
      const dpParts = getCachedFormatter(locale, {
        timeZone: timezone,
        hour: 'numeric',
        hour12: true
      }).formatToParts(targetTime);
      const dp = dpParts.find((p) => p.type === 'dayPeriod')?.value;
      if (dp) {
        localizedPeriod = /^[ap]m$/i.test(dp) ? dp.toUpperCase() : dp;
      }
    } catch {
      // Keep fallback period
    }
  }

  const localizedTimeString =
    locale && locale !== 'en-US'
      ? getCachedFormatter(locale, {
          timeZone: timezone,
          hour: is24Hour ? '2-digit' : 'numeric',
          minute: '2-digit',
          second: showSeconds ? '2-digit' : undefined,
          hour12: !is24Hour
        }).format(targetTime)
      : timeFormatter.format(targetTime);

  return {
    timeString: localizedTimeString,
    timeDigits,
    hoursStr,
    minutesStr: minsStr,
    secondsStr: secsStr,
    dateString: dateFormatter.format(targetTime),
    utcOffset: tzNamePart,
    hours: hours24,
    minutes: parseInt(minsStr, 10),
    seconds: parseInt(secsStr, 10),
    period: localizedPeriod,
    rawDate: targetTime
  };
}

// Get current date/time formatted for a specific timezone and locale
export function getTimeInTimezone(
  timezone: string,
  is24Hour: boolean = false,
  showSeconds: boolean = true,
  customOffsetMs: number = 0,
  locale: string = 'es-DO'
): FormattedTimezoneTime {
  const targetTime = new Date(Date.now() + customOffsetMs);
  return getTimeInTimezoneAt(timezone, targetTime, is24Hour, showSeconds, locale);
}

// Calculate time difference between two cities in hours using reliable shortOffset
export function getTimeDifference(cityA: City, cityB: City, locale: string = 'es'): {
  diffHours: number;
  formattedDiff: string;
} {
  const now = new Date();
  const offsetA = getOffsetMinutesForTimezone(cityA.timezone, now);
  const offsetB = getOffsetMinutesForTimezone(cityB.timezone, now);
  const diffHours = Math.round(((offsetB - offsetA) / 60) * 10) / 10;

  const sameTimeDict: Record<string, string> = {
    es: 'Misma hora',
    en: 'Same time',
    fr: 'Même heure',
    zh: '同一时间',
    hi: 'एक ही समय',
    ar: 'نفس التوقيت',
    bn: 'একই সময়',
    pt: 'Mesma hora',
    ru: 'То же время',
    ja: '同じ時間'
  };

  const hoursDict: Record<string, string> = {
    es: 'hora',
    en: 'hour',
    fr: 'heure',
    zh: '小时',
    hi: 'घंटा',
    ar: 'ساعة',
    bn: 'ঘণ্টা',
    pt: 'hora',
    ru: 'час',
    ja: '時間'
  };

  const hoursPluralDict: Record<string, string> = {
    es: 'horas',
    en: 'hours',
    fr: 'heures',
    zh: '小时',
    hi: 'घंटे',
    ar: 'ساعات',
    bn: 'ঘণ্টা',
    pt: 'horas',
    ru: 'часов',
    ja: '時間'
  };

  const langCode = locale.split('-')[0];
  const sameTime = sameTimeDict[langCode] || sameTimeDict['en'];
  const absHours = Math.abs(diffHours);

  let hourLabel: string;
  if (langCode === 'ru') {
    if (!Number.isInteger(absHours)) {
      hourLabel = 'ч.';
    } else if (absHours % 10 === 1 && absHours % 100 !== 11) {
      hourLabel = 'час';
    } else if ([2, 3, 4].includes(absHours % 10) && ![12, 13, 14].includes(absHours % 100)) {
      hourLabel = 'часа';
    } else {
      hourLabel = 'часов';
    }
  } else if (langCode === 'ar') {
    if (absHours === 2) {
      hourLabel = 'ساعتان';
    } else if (absHours >= 3 && absHours <= 10 && Number.isInteger(absHours)) {
      hourLabel = 'ساعات';
    } else {
      hourLabel = 'ساعة';
    }
  } else {
    hourLabel =
      absHours !== 1
        ? hoursPluralDict[langCode] || hoursPluralDict['en']
        : hoursDict[langCode] || hoursDict['en'];
  }

  let formattedDiff = '';
  if (diffHours === 0) {
    formattedDiff = sameTime;
  } else if (diffHours > 0) {
    formattedDiff = `+${diffHours} ${hourLabel}`;
  } else {
    formattedDiff = `${diffHours} ${hourLabel}`;
  }

  return { diffHours, formattedDiff };
}

// Find optimal meeting overlap between multiple cities
export function findBestMeetingTime(
  cities: City[],
  locale: string = 'es',
  translatedNames?: Record<string, string>
): {
  startHourUTC: number;
  endHourUTC: number;
  bestLocalTimes: { city: City; cityName: string; localTime: string; isWithinWorkHours: boolean }[];
  found: boolean;
} {
  if (cities.length === 0) return { startHourUTC: 14, endHourUTC: 15, bestLocalTimes: [], found: false };

  let bestHour = -1;
  let maxScore = -1;

  for (let utcHour = 0; utcHour < 24; utcHour++) {
    let score = 0;
    const probe = new Date();
    probe.setUTCHours(utcHour, 0, 0, 0);

    cities.forEach((city) => {
      const localTimeStr = getCachedFormatter('en-US', {
        timeZone: city.timezone,
        hour: 'numeric',
        hour12: false
      }).format(probe);
      const localH = parseInt(localTimeStr, 10) % 24;

      if (localH >= 9 && localH <= 17) {
        score += 2;
      } else if (localH >= 7 && localH <= 21) {
        score += 1;
      }
    });

    if (score > maxScore) {
      maxScore = score;
      bestHour = utcHour;
    }
  }

  const safeBestHour = bestHour >= 0 ? bestHour : 14;
  const bestDateUTC = new Date();
  bestDateUTC.setUTCHours(safeBestHour, 0, 0, 0);

  const bestLocalTimes = cities.map((city) => {
    const localTimeFormatted = getCachedFormatter(locale || 'en-US', {
      timeZone: city.timezone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(bestDateUTC);

    const localH =
      parseInt(
        getCachedFormatter('en-US', {
          timeZone: city.timezone,
          hour: 'numeric',
          hour12: false
        }).format(bestDateUTC),
        10
      ) % 24;

    return {
      city,
      cityName: translatedNames?.[city.id] || city.name,
      localTime: localTimeFormatted,
      isWithinWorkHours: localH >= 9 && localH <= 17
    };
  });

  return {
    startHourUTC: safeBestHour,
    endHourUTC: (safeBestHour + 1) % 24,
    bestLocalTimes,
    found: maxScore > 0
  };
}

export function getWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export interface DstInfo {
  hasDst: boolean;
  isDstActive: boolean;
  currentOffsetMinutes: number;
  utcOffsetString: string;
  dstDiffMinutes: number;
}

export function getCityDstStatus(timezone: string): DstInfo {
  try {
    const year = new Date().getFullYear();
    const janDate = new Date(Date.UTC(year, 0, 15, 12, 0, 0));
    const julDate = new Date(Date.UTC(year, 6, 15, 12, 0, 0));
    const nowDate = new Date();

    const janOffset = getOffsetMinutesForTimezone(timezone, janDate);
    const julOffset = getOffsetMinutesForTimezone(timezone, julDate);
    const nowOffset = getOffsetMinutesForTimezone(timezone, nowDate);

    const hasDst = janOffset !== julOffset;
    const standardOffset = Math.min(janOffset, julOffset);
    const isDstActive = hasDst && nowOffset > standardOffset;
    const dstDiffMinutes = Math.abs(julOffset - janOffset);

    const sign = nowOffset >= 0 ? '+' : '-';
    const absM = Math.abs(nowOffset);
    const h = Math.floor(absM / 60);
    const m = absM % 60;
    const utcOffsetString = m > 0 ? `UTC${sign}${h}:${m.toString().padStart(2, '0')}` : `UTC${sign}${h}`;

    return {
      hasDst,
      isDstActive,
      currentOffsetMinutes: nowOffset,
      utcOffsetString,
      dstDiffMinutes
    };
  } catch {
    return {
      hasDst: false,
      isDstActive: false,
      currentOffsetMinutes: 0,
      utcOffsetString: 'UTC',
      dstDiffMinutes: 0
    };
  }
}

export type BusinessStatus = 'business' | 'afterHours' | 'night' | 'weekend';

export function getBusinessStatus(timezone: string, date: Date = new Date()): {
  status: BusinessStatus;
  hour: number;
  isWeekend: boolean;
} {
  try {
    const parts = getCachedFormatter('en-US', {
      timeZone: timezone,
      weekday: 'short',
      hour: 'numeric',
      hour12: false
    }).formatToParts(date);

    let weekday = '';
    let hour = 12;

    for (const p of parts) {
      if (p.type === 'weekday') weekday = p.value;
      if (p.type === 'hour') hour = parseInt(p.value, 10) % 24;
    }

    const isWeekend = weekday === 'Sat' || weekday === 'Sun';

    if (isWeekend) {
      return { status: 'weekend', hour, isWeekend: true };
    }

    if (hour >= 9 && hour < 18) {
      return { status: 'business', hour, isWeekend: false };
    }

    if ((hour >= 7 && hour < 9) || (hour >= 18 && hour < 22)) {
      return { status: 'afterHours', hour, isWeekend: false };
    }

    return { status: 'night', hour, isWeekend: false };
  } catch {
    return { status: 'business', hour: 12, isWeekend: false };
  }
}

export function formatCoordinates(lat: number, lng: number): {
  cardinal: string;
  decimal: string;
} {
  const latDeg = Math.floor(Math.abs(lat));
  const latMin = Math.round((Math.abs(lat) - latDeg) * 60);
  const latDir = lat >= 0 ? 'N' : 'S';

  const lngDeg = Math.floor(Math.abs(lng));
  const lngMin = Math.round((Math.abs(lng) - lngDeg) * 60);
  const lngDir = lng >= 0 ? 'E' : 'W';

  return {
    cardinal: `${latDeg}°${latMin.toString().padStart(2, '0')}'${latDir}, ${lngDeg}°${lngMin.toString().padStart(2, '0')}'${lngDir}`,
    decimal: `${lat.toFixed(2)}°, ${lng.toFixed(2)}°`
  };
}

/**
 * Great-circle Haversine distance in kilometers between two lat/lng coordinates.
 */
export function haversineDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

/**
 * Estimate commercial direct flight duration from great-circle distance.
 */
export function estimateFlightDuration(distanceKm: number): { hours: number; minutes: number } {
  if (distanceKm <= 0) return { hours: 0, minutes: 0 };
  const totalMinutes = Math.round((distanceKm / 840) * 60 + 35);
  return {
    hours: Math.floor(totalMinutes / 60),
    minutes: totalMinutes % 60
  };
}

export function formatOffsetMinutes(offsetMinutes: number): string {
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(offsetMinutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m > 0 ? `UTC${sign}${h}:${m.toString().padStart(2, '0')}` : `UTC${sign}${h}`;
}

export interface DstTransitionInfo {
  hasDst: boolean;
  isDstActive: boolean;
  currentOffsetMinutes: number;
  standardOffsetMinutes: number;
  dstOffsetMinutes: number;
  nextTransition: Date | null;
  fromOffsetMinutes: number;
  toOffsetMinutes: number;
  deltaMinutes: number;
  direction: 'forward' | 'backward' | null;
}

/**
 * Finds the exact next DST transition (to the minute) for any IANA timezone
 * by scanning forward week-by-week over the next 400 days and binary-searching.
 */
export function findNextDstTransition(timezone: string, fromDate: Date = new Date()): DstTransitionInfo {
  const year = fromDate.getUTCFullYear();
  const janOffset = getOffsetMinutesForTimezone(timezone, new Date(Date.UTC(year, 0, 15, 12)));
  const julOffset = getOffsetMinutesForTimezone(timezone, new Date(Date.UTC(year, 6, 15, 12)));
  const nowOffset = getOffsetMinutesForTimezone(timezone, fromDate);

  const standardOffset = Math.min(janOffset, julOffset);
  const dstOffset = Math.max(janOffset, julOffset);
  const hasDst = janOffset !== julOffset;
  const isDstActive = hasDst && nowOffset > standardOffset;

  if (!hasDst) {
    return {
      hasDst: false,
      isDstActive: false,
      currentOffsetMinutes: nowOffset,
      standardOffsetMinutes: nowOffset,
      dstOffsetMinutes: nowOffset,
      nextTransition: null,
      fromOffsetMinutes: nowOffset,
      toOffsetMinutes: nowOffset,
      deltaMinutes: 0,
      direction: null
    };
  }

  const STEP_MS = 7 * 24 * 3600 * 1000; // 7 days
  let low = fromDate.getTime();
  let high = low;
  let found = false;

  for (let i = 1; i <= 58; i++) {
    const probe = low + i * STEP_MS;
    const probeOffset = getOffsetMinutesForTimezone(timezone, new Date(probe));
    if (probeOffset !== nowOffset) {
      high = probe;
      low = probe - STEP_MS;
      found = true;
      break;
    }
  }

  if (!found) {
    return {
      hasDst,
      isDstActive,
      currentOffsetMinutes: nowOffset,
      standardOffsetMinutes: standardOffset,
      dstOffsetMinutes: dstOffset,
      nextTransition: null,
      fromOffsetMinutes: nowOffset,
      toOffsetMinutes: nowOffset,
      deltaMinutes: 0,
      direction: null
    };
  }

  // Binary search down to 1-minute precision
  while (high - low > 60_000) {
    const mid = Math.floor((low + high) / 2);
    const midOffset = getOffsetMinutesForTimezone(timezone, new Date(mid));
    if (midOffset === nowOffset) {
      low = mid;
    } else {
      high = mid;
    }
  }

  const transitionDate = new Date(high);
  const toOffset = getOffsetMinutesForTimezone(timezone, transitionDate);
  const delta = toOffset - nowOffset;

  return {
    hasDst: true,
    isDstActive,
    currentOffsetMinutes: nowOffset,
    standardOffsetMinutes: standardOffset,
    dstOffsetMinutes: dstOffset,
    nextTransition: transitionDate,
    fromOffsetMinutes: nowOffset,
    toOffsetMinutes: toOffset,
    deltaMinutes: delta,
    direction: delta > 0 ? 'forward' : 'backward'
  };
}
