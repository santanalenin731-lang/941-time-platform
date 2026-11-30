export interface TimezoneAbbrev {
  id: string;
  abbr: string;
  nameEn: string;
  nameEs: string;
  iana: string;
  fixedOffsetMinutes?: number; // For fixed-offset zones like UTC/GMT/EST-fixed
  sampleCity: string;
  region: 'Americas' | 'Europe' | 'Asia' | 'Oceania' | 'Global';
  disambiguationEn?: string;
  disambiguationEs?: string;
  dstPairAbbr?: string; // e.g., EST <-> EDT
}

export const TIMEZONE_ABBREVS: TimezoneAbbrev[] = [
  {
    id: 'utc',
    abbr: 'UTC',
    nameEn: 'Coordinated Universal Time',
    nameEs: 'Tiempo Universal Coordinado',
    iana: 'UTC',
    fixedOffsetMinutes: 0,
    sampleCity: 'Universal Reference',
    region: 'Global'
  },
  {
    id: 'gmt',
    abbr: 'GMT',
    nameEn: 'Greenwich Mean Time',
    nameEs: 'Hora del Meridiano de Greenwich',
    iana: 'Europe/London',
    fixedOffsetMinutes: 0,
    sampleCity: 'London (Winter)',
    region: 'Europe',
    dstPairAbbr: 'BST'
  },
  {
    id: 'est',
    abbr: 'EST',
    nameEn: 'Eastern Standard Time (North America)',
    nameEs: 'Hora Estándar del Este (Norteamérica)',
    iana: 'America/New_York',
    sampleCity: 'New York / Miami / Toronto',
    region: 'Americas',
    dstPairAbbr: 'EDT',
    disambiguationEn: 'Uses live New York offset (switches to EDT UTC-4 in summer).',
    disambiguationEs: 'Usa el horario vivo de Nueva York (cambia a EDT UTC-4 en verano).'
  },
  {
    id: 'edt',
    abbr: 'EDT',
    nameEn: 'Eastern Daylight Time',
    nameEs: 'Hora de Verano del Este',
    iana: 'America/New_York',
    fixedOffsetMinutes: -240,
    sampleCity: 'New York (Summer)',
    region: 'Americas',
    dstPairAbbr: 'EST'
  },
  {
    id: 'cst',
    abbr: 'CST',
    nameEn: 'Central Standard Time (North America)',
    nameEs: 'Hora Estándar Central (Norteamérica)',
    iana: 'America/Chicago',
    sampleCity: 'Chicago / Dallas / Mexico City',
    region: 'Americas',
    dstPairAbbr: 'CDT',
    disambiguationEn: 'CST can also mean China Standard Time (UTC+8) or Cuba Standard Time (UTC-5).',
    disambiguationEs: 'CST también puede referirse a China Standard Time (UTC+8) o Cuba (UTC-5).'
  },
  {
    id: 'mst',
    abbr: 'MST',
    nameEn: 'Mountain Standard Time',
    nameEs: 'Hora Estándar de la Montaña',
    iana: 'America/Denver',
    sampleCity: 'Denver / Phoenix',
    region: 'Americas',
    dstPairAbbr: 'MDT'
  },
  {
    id: 'pst',
    abbr: 'PST',
    nameEn: 'Pacific Standard Time',
    nameEs: 'Hora Estándar del Pacífico',
    iana: 'America/Los_Angeles',
    sampleCity: 'Los Angeles / San Francisco / Vancouver',
    region: 'Americas',
    dstPairAbbr: 'PDT',
    disambiguationEn: 'Uses live Los Angeles offset (switches to PDT UTC-7 in summer).',
    disambiguationEs: 'Usa el horario vivo de Los Ángeles (cambia a PDT UTC-7 en verano).'
  },
  {
    id: 'pdt',
    abbr: 'PDT',
    nameEn: 'Pacific Daylight Time',
    nameEs: 'Hora de Verano del Pacífico',
    iana: 'America/Los_Angeles',
    fixedOffsetMinutes: -420,
    sampleCity: 'Los Angeles (Summer)',
    region: 'Americas',
    dstPairAbbr: 'PST'
  },
  {
    id: 'ast',
    abbr: 'AST',
    nameEn: 'Atlantic Standard Time (Caribbean / RD)',
    nameEs: 'Hora Estándar del Atlántico (Caribe / RD)',
    iana: 'America/Santo_Domingo',
    fixedOffsetMinutes: -240,
    sampleCity: 'Santo Domingo / San Juan',
    region: 'Americas',
    disambiguationEn: 'AST can also mean Arabia Standard Time (UTC+3). Here it is Atlantic UTC-4.',
    disambiguationEs: 'AST también puede referirse a Arabia Standard Time (UTC+3). Aquí es Atlántico UTC-4.'
  },
  {
    id: 'art',
    abbr: 'ART',
    nameEn: 'Argentina Time',
    nameEs: 'Hora de Argentina',
    iana: 'America/Argentina/Buenos_Aires',
    fixedOffsetMinutes: -180,
    sampleCity: 'Buenos Aires',
    region: 'Americas'
  },
  {
    id: 'brt',
    abbr: 'BRT',
    nameEn: 'Brasília Time',
    nameEs: 'Hora de Brasilia',
    iana: 'America/Sao_Paulo',
    fixedOffsetMinutes: -180,
    sampleCity: 'São Paulo / Río de Janeiro',
    region: 'Americas'
  },
  {
    id: 'cot',
    abbr: 'COT',
    nameEn: 'Colombia Time',
    nameEs: 'Hora de Colombia',
    iana: 'America/Bogota',
    fixedOffsetMinutes: -300,
    sampleCity: 'Bogotá / Lima',
    region: 'Americas'
  },
  {
    id: 'clt',
    abbr: 'CLT',
    nameEn: 'Chile Standard Time',
    nameEs: 'Hora de Chile',
    iana: 'America/Santiago',
    sampleCity: 'Santiago',
    region: 'Americas',
    dstPairAbbr: 'CLST'
  },
  {
    id: 'cet',
    abbr: 'CET',
    nameEn: 'Central European Time',
    nameEs: 'Hora de Europa Central',
    iana: 'Europe/Madrid',
    sampleCity: 'Madrid / Paris / Berlin / Rome',
    region: 'Europe',
    dstPairAbbr: 'CEST',
    disambiguationEn: 'Uses live Madrid/Paris offset (switches to CEST UTC+2 in summer).',
    disambiguationEs: 'Usa el horario vivo de Madrid/París (cambia a CEST UTC+2 en verano).'
  },
  {
    id: 'cest',
    abbr: 'CEST',
    nameEn: 'Central European Summer Time',
    nameEs: 'Hora de Verano de Europa Central',
    iana: 'Europe/Madrid',
    fixedOffsetMinutes: 120,
    sampleCity: 'Madrid / Paris (Summer)',
    region: 'Europe',
    dstPairAbbr: 'CET'
  },
  {
    id: 'bst',
    abbr: 'BST',
    nameEn: 'British Summer Time',
    nameEs: 'Hora de Verano Británica',
    iana: 'Europe/London',
    fixedOffsetMinutes: 60,
    sampleCity: 'London (Summer)',
    region: 'Europe',
    dstPairAbbr: 'GMT',
    disambiguationEn: 'BST can also mean Bangladesh Standard Time (UTC+6). Here it is British Summer Time UTC+1.',
    disambiguationEs: 'BST también puede ser Bangladesh (UTC+6). Aquí corresponde a Reino Unido UTC+1.'
  },
  {
    id: 'wet',
    abbr: 'WET',
    nameEn: 'Western European Time',
    nameEs: 'Hora de Europa Occidental',
    iana: 'Europe/Lisbon',
    sampleCity: 'Lisbon / Canary Islands',
    region: 'Europe',
    dstPairAbbr: 'WEST'
  },
  {
    id: 'eet',
    abbr: 'EET',
    nameEn: 'Eastern European Time',
    nameEs: 'Hora de Europa Oriental',
    iana: 'Europe/Athens',
    sampleCity: 'Athens / Helsinki / Bucharest',
    region: 'Europe',
    dstPairAbbr: 'EEST'
  },
  {
    id: 'gst',
    abbr: 'GST',
    nameEn: 'Gulf Standard Time',
    nameEs: 'Hora Estándar del Golfo',
    iana: 'Asia/Dubai',
    fixedOffsetMinutes: 240,
    sampleCity: 'Dubai / Abu Dhabi',
    region: 'Asia'
  },
  {
    id: 'ist',
    abbr: 'IST',
    nameEn: 'India Standard Time',
    nameEs: 'Hora Estándar de la India',
    iana: 'Asia/Kolkata',
    fixedOffsetMinutes: 330,
    sampleCity: 'New Delhi / Mumbai / Bengaluru',
    region: 'Asia',
    disambiguationEn: 'IST can also mean Irish Standard Time (UTC+1) or Israel Standard Time (UTC+2). Here it is India UTC+5:30.',
    disambiguationEs: 'IST también puede ser Irlanda (UTC+1) o Israel (UTC+2). Aquí corresponde a India UTC+5:30.'
  },
  {
    id: 'sgt',
    abbr: 'SGT',
    nameEn: 'Singapore Time',
    nameEs: 'Hora de Singapur',
    iana: 'Asia/Singapore',
    fixedOffsetMinutes: 480,
    sampleCity: 'Singapore / Hong Kong',
    region: 'Asia'
  },
  {
    id: 'cst-cn',
    abbr: 'CST (CN)',
    nameEn: 'China Standard Time',
    nameEs: 'Hora Estándar de China',
    iana: 'Asia/Shanghai',
    fixedOffsetMinutes: 480,
    sampleCity: 'Beijing / Shanghai',
    region: 'Asia'
  },
  {
    id: 'jst',
    abbr: 'JST',
    nameEn: 'Japan Standard Time',
    nameEs: 'Hora Estándar de Japón',
    iana: 'Asia/Tokyo',
    fixedOffsetMinutes: 540,
    sampleCity: 'Tokyo / Osaka',
    region: 'Asia'
  },
  {
    id: 'kst',
    abbr: 'KST',
    nameEn: 'Korea Standard Time',
    nameEs: 'Hora Estándar de Corea',
    iana: 'Asia/Seoul',
    fixedOffsetMinutes: 540,
    sampleCity: 'Seoul',
    region: 'Asia'
  },
  {
    id: 'aest',
    abbr: 'AEST',
    nameEn: 'Australian Eastern Time',
    nameEs: 'Hora del Este de Australia',
    iana: 'Australia/Sydney',
    sampleCity: 'Sydney / Melbourne',
    region: 'Oceania',
    dstPairAbbr: 'AEDT'
  },
  {
    id: 'nzst',
    abbr: 'NZST',
    nameEn: 'New Zealand Time',
    nameEs: 'Hora de Nueva Zelanda',
    iana: 'Pacific/Auckland',
    sampleCity: 'Auckland / Wellington',
    region: 'Oceania',
    dstPairAbbr: 'NZDT'
  }
];

export const POPULAR_TZ_PAIRS: Array<{ from: string; to: string; label: string }> = [
  { from: 'est', to: 'pst', label: 'EST → PST' },
  { from: 'est', to: 'cet', label: 'EST → CET' },
  { from: 'utc', to: 'est', label: 'UTC → EST' },
  { from: 'pst', to: 'ist', label: 'PST → IST' },
  { from: 'gmt', to: 'cst', label: 'GMT → CST' },
  { from: 'ast', to: 'cet', label: 'AST → CET' },
  { from: 'est', to: 'jst', label: 'EST → JST' }
];
