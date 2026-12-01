import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe, Sun, Compass, ArrowUpRight, MapPin } from 'lucide-react';
import { City, CITIES_DATABASE } from '../data/cities';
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
}

const UI_STRINGS: Record<LanguageCode, MapStrings> = {
  es: {
    title: 'Mapa de Husos Horarios',
    subtitle: 'Explora los 24 husos horarios en proyección plana con la curva solar día/noche en vivo.',
    solarLayer: 'Día / Noche solar',
    bandTime: 'Hora de la franja',
    citiesInZone: (n, b) => `${n} ${n === 1 ? 'ciudad' : 'ciudades'} en ${b}`,
    noCities: 'Esta franja cubre principalmente océano o territorios sin ciudades principales registradas.',
    openCity: 'Ver reloj',
    hint: 'Haz clic o pasa el cursor sobre cualquier franja del mapa'
  },
  en: {
    title: 'World Time Zone Map',
    subtitle: 'Explore all 24 time zones on a flat projection with the live solar day/night curve.',
    solarLayer: 'Solar Day / Night',
    bandTime: 'Band time',
    citiesInZone: (n, b) => `${n} ${n === 1 ? 'city' : 'cities'} in ${b}`,
    noCities: 'This meridian band covers mostly ocean or regions without major listed cities.',
    openCity: 'Open clock',
    hint: 'Hover or tap any vertical band on the map'
  },
  pt: {
    title: 'Mapa de Fusos Horários',
    subtitle: 'Explore os 24 fusos horários em projeção plana com a curva solar dia/noite ao vivo.',
    solarLayer: 'Dia / Noite solar',
    bandTime: 'Hora da faixa',
    citiesInZone: (n, b) => `${n} ${n === 1 ? 'cidade' : 'cidades'} em ${b}`,
    noCities: 'Esta faixa cobre principalmente oceano ou regiões sem grandes cidades listadas.',
    openCity: 'Ver relógio',
    hint: 'Passe o cursor ou toque em qualquer faixa do mapa'
  },
  fr: {
    title: 'Carte des Fuseaux Horaires',
    subtitle: 'Explorez les 24 fuseaux horaires sur une projection plane avec la courbe solaire jour/nuit en direct.',
    solarLayer: 'Jour / Nuit solaire',
    bandTime: 'Heure du fuseau',
    citiesInZone: (n, b) => `${n} ${n === 1 ? 'ville' : 'villes'} en ${b}`,
    noCities: 'Ce fuseau couvre principalement des océans ou des zones sans grandes villes répertoriées.',
    openCity: 'Voir horloge',
    hint: 'Survolez ou touchez une bande sur la carte'
  },
  ru: {
    title: 'Карта часовых поясов',
    subtitle: 'Изучайте 24 часовых пояса на плоской карте мира с живой линией дня и ночи.',
    solarLayer: 'День / Ночь',
    bandTime: 'Время пояса',
    citiesInZone: (n, b) => `${n} гор. в ${b}`,
    noCities: 'Этот меридиан проходит в основном по океану или малонаселённым районам.',
    openCity: 'Открыть',
    hint: 'Наведите или нажмите на любой пояс на карте'
  },
  zh: {
    title: '世界时区地图',
    subtitle: '在平面世界地图上查看 24 个标准时区及实时太阳昼夜分界线。',
    solarLayer: '太阳昼夜',
    bandTime: '时区时间',
    citiesInZone: (n, b) => `${b} · ${n} 个城市`,
    noCities: '该经度带主要覆盖海洋或暂无收录主要城市。',
    openCity: '查看时钟',
    hint: '在地图上悬停或轻触任意时区带'
  },
  ja: {
    title: '世界タイムゾーンマップ',
    subtitle: '平面の世界地図で 24 の時間帯とリアルタイムの昼夜境界線を確認できます。',
    solarLayer: '昼夜境界線',
    bandTime: '時間帯の時刻',
    citiesInZone: (n, b) => `${b} の都市 (${n})`,
    noCities: 'この経度帯は主に海洋または主要都市が未登録の地域です。',
    openCity: '時計を開く',
    hint: '地図上の任意の帯にカーソルを合わせるかタップしてください'
  },
  ar: {
    title: 'خريطة المناطق الزمنية',
    subtitle: 'استكشف المناطق الزمنية الـ 24 على خريطة مسطحة مع منحنى الليل والنهار المباشر.',
    solarLayer: 'الليل / النهار الشمسي',
    bandTime: 'وقت النطاق',
    citiesInZone: (n, b) => `${n} مدينة في ${b}`,
    noCities: 'يغطي هذا النطاق في الغالب المحيط أو مناطق بدون مدن رئيسية مسجلة.',
    openCity: 'عرض الساعة',
    hint: 'مرّر المؤشر أو المس أي نطاق عمودي على الخريطة'
  },
  hi: {
    title: 'विश्व समय क्षेत्र मानचित्र',
    subtitle: 'सपाट विश्व मानचित्र पर सभी 24 समय क्षेत्रों और लाइव दिन/रात वक्र को देखें।',
    solarLayer: 'सौर दिन / रात',
    bandTime: 'क्षेत्र समय',
    citiesInZone: (n, b) => `${b} में ${n} शहर`,
    noCities: 'यह क्षेत्र मुख्य रूप से महासागर या प्रमुख सूचीबद्ध शहरों से रहित क्षेत्र है।',
    openCity: 'घड़ी खोलें',
    hint: 'मानचित्र पर किसी भी ऊर्ध्वाधर पट्टी पर होवर या टैप करें'
  },
  bn: {
    title: 'বিশ্ব সময় অঞ্চল মানচিত্র',
    subtitle: 'সমতল বিশ্ব মানচিত্রে ২৪টি সময় অঞ্চল এবং সরাসরি দিন/রাতের বক্ররেখা দেখুন।',
    solarLayer: 'সৌর দিন / রাত',
    bandTime: 'অঞ্চলের সময়',
    citiesInZone: (n, b) => `${b}-এ ${n}টি শহর`,
    noCities: 'এই অংশটি মূলত সমুদ্র বা তালিকাভুক্ত প্রধান শহরবিহীন অঞ্চল।',
    openCity: 'ঘড়ি দেখুন',
    hint: 'মানচিত্রের যেকোনো উল্লম্ব ব্যান্ডে হোভার বা ট্যাপ করুন'
  }
};

const BANDS = Array.from({ length: 25 }, (_, i) => i - 12); // -12 .. +12

function formatBandLabel(h: number): string {
  if (h === 0) return 'UTC 0';
  return h > 0 ? `UTC+${h}` : `UTC${h}`;
}

export const TimeZoneMap: React.FC<TimeZoneMapProps> = ({ is24Hour, activeCity, onSelectCity }) => {
  const { language, languageInfo } = useLanguage();
  const t = UI_STRINGS[language] ?? UI_STRINGS.en;
  const nowTs = useClock();
  const nowDate = useMemo(() => new Date(nowTs), [nowTs]);

  const initialBand = useMemo(() => {
    const mins = getOffsetMinutesForTimezone(activeCity.timezone, new Date());
    return Math.max(-12, Math.min(12, Math.round(mins / 60)));
  }, [activeCity.timezone]);

  const [selectedBand, setSelectedBand] = useState<number>(initialBand);
  const [hoveredBand, setHoveredBand] = useState<number | null>(null);
  const [showSolar, setShowSolar] = useState<boolean>(true);
  const [mapReady, setMapReady] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mapImgRef = useRef<HTMLImageElement | null>(null);

  const displayBand = hoveredBand ?? selectedBand;

  // Load flat Blue Marble texture once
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

  // Cities matching the displayed UTC band (exact hour or half-hour within ±35 min)
  const citiesInBand = useMemo(() => {
    const targetMins = displayBand * 60;
    return CITIES_DATABASE.filter((c) => {
      const m = getOffsetMinutesForTimezone(c.timezone, nowDate);
      if (displayBand === 12 || displayBand === -12) {
        return Math.abs(m - targetMins) <= 35 || Math.abs(m + targetMins) <= 35;
      }
      return Math.abs(m - targetMins) <= 35;
    });
  }, [displayBand, nowDate]);

  // Draw the flat 2D Time Zone Map
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // 1. Base flat Earth image (or fallback ocean gradient)
    if (mapReady && mapImgRef.current) {
      ctx.drawImage(mapImgRef.current, 0, 0, w, h);
      // Slight contrast/saturation boost for crisp map readability
      ctx.fillStyle = 'rgba(6, 20, 38, 0.14)';
      ctx.fillRect(0, 0, w, h);
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#0b2545');
      grad.addColorStop(0.5, '#133b6b');
      grad.addColorStop(1, '#0b2545');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Real-time solar day/night curve on flat equirectangular projection
    if (showSolar) {
      const subsolar = getSubsolarPoint(nowDate);
      const subLat = (subsolar.lat * Math.PI) / 180;
      const subLng = (subsolar.lng * Math.PI) / 180;
      const sinSubLat = Math.sin(subLat);
      const cosSubLat = Math.cos(subLat);

      const overlay = ctx.createImageData(w, h);
      const data = overlay.data;
      // Sample every 2px horizontally/vertically? No, w=1200 h=600 is fast enough or step by 2 for 60fps
      // Actually at w=960, h=480, direct loop is ~460k pixels (~3ms), or we can use step=2 (115k, <1ms)
      for (let py = 0; py < h; py += 2) {
        const lat = ((0.5 - py / h) * Math.PI);
        const sinLat = Math.sin(lat);
        const cosLat = Math.cos(lat);
        for (let px = 0; px < w; px += 2) {
          const lng = ((px / w) - 0.5) * 2 * Math.PI;
          const sunDot = sinLat * sinSubLat + cosLat * cosSubLat * Math.cos(lng - subLng);

          let r = 0, g = 0, b = 0, a = 0;
          if (sunDot < 0.08) {
            // Smooth transition from twilight (-0.08..0.08) to night
            const nightT = Math.max(0, Math.min(1, (0.08 - sunDot) / 0.16));
            const twilight = Math.exp(-Math.pow(sunDot * 11, 2));
            r = Math.round(6 + twilight * 130);
            g = Math.round(16 + twilight * 62);
            b = Math.round(38 + twilight * 12);
            a = Math.round(nightT * 145 + twilight * 45);
          }

          if (a > 0) {
            for (let dy = 0; dy < 2 && py + dy < h; dy++) {
              for (let dx = 0; dx < 2 && px + dx < w; dx++) {
                const idx = ((py + dy) * w + (px + dx)) * 4;
                data[idx] = r;
                data[idx + 1] = g;
                data[idx + 2] = b;
                data[idx + 3] = a;
              }
            }
          }
        }
      }
      // Put via offscreen canvas so alpha-blending composites over the Earth image
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const offCtx = off.getContext('2d');
      if (offCtx) {
        offCtx.putImageData(overlay, 0, 0);
        ctx.drawImage(off, 0, 0);
      }
    }

    // 3. 24 Vertical Time Zone Bands (15 deg each; -12 and +12 are 7.5 deg half-bands at edges)
    const bandWidth = w / 24;
    for (let z = -12; z <= 12; z++) {
      const xStart = z === -12 ? 0 : (z + 11.5) * bandWidth;
      const bWidth = z === -12 || z === 12 ? bandWidth * 0.5 : bandWidth;
      const isSelected = z === displayBand;

      if (isSelected) {
        ctx.fillStyle = 'rgba(88, 188, 255, 0.24)';
        ctx.fillRect(xStart, 0, bWidth, h);
        ctx.strokeStyle = 'rgba(88, 188, 255, 0.92)';
        ctx.lineWidth = 2;
        ctx.strokeRect(xStart + 0.5, 1, Math.max(1, bWidth - 1), h - 2);
      } else if (Math.abs(z) % 2 === 1) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
        ctx.fillRect(xStart, 0, bWidth, h);
      }

      // Meridian divider line
      if (z > -12) {
        ctx.beginPath();
        ctx.moveTo(xStart, 0);
        ctx.lineTo(xStart, h);
        ctx.strokeStyle = z === 0 || z === 1 ? 'rgba(88, 188, 255, 0.45)' : 'rgba(133, 206, 255, 0.22)';
        ctx.lineWidth = z === 0 || z === 1 ? 1.5 : 1;
        ctx.stroke();
      }
    }

    // Equator subtle guide
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 6]);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4. Plot cities on the flat map
    const inBandIds = new Set(citiesInBand.map((c) => c.id));
    for (const c of CITIES_DATABASE) {
      const cx = ((c.lng + 180) / 360) * w;
      const cy = ((90 - c.lat) / 180) * h;
      const isActiveCity = c.id === activeCity.id;
      const isInBand = inBandIds.has(c.id);

      ctx.beginPath();
      ctx.arc(cx, cy, isActiveCity ? 5.5 : isInBand ? 3.5 : 2, 0, Math.PI * 2);
      ctx.fillStyle = isActiveCity
        ? '#58BCFF'
        : isInBand
          ? '#FFFFFF'
          : 'rgba(200, 230, 255, 0.45)';
      ctx.fill();

      if (isActiveCity || isInBand) {
        ctx.lineWidth = isActiveCity ? 2 : 1;
        ctx.strokeStyle = isActiveCity ? '#FFFFFF' : 'rgba(6, 20, 38, 0.7)';
        ctx.stroke();
      }
    }
  }, [mapReady, showSolar, nowDate, displayBand, citiesInBand, activeCity.id]);

  const bandFromClientX = (clientX: number): number | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return null;
    const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const lng = relX * 360 - 180;
    return Math.max(-12, Math.min(12, Math.round(lng / 15)));
  };

  const bandTime = useMemo(
    () => getTimeInTimezoneAt('UTC', new Date(nowTs + displayBand * 3600_000), is24Hour, true, languageInfo.locale),
    [nowTs, displayBand, is24Hour, languageInfo.locale]
  );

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

      {/* Active Band Live Readout */}
      <div className="tzmap-readout-card">
        <div className="tzmap-readout-main">
          <span className="tzmap-band-badge mono">{formatBandLabel(displayBand)}</span>
          <span className="tzmap-band-clock mono tabular-nums">
            {bandTime.timeDigits}
            {!is24Hour && bandTime.period ? ` ${bandTime.period}` : ''}
          </span>
          <span className="tzmap-band-date">{bandTime.dateString}</span>
        </div>
        <span className="tzmap-hint">{t.hint}</span>
      </div>

      {/* Flat 2D Equirectangular Map */}
      <div className="tzmap-frame">
        <div className="tzmap-ruler" aria-hidden="true">
          {BANDS.map((z) => (
            <button
              key={z}
              type="button"
              className="tzmap-ruler-cell mono"
              data-active={z === displayBand}
              onClick={() => setSelectedBand(z)}
            >
              {z > 0 ? `+${z}` : z}
            </button>
          ))}
        </div>

        <canvas
          ref={canvasRef}
          width={960}
          height={480}
          className="tzmap-canvas"
          onPointerMove={(e) => {
            const b = bandFromClientX(e.clientX);
            if (b !== null) setHoveredBand(b);
          }}
          onPointerLeave={() => setHoveredBand(null)}
          onClick={(e) => {
            const b = bandFromClientX(e.clientX);
            if (b !== null) setSelectedBand(b);
          }}
        />
      </div>

      {/* Cities in Selected Band */}
      <div className="tzmap-cities-block">
        <h2 className="tzmap-cities-heading">
          <Compass size={16} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <span>{t.citiesInZone(citiesInBand.length, formatBandLabel(displayBand))}</span>
        </h2>

        {citiesInBand.length === 0 ? (
          <p className="tzmap-empty">{t.noCities}</p>
        ) : (
          <div className="tzmap-cities-grid">
            {citiesInBand.map((c) => {
              const cTime = getTimeInTimezoneAt(c.timezone, nowDate, is24Hour, false, languageInfo.locale);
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
                      <MapPin size={13} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} aria-hidden="true" />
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
                      {!is24Hour && cTime.period ? ` ${cTime.period}` : ''}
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
