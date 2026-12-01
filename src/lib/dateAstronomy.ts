/**
 * Pure client-side Date, Public Holidays, ICS export, and Lunar/Solar Astronomy engine.
 * Zero external APIs, < 6 KB gzipped.
 */

export interface HolidayItem {
  date: string; // YYYY-MM-DD
  nameEn: string;
  nameEs: string;
  isLongWeekend?: boolean;
}

export interface HolidayCountry {
  code: string;
  nameEn: string;
  nameEs: string;
  weekendDays: number[]; // 0 = Sun, 6 = Sat
}

export const HOLIDAY_COUNTRIES: HolidayCountry[] = [
  { code: 'DO', nameEn: 'Dominican Republic', nameEs: 'República Dominicana', weekendDays: [0, 6] },
  { code: 'US', nameEn: 'United States', nameEs: 'Estados Unidos', weekendDays: [0, 6] },
  { code: 'ES', nameEn: 'Spain', nameEs: 'España', weekendDays: [0, 6] },
  { code: 'MX', nameEn: 'Mexico', nameEs: 'México', weekendDays: [0, 6] },
  { code: 'CO', nameEn: 'Colombia', nameEs: 'Colombia', weekendDays: [0, 6] },
  { code: 'AR', nameEn: 'Argentina', nameEs: 'Argentina', weekendDays: [0, 6] },
  { code: 'GB', nameEn: 'United Kingdom', nameEs: 'Reino Unido', weekendDays: [0, 6] },
  { code: 'CA', nameEn: 'Canada', nameEs: 'Canadá', weekendDays: [0, 6] }
];

function pad2(n: number): string {
  return n.toString().padStart(2, '0');
}

export function formatIsoDate(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

/** Anonymous Gregorian Easter algorithm (Meeus/Jones/Butcher) */
export function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

function addDaysLocal(base: Date, days: number): Date {
  const d = new Date(base.getTime());
  d.setDate(d.getDate() + days);
  return d;
}

function nthWeekdayOfMonth(year: number, month0: number, weekday: number, nth: number): Date {
  const first = new Date(year, month0, 1, 12);
  const offset = (weekday - first.getDay() + 7) % 7;
  return new Date(year, month0, 1 + offset + (nth - 1) * 7, 12);
}

function lastWeekdayOfMonth(year: number, month0: number, weekday: number): Date {
  const last = new Date(year, month0 + 1, 0, 12);
  const offset = (last.getDay() - weekday + 7) % 7;
  return new Date(year, month0, last.getDate() - offset, 12);
}

/**
 * Generates accurate public holidays for any year for supported countries.
 */
export function getHolidaysForCountry(countryCode: string, year: number): HolidayItem[] {
  const easter = getEasterSunday(year);
  const goodFriday = addDaysLocal(easter, -2);
  const easterMonday = addDaysLocal(easter, 1);
  const corpusChristi = addDaysLocal(easter, 60);

  const mk = (d: Date, nameEn: string, nameEs: string): HolidayItem => {
    const dow = d.getDay();
    return {
      date: formatIsoDate(d),
      nameEn,
      nameEs,
      isLongWeekend: dow === 1 || dow === 5
    };
  };

  let items: HolidayItem[] = [];

  switch (countryCode) {
    case 'DO':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(new Date(year, 0, 6, 12), 'Epiphany (Three Kings Day)', 'Día de los Santos Reyes'),
        mk(new Date(year, 0, 21, 12), 'Our Lady of Altagracia', 'Día de la Altagracia'),
        mk(new Date(year, 0, 26, 12), "Duarte's Day", 'Día de Duarte'),
        mk(new Date(year, 1, 27, 12), 'Independence Day', 'Día de la Independencia'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Día del Trabajo'),
        mk(corpusChristi, 'Corpus Christi', 'Corpus Christi'),
        mk(new Date(year, 7, 16, 12), 'Restoration Day', 'Día de la Restauración'),
        mk(new Date(year, 8, 24, 12), 'Our Lady of Las Mercedes', 'Día de las Mercedes'),
        mk(new Date(year, 10, 6, 12), 'Constitution Day', 'Día de la Constitución'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Día de Navidad')
      ];
      break;
    case 'US':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(nthWeekdayOfMonth(year, 0, 1, 3), 'Martin Luther King Jr. Day', 'Día de Martin Luther King Jr.'),
        mk(nthWeekdayOfMonth(year, 1, 1, 3), "Presidents' Day", 'Día de los Presidentes'),
        mk(lastWeekdayOfMonth(year, 4, 1), 'Memorial Day', 'Día de los Caídos'),
        mk(new Date(year, 5, 19, 12), 'Juneteenth', 'Juneteenth'),
        mk(new Date(year, 6, 4, 12), 'Independence Day', 'Día de la Independencia'),
        mk(nthWeekdayOfMonth(year, 8, 1, 1), 'Labor Day', 'Día del Trabajo'),
        mk(nthWeekdayOfMonth(year, 9, 1, 2), 'Columbus / Indigenous Peoples Day', 'Día de Colón / Pueblos Indígenas'),
        mk(new Date(year, 10, 11, 12), 'Veterans Day', 'Día de los Veteranos'),
        mk(nthWeekdayOfMonth(year, 10, 4, 4), 'Thanksgiving Day', 'Día de Acción de Gracias'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    case 'ES':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(new Date(year, 0, 6, 12), 'Epiphany', 'Epifanía del Señor (Reyes)'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Fiesta del Trabajo'),
        mk(new Date(year, 7, 15, 12), 'Assumption of Mary', 'Asunción de la Virgen'),
        mk(new Date(year, 9, 12, 12), 'National Day of Spain', 'Fiesta Nacional de España'),
        mk(new Date(year, 10, 1, 12), "All Saints' Day", 'Todos los Santos'),
        mk(new Date(year, 11, 6, 12), 'Constitution Day', 'Día de la Constitución'),
        mk(new Date(year, 11, 8, 12), 'Immaculate Conception', 'Inmaculada Concepción'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Natividad del Señor')
      ];
      break;
    case 'MX':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(nthWeekdayOfMonth(year, 1, 1, 1), 'Constitution Day', 'Día de la Constitución'),
        mk(nthWeekdayOfMonth(year, 2, 1, 3), "Benito Juárez's Birthday", 'Natalicio de Benito Juárez'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Día del Trabajo'),
        mk(new Date(year, 8, 16, 12), 'Independence Day', 'Día de la Independencia'),
        mk(nthWeekdayOfMonth(year, 10, 1, 3), 'Revolution Day', 'Día de la Revolución'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    case 'CO':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Día del Trabajo'),
        mk(new Date(year, 6, 20, 12), 'Independence Day', 'Día de la Independencia'),
        mk(new Date(year, 7, 7, 12), 'Battle of Boyacá', 'Batalla de Boyacá'),
        mk(new Date(year, 11, 8, 12), 'Immaculate Conception', 'Inmaculada Concepción'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    case 'AR':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(new Date(year, 2, 24, 12), 'Day of Remembrance', 'Día de la Memoria'),
        mk(new Date(year, 3, 2, 12), 'Malvinas Veterans Day', 'Día del Veterano y de los Caídos'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 4, 1, 12), 'Labor Day', 'Día del Trabajador'),
        mk(new Date(year, 4, 25, 12), 'May Revolution Day', 'Revolución de Mayo'),
        mk(new Date(year, 5, 20, 12), 'Flag Day', 'Día de la Bandera'),
        mk(new Date(year, 6, 9, 12), 'Independence Day', 'Día de la Independencia'),
        mk(new Date(year, 11, 8, 12), 'Immaculate Conception', 'Inmaculada Concepción'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    case 'GB':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(easterMonday, 'Easter Monday', 'Lunes de Pascua'),
        mk(nthWeekdayOfMonth(year, 4, 1, 1), 'Early May Bank Holiday', 'Festivo de Mayo'),
        mk(lastWeekdayOfMonth(year, 4, 1), 'Spring Bank Holiday', 'Festivo de Primavera'),
        mk(lastWeekdayOfMonth(year, 7, 1), 'Summer Bank Holiday', 'Festivo de Verano'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad'),
        mk(new Date(year, 11, 26, 12), 'Boxing Day', 'Boxing Day')
      ];
      break;
    case 'CA':
      items = [
        mk(new Date(year, 0, 1, 12), "New Year's Day", 'Año Nuevo'),
        mk(goodFriday, 'Good Friday', 'Viernes Santo'),
        mk(new Date(year, 6, 1, 12), 'Canada Day', 'Día de Canadá'),
        mk(nthWeekdayOfMonth(year, 8, 1, 1), 'Labour Day', 'Día del Trabajo'),
        mk(nthWeekdayOfMonth(year, 9, 1, 2), 'Thanksgiving', 'Acción de Gracias'),
        mk(new Date(year, 10, 11, 12), 'Remembrance Day', 'Día del Recuerdo'),
        mk(new Date(year, 11, 25, 12), 'Christmas Day', 'Navidad')
      ];
      break;
    default:
      items = [];
  }

  return items.sort((a, b) => a.date.localeCompare(b.date));
}

/** Generate & trigger download of an .ics calendar file */
export function downloadIcsFile(
  filename: string,
  events: Array<{ date: string; summary: string; description?: string }>
) {
  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//9:41 AM//Time Platform//EN',
    'CALSCALE:GREGORIAN'
  ];

  events.forEach((ev, idx) => {
    const startCompact = ev.date.replace(/-/g, '');
    const nextDay = addDaysLocal(parseLocalDate(ev.date), 1);
    const endCompact = formatIsoDate(nextDay).replace(/-/g, '');
    lines.push(
      'BEGIN:VEVENT',
      `UID:941am-${startCompact}-${idx}@941.am`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${startCompact}`,
      `DTEND;VALUE=DATE:${endCompact}`,
      `SUMMARY:${ev.summary.replace(/[,;]/g, ' ')}`,
      ...(ev.description ? [`DESCRIPTION:${ev.description.replace(/\n/g, ' ')}`] : []),
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Exact Lunar Phase calculation using Synodic Month (29.53058867 days) from J2000 New Moon reference.
 */
export interface LunarPhaseInfo {
  phaseFraction: number; // 0 = New Moon, 0.25 = First Quarter, 0.5 = Full Moon, 0.75 = Last Quarter
  phaseIndex: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
  illuminationPercent: number;
  ageDays: number;
  nameEn: string;
  nameEs: string;
  nextFullMoon: Date;
  nextNewMoon: Date;
}

const SYNODIC_MONTH = 29.53058867;
const KNOWN_NEW_MOON_UTC = Date.UTC(2000, 0, 6, 18, 14, 0); // Jan 6, 2000 18:14 UTC

export function getLunarPhase(date: Date = new Date()): LunarPhaseInfo {
  const daysSinceRef = (date.getTime() - KNOWN_NEW_MOON_UTC) / 86_400_000;
  const cycles = daysSinceRef / SYNODIC_MONTH;
  const phaseFraction = ((cycles % 1) + 1) % 1;
  const ageDays = phaseFraction * SYNODIC_MONTH;
  const illuminationPercent = Math.round(((1 - Math.cos(phaseFraction * 2 * Math.PI)) / 2) * 100);

  let nameEn = 'New Moon';
  let nameEs = 'Luna Nueva';
  let phaseIndex: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 = 0;
  if (phaseFraction < 0.03 || phaseFraction >= 0.97) {
    phaseIndex = 0;
    nameEn = 'New Moon';
    nameEs = 'Luna Nueva';
  } else if (phaseFraction < 0.22) {
    phaseIndex = 1;
    nameEn = 'Waxing Crescent';
    nameEs = 'Luna Creciente';
  } else if (phaseFraction < 0.28) {
    phaseIndex = 2;
    nameEn = 'First Quarter';
    nameEs = 'Cuarto Creciente';
  } else if (phaseFraction < 0.47) {
    phaseIndex = 3;
    nameEn = 'Waxing Gibbous';
    nameEs = 'Gibosa Creciente';
  } else if (phaseFraction < 0.53) {
    phaseIndex = 4;
    nameEn = 'Full Moon';
    nameEs = 'Luna Llena';
  } else if (phaseFraction < 0.72) {
    phaseIndex = 5;
    nameEn = 'Waning Gibbous';
    nameEs = 'Gibosa Menguante';
  } else if (phaseFraction < 0.78) {
    phaseIndex = 6;
    nameEn = 'Last Quarter';
    nameEs = 'Cuarto Menguante';
  } else {
    phaseIndex = 7;
    nameEn = 'Waning Crescent';
    nameEs = 'Luna Menguante';
  }

  const daysToFull = ((0.5 - phaseFraction + 1) % 1 || 1) * SYNODIC_MONTH;
  const daysToNew = ((1 - phaseFraction) % 1 || 1) * SYNODIC_MONTH;

  return {
    phaseFraction,
    phaseIndex,
    illuminationPercent,
    ageDays: Math.round(ageDays * 10) / 10,
    nameEn,
    nameEs,
    nextFullMoon: new Date(date.getTime() + daysToFull * 86_400_000),
    nextNewMoon: new Date(date.getTime() + daysToNew * 86_400_000)
  };
}

/**
 * Compute Civil Twilight (Blue Hour) and Golden Hour windows from sunrise/sunset.
 * Uses solar elevation zenith angles: 96° (civil twilight) and 84° (golden hour ~6° above horizon).
 */
export function calculatePhotographyWindows(
  lat: number,
  lng: number,
  offsetMinutes: number,
  date: Date = new Date()
): {
  blueHourMorning: string;
  goldenHourMorning: string;
  goldenHourEvening: string;
  blueHourEvening: string;
} {
  const startOfYear = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const dayOfYear = Math.floor((date.getTime() - startOfYear.getTime()) / 86400000) + 1;
  const year = date.getUTCFullYear();
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const gamma = ((2 * Math.PI) / (isLeap ? 366 : 365)) * (dayOfYear - 1);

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
  const solarNoonUtc = 720 - 4 * lng - eqtime;

  const getPairForZenith = (zenithDeg: number): [number | null, number | null] => {
    const zRad = zenithDeg * (Math.PI / 180);
    const cosH =
      (Math.cos(zRad) - Math.sin(latRad) * Math.sin(decl)) /
      (Math.cos(latRad) * Math.cos(decl));
    if (cosH > 1 || cosH < -1) return [null, null];
    const haDeg = Math.acos(cosH) * (180 / Math.PI);
    return [solarNoonUtc - haDeg * 4 + offsetMinutes, solarNoonUtc + haDeg * 4 + offsetMinutes];
  };

  const fmt = (mins: number | null) => {
    if (mins === null) return '--:--';
    const norm = ((Math.round(mins) % 1440) + 1440) % 1440;
    const h = Math.floor(norm / 60);
    const m = norm % 60;
    const period = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${pad2(m)} ${period}`;
  };

  const [civilDawn, civilDusk] = getPairForZenith(96);
  const [sunrise, sunset] = getPairForZenith(90.833);
  const [goldEndMorning, goldStartEvening] = getPairForZenith(84);

  return {
    blueHourMorning: `${fmt(civilDawn)} – ${fmt(sunrise)}`,
    goldenHourMorning: `${fmt(sunrise)} – ${fmt(goldEndMorning)}`,
    goldenHourEvening: `${fmt(goldStartEvening)} – ${fmt(sunset)}`,
    blueHourEvening: `${fmt(sunset)} – ${fmt(civilDusk)}`
  };
}

export interface LunarCycleMilestones {
  newMoon: Date;
  firstQuarter: Date;
  fullMoon: Date;
  lastQuarter: Date;
  cycleProgress: number; // 0..1
}

export function getLunarCycleMilestones(date: Date = new Date()): LunarCycleMilestones {
  const daysSinceRef = (date.getTime() - KNOWN_NEW_MOON_UTC) / 86_400_000;
  const cycleIndex = Math.floor(daysSinceRef / SYNODIC_MONTH);
  const cycleStartMs = KNOWN_NEW_MOON_UTC + cycleIndex * SYNODIC_MONTH * 86_400_000;
  const cycleProgress = ((daysSinceRef / SYNODIC_MONTH) % 1 + 1) % 1;

  return {
    newMoon: new Date(cycleStartMs),
    firstQuarter: new Date(cycleStartMs + 0.25 * SYNODIC_MONTH * 86_400_000),
    fullMoon: new Date(cycleStartMs + 0.5 * SYNODIC_MONTH * 86_400_000),
    lastQuarter: new Date(cycleStartMs + 0.75 * SYNODIC_MONTH * 86_400_000),
    cycleProgress
  };
}

export interface LunarDistanceInfo {
  distanceKm: number;
  isSupermoon: boolean;
  isMicromoon: boolean;
  fullMoonMonthIndex: number; // 0..11
}

export function getLunarDistanceInfo(date: Date = new Date()): LunarDistanceInfo {
  const rad = Math.PI / 180;
  const d = (date.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86_400_000;
  // Mean anomaly of Moon (M) and Sun (Ms), mean elongation (D)
  const M = (134.963 + 13.064993 * d) * rad;
  const D = (297.85 + 12.190749 * d) * rad;
  const distanceKm = Math.round(385000 - 20905 * Math.cos(M) - 3699 * Math.cos(2 * D - M));
  const phase = getLunarPhase(date);
  const isSupermoon = distanceKm <= 362000 && phase.illuminationPercent >= 88;
  const isMicromoon = distanceKm >= 403500 && phase.illuminationPercent >= 88;
  return {
    distanceKm,
    isSupermoon,
    isMicromoon,
    fullMoonMonthIndex: phase.nextFullMoon.getUTCMonth()
  };
}

function getMoonAltitudeDeg(latDeg: number, lngDeg: number, utcMs: number): number {
  const rad = Math.PI / 180;
  const d = (utcMs - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86_400_000;

  // Low-precision lunar ecliptic coordinates (Schlyter)
  const L = (218.316 + 13.176396 * d) * rad;
  const M = (134.963 + 13.064993 * d) * rad;
  const F = (93.272 + 13.22935 * d) * rad;

  const lon = L + 6.289 * rad * Math.sin(M);
  const lat = 5.128 * rad * Math.sin(F);
  const eps = (23.4393 - 3.563e-7 * d) * rad;

  const ra = Math.atan2(
    Math.sin(lon) * Math.cos(eps) - Math.tan(lat) * Math.sin(eps),
    Math.cos(lon)
  );
  const dec = Math.asin(
    Math.sin(lat) * Math.cos(eps) + Math.cos(lat) * Math.sin(eps) * Math.sin(lon)
  );

  // Greenwich Mean Sidereal Time
  const gmstDeg = 280.46061837 + 360.98564736629 * d;
  const lstRad = (gmstDeg + lngDeg) * rad;
  const ha = lstRad - ra;
  const phi = latDeg * rad;

  const sinAlt = Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(ha);
  return Math.asin(Math.max(-1, Math.min(1, sinAlt))) / rad;
}

export interface MoonRiseSetInfo {
  moonrise: string;
  moonset: string;
  isMoonUp: boolean;
  darkSkyWindow: string | null;
}

export function calculateMoonTimes(
  lat: number,
  lng: number,
  offsetMinutes: number,
  date: Date = new Date(),
  is24Hour: boolean = false
): MoonRiseSetInfo {
  // Local midnight in UTC ms
  const localWallMs = date.getTime() + offsetMinutes * 60_000;
  const localMidnightWall = Math.floor(localWallMs / 86_400_000) * 86_400_000;
  const localMidnightUtc = localMidnightWall - offsetMinutes * 60_000;

  const formatMin = (mins: number): string => {
    const norm = ((Math.round(mins) % 1440) + 1440) % 1440;
    const h = Math.floor(norm / 60);
    const m = norm % 60;
    if (is24Hour) return `${pad2(h)}:${pad2(m)}`;
    const period = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${pad2(m)} ${period}`;
  };

  // Apparent lunar horizon (~ +0.125 deg after refraction/parallax)
  const horizon = 0.125;
  let moonriseMin: number | null = null;
  let moonsetMin: number | null = null;

  let prevAlt = getMoonAltitudeDeg(lat, lng, localMidnightUtc) - horizon;
  for (let m = 10; m <= 1440; m += 10) {
    const alt = getMoonAltitudeDeg(lat, lng, localMidnightUtc + m * 60_000) - horizon;
    if (prevAlt <= 0 && alt > 0 && moonriseMin === null) {
      const frac = -prevAlt / (alt - prevAlt);
      moonriseMin = (m - 10) + frac * 10;
    } else if (prevAlt > 0 && alt <= 0 && moonsetMin === null) {
      const frac = prevAlt / (prevAlt - alt);
      moonsetMin = (m - 10) + frac * 10;
    }
    prevAlt = alt;
  }

  const isMoonUp = getMoonAltitudeDeg(lat, lng, date.getTime()) > horizon;

  // Dark sky window: evening/night hours (after 20:00 or before 05:00) when Moon is below horizon or < 15% lit
  const phase = getLunarPhase(date);
  let darkSkyWindow: string | null = null;
  if (phase.illuminationPercent < 15) {
    darkSkyWindow = is24Hour ? '20:00 – 04:30' : '8:00 PM – 4:30 AM';
  } else if (moonsetMin !== null && moonsetMin >= 1200) {
    darkSkyWindow = `${formatMin(moonsetMin)} – ${is24Hour ? '04:30' : '4:30 AM'}`;
  } else if (moonriseMin !== null && moonriseMin >= 1260) {
    darkSkyWindow = `${is24Hour ? '20:00' : '8:00 PM'} – ${formatMin(moonriseMin)}`;
  } else if (moonsetMin !== null && moonsetMin <= 240) {
    darkSkyWindow = `${formatMin(moonsetMin)} – ${is24Hour ? '04:30' : '4:30 AM'}`;
  }

  return {
    moonrise: moonriseMin !== null ? formatMin(moonriseMin) : '--:--',
    moonset: moonsetMin !== null ? formatMin(moonsetMin) : '--:--',
    isMoonUp,
    darkSkyWindow
  };
}
