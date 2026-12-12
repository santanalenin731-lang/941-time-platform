import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe, Sun, Compass, ArrowUpRight, MapPin } from 'lucide-react';
import { City, CITIES_DATABASE } from '../data/cities';
import {
  SINGLE_ZONE_COUNTRIES,
  MULTI_ZONE_CLIPS,
  SUBZONE_MASKS,
  SUBZONE_REGIONS,
  LngLatRing
} from '../data/worldTimeZones';
import {
  getSubsolarPoint,
  getOffsetMinutesForTimezone,
  getTimeInTimezoneAt,
  formatOffsetMinutes
} from '../lib/timeEngine';
import { useClock } from '../lib/useClock';
import { useLanguage, getTranslatedCity, getTranslatedCountry, LanguageCode } from '../lib/i18n.tsx';
import { ToolGuide } from './ToolGuide';

interface TimeZoneMapProps {
  is24Hour: boolean;
  activeCity: City;
  onSelectCity: (city: City, source?: string) => void;
}

interface MapStrings {
  title: string;
  subtitle: string;
  solarLayer: string;
  bandTime: string;
  citiesInZone: (count: number, band: string) => string;
  noCities: string;
  openCity: string;
  hint: string;
  chinaUnifiedNote: string;
  amLabel: string;
  pmLabel: string;
}

const UI_STRINGS: Record<LanguageCode, MapStrings> = {
  es: {
    title: 'Mapa de Husos Horarios',
    subtitle: 'Explora los husos horarios reales del mundo sobre el mapa plano con la curva solar día/noche en vivo.',
    solarLayer: 'Día / Noche solar',
    bandTime: 'Hora del huso',
    citiesInZone: (n, b) => `${n} ${n === 1 ? 'ciudad' : 'ciudades'} en ${b}`,
    noCities: 'Esta zona cubre principalmente océano o territorios sin ciudades principales registradas.',
    openCity: 'Ver reloj',
    hint: 'Pasa el cursor o toca cualquier país o franja del mapa',
    chinaUnifiedNote: 'China · Huso horario único en todo el país',
    amLabel: 'a.m.',
    pmLabel: 'p.m.'
  },
  en: {
    title: 'World Time Zone Map',
    subtitle: 'Explore real-world political time zones on a flat projection with the live solar day/night curve.',
    solarLayer: 'Solar Day / Night',
    bandTime: 'Zone time',
    citiesInZone: (n, b) => `${n} ${n === 1 ? 'city' : 'cities'} in ${b}`,
    noCities: 'This zone covers mostly ocean or territories without major listed cities.',
    openCity: 'Open clock',
    hint: 'Hover or tap any country, zone, or meridian on the map',
    chinaUnifiedNote: 'China · Single unified time zone nationwide',
    amLabel: 'AM',
    pmLabel: 'PM'
  },
  pt: {
    title: 'Mapa de Fusos Horários',
    subtitle: 'Explore os fusos horários reais do mundo no mapa plano com a curva solar dia/noite ao vivo.',
    solarLayer: 'Dia / Noite solar',
    bandTime: 'Hora do fuso',
    citiesInZone: (n, b) => `${n} ${n === 1 ? 'cidade' : 'cidades'} em ${b}`,
    noCities: 'Esta área cobre principalmente oceano ou regiões sem grandes cidades listadas.',
    openCity: 'Ver relógio',
    hint: 'Passe o cursor ou toque em qualquer país ou faixa do mapa',
    chinaUnifiedNote: 'China · Fuso horário único em todo o país',
    amLabel: 'AM',
    pmLabel: 'PM'
  },
  fr: {
    title: 'Carte des Fuseaux Horaires',
    subtitle: 'Explorez les véritables fuseaux horaires politiques du monde avec la courbe solaire jour/nuit en direct.',
    solarLayer: 'Jour / Nuit solaire',
    bandTime: 'Heure du fuseau',
    citiesInZone: (n, b) => `${n} ${n === 1 ? 'ville' : 'villes'} dans ${b}`,
    noCities: 'Cette zone couvre principalement des océans ou des régions sans grandes villes répertoriées.',
    openCity: 'Voir l’horloge',
    hint: 'Survolez ou touchez un pays ou une bande sur la carte',
    chinaUnifiedNote: 'Chine · Fuseau horaire unique dans tout le pays',
    amLabel: 'AM',
    pmLabel: 'PM'
  },
  ru: {
    title: 'Карта часовых поясов',
    subtitle: 'Изучайте реальные политические часовые пояса мира на плоской карте с живой линией дня и ночи.',
    solarLayer: 'День / Ночь',
    bandTime: 'Время пояса',
    citiesInZone: (n, b) => {
      const mod10 = n % 10;
      const mod100 = n % 100;
      const word =
        mod10 === 1 && mod100 !== 11
          ? 'город'
          : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)
            ? 'города'
            : 'городов';
      return `${n} ${word} в ${b}`;
    },
    noCities: 'Эта зона охватывает в основном океан или малонаселённые территории.',
    openCity: 'Открыть',
    hint: 'Наведите или нажмите на любую страну или пояс на карте',
    chinaUnifiedNote: 'Китай · Единый часовой пояс на всей территории',
    amLabel: 'ДП',
    pmLabel: 'ПП'
  },
  zh: {
    title: '世界时区地图',
    subtitle: '在平面世界地图上查看全球真实行政时区边界与实时太阳昼夜分界线。',
    solarLayer: '太阳昼夜',
    bandTime: '时区时间',
    citiesInZone: (n, b) => `${b} · ${n} 个城市`,
    noCities: '该区域主要覆盖海洋或暂无收录主要城市。',
    openCity: '查看时钟',
    hint: '在地图上悬停或轻触任意国家或时区',
    chinaUnifiedNote: '中国 · 全国统一使用东八区标准时间',
    amLabel: '上午',
    pmLabel: '下午'
  },
  ja: {
    title: '世界タイムゾーンマップ',
    subtitle: '平面の世界地図で実際のタイムゾーン境界とリアルタイムの昼夜境界線を確認できます。',
    solarLayer: '昼夜境界線',
    bandTime: '時間帯の時刻',
    citiesInZone: (n, b) => `${b} の都市 (${n})`,
    noCities: 'この地域は主に海洋または主要都市が未登録のエリアです。',
    openCity: '時計を開く',
    hint: '地図上の国やタイムゾーンにカーソルを合わせるかタップしてください',
    chinaUnifiedNote: '中国 · 全国統一タイムゾーン',
    amLabel: '午前',
    pmLabel: '午後'
  },
  ar: {
    title: 'خريطة المناطق الزمنية',
    subtitle: 'استكشف المناطق الزمنية الفعلية حول العالم على خريطة مسطحة مع منحنى الليل والنهار المباشر.',
    solarLayer: 'الليل / النهار الشمسي',
    bandTime: 'وقت المنطقة',
    citiesInZone: (n, b) => {
      if (n === 0) return `0 مدن في ${b}`;
      if (n === 1) return `مدينة واحدة في ${b}`;
      if (n === 2) return `مدينتان في ${b}`;
      const mod100 = n % 100;
      if (mod100 >= 3 && mod100 <= 10) return `${n} مدن في ${b}`;
      return `${n} مدينة في ${b}`;
    },
    noCities: 'تغطي هذه المنطقة في الغالب المحيط أو أقاليم بدون مدن رئيسية مسجلة.',
    openCity: 'عرض الساعة',
    hint: 'مرّر المؤشر أو المس أي دولة أو منطقة على الخريطة',
    chinaUnifiedNote: 'الصين · توقيت موحّد في جميع أنحاء البلاد',
    amLabel: 'ص',
    pmLabel: 'م'
  },
  hi: {
    title: 'विश्व समय क्षेत्र मानचित्र',
    subtitle: 'सपाट विश्व मानचित्र पर वास्तविक समय क्षेत्रों और लाइव दिन/रात वक्र को देखें।',
    solarLayer: 'सौर दिन / रात',
    bandTime: 'क्षेत्र समय',
    citiesInZone: (n, b) => `${b} में ${n} शहर`,
    noCities: 'यह क्षेत्र मुख्य रूप से महासागर या ऐसे इलाकों को कवर करता है जहाँ कोई प्रमुख सूचीबद्ध शहर नहीं है।',
    openCity: 'घड़ी खोलें',
    hint: 'मानचित्र पर किसी भी देश या समय क्षेत्र पर कर्सर ले जाएँ या टैप करें',
    chinaUnifiedNote: 'चीन · पूरे देश में एक ही मानक समय क्षेत्र',
    amLabel: 'सुबह',
    pmLabel: 'शाम'
  },
  bn: {
    title: 'বিশ্ব সময় অঞ্চল মানচিত্র',
    subtitle: 'সমতল বিশ্ব মানচিত্রে বিশ্বের প্রকৃত সময় অঞ্চল এবং সরাসরি দিন/রাতের বক্ররেখা দেখুন।',
    solarLayer: 'সৌর দিন / রাত',
    bandTime: 'অঞ্চলের সময়',
    citiesInZone: (n, b) => `${b}-এ ${n}টি শহর`,
    noCities: 'এই অঞ্চলটি মূলত মহাসাগর বা তালিকাভুক্ত প্রধান শহরবিহীন এলাকা নিয়ে গঠিত।',
    openCity: 'ঘড়ি দেখুন',
    hint: 'মানচিত্রের যেকোনো দেশ বা অঞ্চলে কার্সার রাখুন বা ট্যাপ করুন',
    chinaUnifiedNote: 'চীন · সারা দেশে একক অভিন্ন সময় অঞ্চল',
    amLabel: 'সকাল',
    pmLabel: 'বিকাল'
  }
};

const RULER_BANDS = Array.from({ length: 25 }, (_, i) => i - 12); // -12 .. +12
const CANVAS_W = 1440;
const CANVAS_H = 720;

interface BBox {
  minLng: number;
  minLat: number;
  maxLng: number;
  maxLat: number;
}

function computeRingsBBox(rings: LngLatRing[]): BBox {
  let minLng = 180;
  let minLat = 90;
  let maxLng = -180;
  let maxLat = -90;
  for (const ring of rings) {
    for (const [lng, lat] of ring) {
      if (lng < minLng) minLng = lng;
      if (lng > maxLng) maxLng = lng;
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
    }
  }
  return { minLng, minLat, maxLng, maxLat };
}

function pointInRing(lng: number, lat: number, ring: LngLatRing): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    if ((yi > lat) !== (yj > lat) && lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function pointInRings(lng: number, lat: number, rings: LngLatRing[], bbox: BBox): boolean {
  if (lng < bbox.minLng || lng > bbox.maxLng || lat < bbox.minLat || lat > bbox.maxLat) {
    return false;
  }
  return rings.some((ring) => pointInRing(lng, lat, ring));
}

function traceRings(ctx: CanvasRenderingContext2D, rings: LngLatRing[], w: number, h: number) {
  ctx.beginPath();
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i++) {
      const x = ((ring[i][0] + 180) / 360) * w;
      const y = ((90 - ring[i][1]) / 180) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
}

function formatLocalizedPeriod(period: string, t: MapStrings): string {
  const upper = period.trim().toUpperCase();
  if (upper === 'AM') return t.amLabel;
  if (upper === 'PM') return t.pmLabel;
  return period;
}

interface HoverTarget {
  offsetMins: number;
  source: 'land' | 'ocean';
  countryCode3?: string;
  iso2?: string;
  city?: City;
  xPct: number;
  yPct: number;
}

export const TimeZoneMap: React.FC<TimeZoneMapProps> = ({ is24Hour, activeCity, onSelectCity }) => {
  const { language, languageInfo } = useLanguage();
  const t = UI_STRINGS[language] ?? UI_STRINGS.en;
  const nowTs = useClock();
  const nowDate = useMemo(() => new Date(nowTs), [nowTs]);
  const minuteBucket = Math.floor(nowTs / 60_000);
  const solarBucket = Math.floor(nowTs / 15_000);

  const initialOffsetMins = useMemo(
    () => getOffsetMinutesForTimezone(activeCity.timezone, new Date()),
    [activeCity.timezone]
  );

  const [selectedOffsetMins, setSelectedOffsetMins] = useState<number>(initialOffsetMins);
  const [selectionSource, setSelectionSource] = useState<'land' | 'ruler' | 'ocean'>(
    activeCity.countryCode === 'CN' ? 'land' : 'land'
  );
  const [selectedCountry3, setSelectedCountry3] = useState<string | null>(
    activeCity.countryCode === 'CN' ? 'CHN' : null
  );
  const [selectedIso2, setSelectedIso2] = useState<string | null>(activeCity.countryCode);
  const [hoverTarget, setHoverTarget] = useState<HoverTarget | null>(null);
  const [showSolar, setShowSolar] = useState<boolean>(true);
  const [mapReady, setMapReady] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const baseCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mapImgRef = useRef<HTMLImageElement | null>(null);

  const displayOffsetMins = hoverTarget ? hoverTarget.offsetMins : selectedOffsetMins;
  const displaySource = hoverTarget ? hoverTarget.source : selectionSource;
  const displayCountry3 = hoverTarget ? hoverTarget.countryCode3 ?? null : selectedCountry3;
  const displayIso2 = hoverTarget ? hoverTarget.iso2 ?? null : selectedIso2;

  // Precompute geometry bounding boxes once
  const geoIndex = useMemo(() => {
    const single = SINGLE_ZONE_COUNTRIES.map((item) => ({
      ...item,
      bbox: computeRingsBBox(item.r)
    }));
    const multi = MULTI_ZONE_CLIPS.map((item) => ({
      ...item,
      bbox: computeRingsBBox(item.r)
    }));
    const masks = SUBZONE_MASKS.map((rings) => ({
      rings,
      bbox: computeRingsBBox(rings)
    }));
    return { single, multi, masks };
  }, []);

  // Precompute live UTC offset (minutes) for every country and sub-zone polygon (updates once/min)
  const liveZoneOffsets = useMemo(() => {
    const d = new Date(minuteBucket * 60_000);
    const singleOffsets = new Map<string, number>();
    for (const item of SINGLE_ZONE_COUNTRIES) {
      singleOffsets.set(item.c, getOffsetMinutesForTimezone(item.tz, d));
    }
    const subOffsets = SUBZONE_REGIONS.map((sub) => getOffsetMinutesForTimezone(sub.tz, d));
    const qldOffset = getOffsetMinutesForTimezone('Australia/Brisbane', d);
    const ntOffset = getOffsetMinutesForTimezone('Australia/Darwin', d);
    return { singleOffsets, subOffsets, qldOffset, ntOffset };
  }, [minuteBucket]);

  // Load flat Blue Marble equirectangular texture once
  useEffect(() => {
    const baseUrl = import.meta.env.BASE_URL.endsWith('/')
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      mapImgRef.current = img;
      setMapReady(true);
    };
    img.src = `${baseUrl}earth-blue-marble.jpg`;
  }, []);

  // Cities matching the active UTC offset
  const citiesInZone = useMemo(() => {
    const isFromEdgeRuler = !hoverTarget && selectionSource === 'ruler' && displayOffsetMins === 720;
    const matches = CITIES_DATABASE.filter((c) => {
      const m = getOffsetMinutesForTimezone(c.timezone, nowDate);
      if (isFromEdgeRuler) return m >= 720; // Includes UTC+12, +12:45, +13, +14
      return m === displayOffsetMins;
    });
    return matches.sort((a, b) => {
      if (a.id === activeCity.id) return -1;
      if (b.id === activeCity.id) return 1;
      return getTranslatedCity(a, language).localeCompare(getTranslatedCity(b, language));
    });
  }, [displayOffsetMins, hoverTarget, selectionSource, nowDate, activeCity.id, language]);

  // Cache Base Earth + Solar Day/Night layer so pointer moves are instantaneous (<1ms)
  useEffect(() => {
    let base = baseCanvasRef.current;
    if (!base) {
      base = document.createElement('canvas');
      base.width = CANVAS_W;
      base.height = CANVAS_H;
      baseCanvasRef.current = base;
    }
    const ctx = base.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    if (mapReady && mapImgRef.current) {
      ctx.drawImage(mapImgRef.current, 0, 0, CANVAS_W, CANVAS_H);
      ctx.fillStyle = 'rgba(6, 20, 38, 0.16)';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
      grad.addColorStop(0, '#0b2545');
      grad.addColorStop(0.5, '#133b6b');
      grad.addColorStop(1, '#0b2545');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    if (showSolar) {
      const sw = 360;
      const sh = 180;
      const subsolar = getSubsolarPoint(new Date(solarBucket * 15_000));
      const subLat = (subsolar.lat * Math.PI) / 180;
      const subLng = (subsolar.lng * Math.PI) / 180;
      const sinSubLat = Math.sin(subLat);
      const cosSubLat = Math.cos(subLat);

      const overlay = ctx.createImageData(sw, sh);
      const data = overlay.data;
      for (let py = 0; py < sh; py++) {
        const lat = (0.5 - py / sh) * Math.PI;
        const sinLat = Math.sin(lat);
        const cosLat = Math.cos(lat);
        for (let px = 0; px < sw; px++) {
          const lng = (px / sw - 0.5) * 2 * Math.PI;
          const sunDot = sinLat * sinSubLat + cosLat * cosSubLat * Math.cos(lng - subLng);
          if (sunDot < 0.08) {
            const nightT = Math.max(0, Math.min(1, (0.08 - sunDot) / 0.16));
            const twilight = Math.exp(-Math.pow(sunDot * 11, 2));
            const idx = (py * sw + px) * 4;
            data[idx] = Math.round(6 + twilight * 130);
            data[idx + 1] = Math.round(16 + twilight * 62);
            data[idx + 2] = Math.round(38 + twilight * 12);
            data[idx + 3] = Math.round(nightT * 145 + twilight * 45);
          }
        }
      }
      const off = document.createElement('canvas');
      off.width = sw;
      off.height = sh;
      const offCtx = off.getContext('2d');
      if (offCtx) {
        offCtx.putImageData(overlay, 0, 0);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(off, 0, 0, CANVAS_W, CANVAS_H);
        ctx.restore();
      }
    }
  }, [mapReady, showSolar, solarBucket]);

  // Draw interactive political time zone polygons, China highlight, meridian lines & city dots
  useEffect(() => {
    const canvas = canvasRef.current;
    const base = baseCanvasRef.current;
    if (!canvas || !base) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(base, 0, 0, w, h);

    // 1. Subtle 15° meridian divider lines + Equator
    const bandWidth = w / 24;
    for (let z = -12; z <= 12; z++) {
      const xStart = z === -12 ? 0 : (z + 11.5) * bandWidth;
      const bWidth = z === -12 || z === 12 ? bandWidth * 0.5 : bandWidth;

      // Only tint geometric vertical band when hovering open ocean or clicking ruler
      const isOceanSelected =
        (displaySource === 'ocean' || displaySource === 'ruler') &&
        displayOffsetMins % 60 === 0 &&
        z === Math.max(-12, Math.min(12, displayOffsetMins / 60));
      if (isOceanSelected) {
        ctx.fillStyle = 'rgba(88, 188, 255, 0.13)';
        ctx.fillRect(xStart, 0, bWidth, h);
      }

      if (z > -12) {
        ctx.beginPath();
        ctx.moveTo(xStart, 0);
        ctx.lineTo(xStart, h);
        ctx.strokeStyle = z === 0 || z === 1 ? 'rgba(88, 188, 255, 0.34)' : 'rgba(133, 206, 255, 0.14)';
        ctx.lineWidth = z === 0 || z === 1 ? 1.3 : 0.9;
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 7]);
    ctx.stroke();
    ctx.setLineDash([]);

    const isFromEdgeRuler = !hoverTarget && selectionSource === 'ruler' && displayOffsetMins === 720;
    const matchesDisplayOffset = (offset: number | undefined) => {
      if (offset === undefined) return false;
      if (isFromEdgeRuler) return offset >= 720;
      return offset === displayOffsetMins;
    };

    // 2. Subtle baseline country/time-zone borders across all land
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 210, 255, 0.2)';
    ctx.lineWidth = 0.85;
    for (const country of geoIndex.single) {
      traceRings(ctx, country.r, w, h);
      ctx.stroke();
    }
    for (const mc of geoIndex.multi) {
      traceRings(ctx, mc.r, w, h);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Highlight matching political single-zone countries (including China UTC+8 across 5 meridians!)
    let chinaCountry: (typeof geoIndex.single)[number] | null = null;
    for (const country of geoIndex.single) {
      if (country.c === 'CHN') {
        chinaCountry = country;
        continue;
      }
      const offset = liveZoneOffsets.singleOffsets.get(country.c);
      if (matchesDisplayOffset(offset)) {
        traceRings(ctx, country.r, w, h);
        ctx.fillStyle = 'rgba(88, 188, 255, 0.28)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    // 4. Highlight matching multi-zone sub-regions clipped cleanly inside each country's coastlines
    for (const mc of geoIndex.multi) {
      ctx.save();
      traceRings(ctx, mc.r, w, h);
      ctx.clip();

      for (let i = 0; i < SUBZONE_REGIONS.length; i++) {
        const sub = SUBZONE_REGIONS[i];
        if (!sub.cs.includes(mc.c)) continue;
        const mask = geoIndex.masks[sub.m];
        const baseOffset = liveZoneOffsets.subOffsets[i];

        if (mc.c === 'AUS' && sub.tz === 'Australia/Sydney') {
          // Split Queensland (North of -28.8°, UTC+10) from NSW/VIC/TAS (South of -28.8°, UTC+10/+11)
          const splitY = ((90 - -28.8) / 180) * h;
          if (matchesDisplayOffset(liveZoneOffsets.qldOffset)) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, w, splitY);
            ctx.clip();
            traceRings(ctx, mask.rings, w, h);
            ctx.fillStyle = 'rgba(88, 188, 255, 0.28)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
          }
          if (matchesDisplayOffset(baseOffset)) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, splitY, w, h - splitY);
            ctx.clip();
            traceRings(ctx, mask.rings, w, h);
            ctx.fillStyle = 'rgba(88, 188, 255, 0.28)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
          }
          continue;
        }

        if (mc.c === 'AUS' && sub.tz === 'Australia/Adelaide') {
          // Split Northern Territory (North of -26°, UTC+9:30) from South Australia (South of -26°, +9:30/+10:30)
          const splitY = ((90 - -26.0) / 180) * h;
          if (matchesDisplayOffset(liveZoneOffsets.ntOffset)) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, w, splitY);
            ctx.clip();
            traceRings(ctx, mask.rings, w, h);
            ctx.fillStyle = 'rgba(88, 188, 255, 0.28)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
          }
          if (matchesDisplayOffset(baseOffset)) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, splitY, w, h - splitY);
            ctx.clip();
            traceRings(ctx, mask.rings, w, h);
            ctx.fillStyle = 'rgba(88, 188, 255, 0.28)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
          }
          continue;
        }

        if (matchesDisplayOffset(baseOffset)) {
          traceRings(ctx, mask.rings, w, h);
          ctx.fillStyle = 'rgba(88, 188, 255, 0.28)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      ctx.restore();
    }

    // 5. Prominent unified highlight for China (UTC+8 across all 5 geographic meridians)
    if (chinaCountry && (displayOffsetMins === 480 || displayCountry3 === 'CHN')) {
      ctx.save();
      traceRings(ctx, chinaCountry.r, w, h);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.36)';
      ctx.fill();
      ctx.shadowColor = 'rgba(56, 189, 248, 0.85)';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = '#BAE6FD';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
    }

    // 6. Plot all 173 cities
    const inZoneIds = new Set(citiesInZone.map((c) => c.id));
    for (const c of CITIES_DATABASE) {
      const cx = ((c.lng + 180) / 360) * w;
      const cy = ((90 - c.lat) / 180) * h;
      const isActive = c.id === activeCity.id;
      const isHoveredCity = hoverTarget?.city?.id === c.id;
      const isInZone = inZoneIds.has(c.id);

      ctx.beginPath();
      ctx.arc(cx, cy, isHoveredCity ? 7.5 : isActive ? 6.5 : isInZone ? 4.4 : 2.5, 0, Math.PI * 2);
      ctx.fillStyle = isHoveredCity
        ? '#BAE6FD'
        : isActive
          ? '#58BCFF'
          : isInZone
            ? '#FFFFFF'
            : 'rgba(200, 230, 255, 0.45)';
      ctx.fill();

      if (isActive || isInZone || isHoveredCity) {
        ctx.lineWidth = isActive || isHoveredCity ? 2.2 : 1.1;
        ctx.strokeStyle = isActive || isHoveredCity ? '#FFFFFF' : 'rgba(6, 20, 38, 0.75)';
        ctx.stroke();
      }
    }
  }, [
    geoIndex,
    liveZoneOffsets,
    displayOffsetMins,
    displaySource,
    displayCountry3,
    hoverTarget,
    selectionSource,
    citiesInZone,
    activeCity.id,
    mapReady,
    showSolar,
    solarBucket
  ]);

  const inspectPointer = (clientX: number, clientY: number): HoverTarget | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;

    const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const lng = relX * 360 - 180;
    const lat = 90 - relY * 180;

    // 1. Check nearest city dot first (within ~1.2% of canvas width)
    const cxTarget = relX * CANVAS_W;
    const cyTarget = relY * CANVAS_H;
    let nearestCity: City | undefined;
    let nearestDistSq = 18 * 18;
    for (const c of CITIES_DATABASE) {
      const cx = ((c.lng + 180) / 360) * CANVAS_W;
      const cy = ((90 - c.lat) / 180) * CANVAS_H;
      const dSq = (cx - cxTarget) ** 2 + (cy - cyTarget) ** 2;
      if (dSq < nearestDistSq) {
        nearestDistSq = dSq;
        nearestCity = c;
      }
    }

    if (nearestCity) {
      const offsetMins = getOffsetMinutesForTimezone(nearestCity.timezone, nowDate);
      return {
        offsetMins,
        source: 'land',
        countryCode3: nearestCity.countryCode === 'CN' ? 'CHN' : undefined,
        iso2: nearestCity.countryCode,
        city: nearestCity,
        xPct: relX * 100,
        yPct: relY * 100
      };
    }

    // 2. Check single-zone country polygons (includes all of China as UTC+8!)
    for (const country of geoIndex.single) {
      if (pointInRings(lng, lat, country.r, country.bbox)) {
        const offsetMins = liveZoneOffsets.singleOffsets.get(country.c) ?? 0;
        return {
          offsetMins,
          source: 'land',
          countryCode3: country.c,
          iso2: country.iso2,
          xPct: relX * 100,
          yPct: relY * 100
        };
      }
    }

    // 3. Check multi-zone countries clipped sub-regions
    for (const mc of geoIndex.multi) {
      if (!pointInRings(lng, lat, mc.r, mc.bbox)) continue;

      for (let i = 0; i < SUBZONE_REGIONS.length; i++) {
        const sub = SUBZONE_REGIONS[i];
        if (!sub.cs.includes(mc.c)) continue;
        const mask = geoIndex.masks[sub.m];
        if (!pointInRings(lng, lat, mask.rings, mask.bbox)) continue;

        let offsetMins = liveZoneOffsets.subOffsets[i];
        if (mc.c === 'AUS' && sub.tz === 'Australia/Sydney' && lat > -28.8) {
          offsetMins = liveZoneOffsets.qldOffset;
        } else if (mc.c === 'AUS' && sub.tz === 'Australia/Adelaide' && lat > -26.0) {
          offsetMins = liveZoneOffsets.ntOffset;
        }
        return {
          offsetMins,
          source: 'land',
          countryCode3: mc.c,
          iso2: mc.iso2,
          xPct: relX * 100,
          yPct: relY * 100
        };
      }

      // Coastal edge fallback inside multi-zone country
      const fallbackBand = Math.max(-12, Math.min(12, Math.round(lng / 15)));
      return {
        offsetMins: fallbackBand * 60,
        source: 'land',
        countryCode3: mc.c,
        iso2: mc.iso2,
        xPct: relX * 100,
        yPct: relY * 100
      };
    }

    // 4. Open ocean meridian fallback
    const band = Math.max(-12, Math.min(12, Math.round(lng / 15)));
    return {
      offsetMins: band * 60,
      source: 'ocean',
      xPct: relX * 100,
      yPct: relY * 100
    };
  };

  const bandTime = useMemo(
    () =>
      getTimeInTimezoneAt(
        'UTC',
        new Date(nowTs + displayOffsetMins * 60_000),
        is24Hour,
        true,
        languageInfo.locale
      ),
    [nowTs, displayOffsetMins, is24Hour, languageInfo.locale]
  );

  const zoneLabel = formatOffsetMinutes(displayOffsetMins);
  const showChinaNote = displayCountry3 === 'CHN' || displayOffsetMins === 480;
  const hoveredCountryLabel =
    displayIso2 && !showChinaNote ? getTranslatedCountry(displayIso2, languageInfo.locale, '') : '';

  const hoveredCityTime = useMemo(() => {
    if (!hoverTarget?.city) return null;
    return getTimeInTimezoneAt(hoverTarget.city.timezone, nowDate, is24Hour, false, languageInfo.locale);
  }, [hoverTarget, nowDate, is24Hour, languageInfo.locale]);

  return (
    <section className="tzmap-section" aria-label={t.title}>
      <header className="tzmap-header">
        <div>
          <h1 className="tzmap-title">
            <Globe size={22} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <span>{t.title}</span>
          </h1>
          <p className="tzmap-subtitle">{t.subtitle}</p>
        </div>

        <div className="tzmap-controls">
          <button
            type="button"
            className="globe-pill"
            aria-pressed={showSolar}
            onClick={() => setShowSolar((v) => !v)}
            style={{
              cursor: 'pointer',
              color: showSolar ? 'var(--accent-primary)' : 'var(--ink-secondary)',
              borderColor: showSolar ? 'var(--accent-border)' : 'var(--border-subtle)',
              background: showSolar ? 'var(--accent-soft)' : undefined
            }}
          >
            <Sun size={13} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
            <span>{t.solarLayer}</span>
          </button>
        </div>
      </header>

      {/* Active Zone Live Readout */}
      <div className="tzmap-readout-card">
        <div className="tzmap-readout-main">
          <span className="tzmap-band-badge mono">{zoneLabel}</span>
          <span className="tzmap-band-clock mono tabular-nums" title={t.bandTime}>
            {bandTime.timeDigits}
            {!is24Hour && bandTime.period ? ` ${formatLocalizedPeriod(bandTime.period, t)}` : ''}
          </span>
          <span className="tzmap-band-date">{bandTime.dateString}</span>
          {showChinaNote ? (
            <span className="tzmap-zone-pill">{t.chinaUnifiedNote}</span>
          ) : (
            hoveredCountryLabel && <span className="tzmap-zone-pill">{hoveredCountryLabel}</span>
          )}
        </div>
        <span className="tzmap-hint">{t.hint}</span>
      </div>

      {/* Flat 2D Equirectangular Map with Real Political Time Zones */}
      <div className="tzmap-frame">
        <div className="tzmap-ruler" aria-hidden="true">
          {RULER_BANDS.map((z) => {
            const isActive =
              displayOffsetMins === z * 60 || (z === 12 && displayOffsetMins > 720);
            const isEdge = z === -12 || z === 12;
            return (
              <button
                key={z}
                type="button"
                className={`tzmap-ruler-cell mono${isEdge ? ' tzmap-ruler-cell--edge' : ''}`}
                data-active={isActive}
                onClick={() => {
                  setSelectedOffsetMins(z * 60);
                  setSelectionSource('ruler');
                  setSelectedCountry3(z === 8 ? 'CHN' : null);
                  setSelectedIso2(z === 8 ? 'CN' : null);
                }}
              >
                {z > 0 ? `+${z}` : z}
              </button>
            );
          })}
        </div>

        <div className="tzmap-canvas-wrap">
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            className="tzmap-canvas"
            onPointerMove={(e) => {
              const target = inspectPointer(e.clientX, e.clientY);
              if (target) setHoverTarget(target);
            }}
            onPointerLeave={() => setHoverTarget(null)}
            onClick={(e) => {
              const target = inspectPointer(e.clientX, e.clientY);
              if (!target) return;
              setSelectedOffsetMins(target.offsetMins);
              setSelectionSource(target.source);
              setSelectedCountry3(target.countryCode3 ?? null);
              setSelectedIso2(target.iso2 ?? null);
            }}
          />

          {hoverTarget && (hoverTarget.city || hoverTarget.iso2) && (
            <div
              className="tzmap-tooltip"
              style={{
                left: `${Math.min(84, Math.max(16, hoverTarget.xPct))}%`,
                top: `${Math.max(18, hoverTarget.yPct)}%`
              }}
            >
              {hoverTarget.city && hoveredCityTime ? (
                <>
                  <span className="tzmap-tooltip-title">
                    <span>{getTranslatedCity(hoverTarget.city, language)}</span>
                    <span className="mono" style={{ color: '#7dd3fc' }}>
                      {hoveredCityTime.timeDigits}
                      {!is24Hour && hoveredCityTime.period
                        ? ` ${formatLocalizedPeriod(hoveredCityTime.period, t)}`
                        : ''}
                    </span>
                  </span>
                  <span className="tzmap-tooltip-sub">
                    <span>
                      {getTranslatedCountry(
                        hoverTarget.city.countryCode,
                        languageInfo.locale,
                        hoverTarget.city.country
                      )}
                    </span>
                    <span className="mono">· {formatOffsetMinutes(hoverTarget.offsetMins)}</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="tzmap-tooltip-title">
                    <span>
                      {hoverTarget.countryCode3 === 'CHN'
                        ? t.chinaUnifiedNote
                        : getTranslatedCountry(hoverTarget.iso2 || '', languageInfo.locale, '')}
                    </span>
                  </span>
                  <span className="tzmap-tooltip-sub mono">
                    {formatOffsetMinutes(hoverTarget.offsetMins)} · {bandTime.timeDigits}
                    {!is24Hour && bandTime.period
                      ? ` ${formatLocalizedPeriod(bandTime.period, t)}`
                      : ''}
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Cities in Selected Zone */}
      <div className="tzmap-cities-block">
        <h2 className="tzmap-cities-heading">
          <Compass size={16} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <span>{t.citiesInZone(citiesInZone.length, zoneLabel)}</span>
        </h2>

        {citiesInZone.length === 0 ? (
          <p className="tzmap-empty">{t.noCities}</p>
        ) : (
          <div className="tzmap-cities-grid">
            {citiesInZone.map((c) => {
              const cTime = getTimeInTimezoneAt(
                c.timezone,
                nowDate,
                is24Hour,
                false,
                languageInfo.locale
              );
              const offsetMins = getOffsetMinutesForTimezone(c.timezone, nowDate);
              return (
                <button
                  key={c.id}
                  type="button"
                  className="tzmap-city-card"
                  data-active={c.id === activeCity.id}
                  onClick={() => onSelectCity(c, 'tz_map')}
                >
                  <div className="tzmap-city-top">
                    <span className="tzmap-city-name">
                      <MapPin
                        size={13}
                        style={{ color: 'var(--accent-primary)', flexShrink: 0 }}
                        aria-hidden="true"
                      />
                      <span>{getTranslatedCity(c, language)}</span>
                    </span>
                    <span className="mono tzmap-city-offset">{formatOffsetMinutes(offsetMins)}</span>
                  </div>
                  <div className="tzmap-city-sub">
                    <span>{getTranslatedCountry(c.countryCode, languageInfo.locale, c.country)}</span>
                  </div>
                  <div className="tzmap-city-bottom">
                    <span className="mono tabular-nums tzmap-city-time">
                      {cTime.timeDigits}
                      {!is24Hour && cTime.period
                        ? ` ${formatLocalizedPeriod(cTime.period, t)}`
                        : ''}
                    </span>
                    <span className="tzmap-city-go">
                      <span>{t.openCity}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <ToolGuide toolId="tz-map" />
    </section>
  );
};
