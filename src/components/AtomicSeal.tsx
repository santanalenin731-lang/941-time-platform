import React, { useEffect, useRef, useState } from 'react';
import { Atom, RefreshCw } from 'lucide-react';
import { useClock, useClockCalibration, resyncAtomicClock } from '../lib/useClock';
import { useLanguage, LanguageCode } from '../lib/i18n.tsx';

/**
 * "Sello Atómico" — 9:41's own take on atomic-time verification.
 * A compact seal that pulses on every TRUE second, opening a panel with a
 * deviation gauge for the user's device. Deliberately unlike Time.is (no banner sentence).
 */

interface AtomicStrings {
  seal: string;
  syncing: string;
  device: string;
  titleSynced: string;
  titleSyncing: string;
  titleDevice: string;
  exact: string;
  ahead: (s: string) => string;
  behind: (s: string) => string;
  behindLabel: string;
  aheadLabel: string;
  precision: string;
  source: string;
  latency: string;
  lastSync: string;
  ago: (s: string) => string;
  justNow: string;
  resync: string;
  note: string;
  deviceNote: string;
  open: string;
  secUnit: string;
  minUnit: string;
  msUnit: string;
}

const STRINGS: Record<LanguageCode, AtomicStrings> = {
  es: {
    seal: 'Hora atómica',
    syncing: 'Sincronizando',
    device: 'Reloj local',
    titleSynced: 'Sincronizado con hora atómica',
    titleSyncing: 'Sincronizando con hora atómica',
    titleDevice: 'Sin conexión con la hora atómica',
    exact: 'Tu reloj está exacto',
    ahead: (s) => `Tu dispositivo va ${s} s adelantado`,
    behind: (s) => `Tu dispositivo va ${s} s atrasado`,
    behindLabel: 'Atrasado',
    aheadLabel: 'Adelantado',
    precision: 'Precisión',
    source: 'Fuente',
    latency: 'Latencia de red',
    lastSync: 'Última sincronización',
    ago: (s) => `hace ${s}`,
    justNow: 'ahora mismo',
    resync: 'Volver a sincronizar',
    note: 'Servidores NTP referenciados a relojes atómicos y GPS. Todas las horas de Time 941 se calculan con esta referencia.',
    deviceNote: 'Mostrando la hora de tu dispositivo. Reintentaremos la sincronización automáticamente.',
    open: 'Ver detalles de la hora atómica',
    secUnit: 's',
    minUnit: 'min',
    msUnit: 'ms'
  },
  en: {
    seal: 'Atomic time',
    syncing: 'Syncing',
    device: 'Local clock',
    titleSynced: 'Synchronized with atomic time',
    titleSyncing: 'Synchronizing with atomic time',
    titleDevice: 'Atomic time unavailable',
    exact: 'Your clock is exact',
    ahead: (s) => `Your device is ${s} s ahead`,
    behind: (s) => `Your device is ${s} s behind`,
    behindLabel: 'Behind',
    aheadLabel: 'Ahead',
    precision: 'Accuracy',
    source: 'Source',
    latency: 'Network latency',
    lastSync: 'Last sync',
    ago: (s) => `${s} ago`,
    justNow: 'just now',
    resync: 'Sync again',
    note: 'NTP servers referenced to atomic clocks and GPS. Every time on Time 941 is computed from this reference.',
    deviceNote: 'Showing your device time. We will retry synchronization automatically.',
    open: 'Show atomic time details',
    secUnit: 's',
    minUnit: 'min',
    msUnit: 'ms'
  },
  pt: {
    seal: 'Hora atômica',
    syncing: 'Sincronizando',
    device: 'Relógio local',
    titleSynced: 'Sincronizado com a hora atômica',
    titleSyncing: 'Sincronizando com a hora atômica',
    titleDevice: 'Hora atômica indisponível',
    exact: 'Seu relógio está exato',
    ahead: (s) => `Seu dispositivo está ${s} s adiantado`,
    behind: (s) => `Seu dispositivo está ${s} s atrasado`,
    behindLabel: 'Atrasado',
    aheadLabel: 'Adiantado',
    precision: 'Precisão',
    source: 'Fonte',
    latency: 'Latência de rede',
    lastSync: 'Última sincronização',
    ago: (s) => `há ${s}`,
    justNow: 'agora mesmo',
    resync: 'Sincronizar novamente',
    note: 'Servidores NTP referenciados a relógios atômicos e GPS. Todos os horários do Time 941 são calculados com esta referência.',
    deviceNote: 'Exibindo a hora do seu dispositivo. Tentaremos sincronizar novamente de forma automática.',
    open: 'Ver detalhes da hora atômica',
    secUnit: 's',
    minUnit: 'min',
    msUnit: 'ms'
  },
  fr: {
    seal: 'Heure atomique',
    syncing: 'Synchronisation',
    device: 'Horloge locale',
    titleSynced: "Synchronisé sur l'heure atomique",
    titleSyncing: "Synchronisation avec l'heure atomique",
    titleDevice: 'Heure atomique indisponible',
    exact: 'Votre horloge est exacte',
    ahead: (s) => `Votre appareil avance de ${s} s`,
    behind: (s) => `Votre appareil retarde de ${s} s`,
    behindLabel: 'En retard',
    aheadLabel: 'En avance',
    precision: 'Précision',
    source: 'Source',
    latency: 'Latence réseau',
    lastSync: 'Dernière synchronisation',
    ago: (s) => `il y a ${s}`,
    justNow: "à l'instant",
    resync: 'Resynchroniser',
    note: "Serveurs NTP référencés sur des horloges atomiques et le GPS. Toutes les heures de Time 941 sont calculées à partir de cette référence.",
    deviceNote: "Affichage de l'heure de votre appareil. Nous réessaierons la synchronisation automatiquement.",
    open: "Voir les détails de l'heure atomique",
    secUnit: 's',
    minUnit: 'min',
    msUnit: 'ms'
  },
  ru: {
    seal: 'Атомное время',
    syncing: 'Синхронизация',
    device: 'Локальные часы',
    titleSynced: 'Синхронизировано с атомным временем',
    titleSyncing: 'Синхронизация с атомным временем',
    titleDevice: 'Атомное время недоступно',
    exact: 'Ваши часы точны',
    ahead: (s) => `Ваше устройство спешит на ${s} с`,
    behind: (s) => `Ваше устройство отстаёт на ${s} с`,
    behindLabel: 'Отстаёт',
    aheadLabel: 'Спешит',
    precision: 'Точность',
    source: 'Источник',
    latency: 'Задержка сети',
    lastSync: 'Последняя синхронизация',
    ago: (s) => `${s} назад`,
    justNow: 'только что',
    resync: 'Синхронизировать снова',
    note: 'NTP-серверы, привязанные к атомным часам и GPS. Всё время на Time 941 рассчитывается по этому эталону.',
    deviceNote: 'Показано время вашего устройства. Мы автоматически повторим синхронизацию.',
    open: 'Подробности атомного времени',
    secUnit: 'с',
    minUnit: 'мин',
    msUnit: 'мс'
  },
  zh: {
    seal: '原子时间',
    syncing: '同步中',
    device: '本地时钟',
    titleSynced: '已与原子时间同步',
    titleSyncing: '正在与原子时间同步',
    titleDevice: '无法获取原子时间',
    exact: '您的时钟很准确',
    ahead: (s) => `您的设备快了 ${s} 秒`,
    behind: (s) => `您的设备慢了 ${s} 秒`,
    behindLabel: '偏慢',
    aheadLabel: '偏快',
    precision: '精度',
    source: '来源',
    latency: '网络延迟',
    lastSync: '上次同步',
    ago: (s) => `${s}前`,
    justNow: '刚刚',
    resync: '重新同步',
    note: '以原子钟和 GPS 为基准的 NTP 服务器。Time 941 上的所有时间均依据此基准计算。',
    deviceNote: '正在显示您设备的时间。我们将自动重试同步。',
    open: '查看原子时间详情',
    secUnit: '秒',
    minUnit: '分钟',
    msUnit: '毫秒'
  },
  ja: {
    seal: '原子時刻',
    syncing: '同期中',
    device: 'ローカル時計',
    titleSynced: '原子時刻と同期済み',
    titleSyncing: '原子時刻と同期中',
    titleDevice: '原子時刻を取得できません',
    exact: 'お使いの時計は正確です',
    ahead: (s) => `お使いの端末は ${s} 秒進んでいます`,
    behind: (s) => `お使いの端末は ${s} 秒遅れています`,
    behindLabel: '遅れ',
    aheadLabel: '進み',
    precision: '精度',
    source: 'ソース',
    latency: 'ネットワーク遅延',
    lastSync: '最終同期',
    ago: (s) => `${s}前`,
    justNow: 'たった今',
    resync: '再同期',
    note: '原子時計と GPS を基準とする NTP サーバー。Time 941 のすべての時刻はこの基準で計算されます。',
    deviceNote: '端末の時刻を表示しています。自動的に再同期を試みます。',
    open: '原子時刻の詳細を表示',
    secUnit: '秒',
    minUnit: '分',
    msUnit: 'ミリ秒'
  },
  ar: {
    seal: 'التوقيت الذري',
    syncing: 'جارٍ المزامنة',
    device: 'الساعة المحلية',
    titleSynced: 'متزامن مع التوقيت الذري',
    titleSyncing: 'جارٍ المزامنة مع التوقيت الذري',
    titleDevice: 'التوقيت الذري غير متاح',
    exact: 'ساعتك دقيقة',
    ahead: (s) => `جهازك متقدم بمقدار ${s} ث`,
    behind: (s) => `جهازك متأخر بمقدار ${s} ث`,
    behindLabel: 'متأخر',
    aheadLabel: 'متقدم',
    precision: 'الدقة',
    source: 'المصدر',
    latency: 'زمن استجابة الشبكة',
    lastSync: 'آخر مزامنة',
    ago: (s) => `منذ ${s}`,
    justNow: 'الآن',
    resync: 'إعادة المزامنة',
    note: 'خوادم NTP مرجعها الساعات الذرية ونظام GPS. تُحسب جميع الأوقات في Time 941 وفق هذا المرجع.',
    deviceNote: 'يتم عرض وقت جهازك. سنعيد محاولة المزامنة تلقائيًا.',
    open: 'عرض تفاصيل التوقيت الذري',
    secUnit: 'ث',
    minUnit: 'د',
    msUnit: 'مللي ثانية'
  },
  hi: {
    seal: 'परमाणु समय',
    syncing: 'सिंक हो रहा है',
    device: 'स्थानीय घड़ी',
    titleSynced: 'परमाणु समय से सिंक',
    titleSyncing: 'परमाणु समय से सिंक हो रहा है',
    titleDevice: 'परमाणु समय उपलब्ध नहीं',
    exact: 'आपकी घड़ी सटीक है',
    ahead: (s) => `आपका डिवाइस ${s} सेकंड आगे है`,
    behind: (s) => `आपका डिवाइस ${s} सेकंड पीछे है`,
    behindLabel: 'पीछे',
    aheadLabel: 'आगे',
    precision: 'सटीकता',
    source: 'स्रोत',
    latency: 'नेटवर्क विलंब',
    lastSync: 'अंतिम सिंक',
    ago: (s) => `${s} पहले`,
    justNow: 'अभी',
    resync: 'फिर से सिंक करें',
    note: 'परमाणु घड़ियों और GPS पर आधारित NTP सर्वर। Time 941 पर दिखाया जाने वाला हर समय इसी संदर्भ से परिकलित होता है।',
    deviceNote: 'आपके डिवाइस का समय दिखाया जा रहा है। हम स्वचालित रूप से फिर से सिंक करने का प्रयास करेंगे।',
    open: 'परमाणु समय का विवरण देखें',
    secUnit: 'सेकंड',
    minUnit: 'मिनट',
    msUnit: 'मि.से.'
  },
  bn: {
    seal: 'পারমাণবিক সময়',
    syncing: 'সিঙ্ক হচ্ছে',
    device: 'স্থানীয় ঘড়ি',
    titleSynced: 'পারমাণবিক সময়ের সাথে সিঙ্ক করা',
    titleSyncing: 'পারমাণবিক সময়ের সাথে সিঙ্ক হচ্ছে',
    titleDevice: 'পারমাণবিক সময় পাওয়া যাচ্ছে না',
    exact: 'আপনার ঘড়ি নির্ভুল',
    ahead: (s) => `আপনার ডিভাইস ${s} সেকেন্ড এগিয়ে`,
    behind: (s) => `আপনার ডিভাইস ${s} সেকেন্ড পিছিয়ে`,
    behindLabel: 'পিছিয়ে',
    aheadLabel: 'এগিয়ে',
    precision: 'নির্ভুলতা',
    source: 'উৎস',
    latency: 'নেটওয়ার্ক বিলম্ব',
    lastSync: 'শেষ সিঙ্ক',
    ago: (s) => `${s} আগে`,
    justNow: 'এইমাত্র',
    resync: 'আবার সিঙ্ক করুন',
    note: 'পারমাণবিক ঘড়ি ও GPS-ভিত্তিক NTP সার্ভার। Time 941-এর প্রতিটি সময় এই মানদণ্ড থেকে গণনা করা হয়।',
    deviceNote: 'আপনার ডিভাইসের সময় দেখানো হচ্ছে। আমরা স্বয়ংক্রিয়ভাবে আবার সিঙ্ক করার চেষ্টা করব।',
    open: 'পারমাণবিক সময়ের বিবরণ দেখুন',
    secUnit: 'সেকেন্ড',
    minUnit: 'মিনিট',
    msUnit: 'মিলিসেকেন্ড'
  }
};

function formatAgo(ms: number, locale: string, t: AtomicStrings): string {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 5) return t.justNow;
  const rtf = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  if (s < 60) return t.ago(`${rtf.format(s)} ${t.secUnit}`);
  const m = Math.round(s / 60);
  return t.ago(`${rtf.format(m)} ${t.minUnit}`);
}

export const AtomicSeal: React.FC = () => {
  const { language, languageInfo } = useLanguage();
  const t = STRINGS[language] ?? STRINGS.en;
  const locale = languageInfo.locale;
  const cal = useClockCalibration();
  const nowTs = useClock();
  const [open, setOpen] = useState(false);
  const [resyncing, setResyncing] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleResync = async () => {
    setResyncing(true);
    try {
      await resyncAtomicClock();
    } finally {
      setResyncing(false);
    }
  };

  // Device deviation: positive => device AHEAD of atomic time
  const deviceDeviationMs = -cal.offsetMs;
  const isExact = cal.synced && Math.abs(deviceDeviationMs) <= Math.max(cal.accuracyMs, 30);
  const secondsFmt = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 3 });
  const deviationLabel = isExact
    ? t.exact
    : deviceDeviationMs > 0
      ? t.ahead(secondsFmt.format(Math.abs(deviceDeviationMs) / 1000))
      : t.behind(secondsFmt.format(Math.abs(deviceDeviationMs) / 1000));

  // Gauge scale: ±1 s by default, expands to the next whole second for larger deviations
  const scaleMs = Math.max(1000, Math.ceil(Math.abs(deviceDeviationMs) / 1000) * 1000);
  const markerPct = 50 + (deviceDeviationMs / scaleMs) * 50;
  const bandPct = Math.min(50, (Math.max(cal.accuracyMs, 30) / scaleMs) * 50);
  const scaleLabel = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(scaleMs / 1000);

  const status = cal.status;
  const sealText = status === 'synced' ? t.seal : status === 'syncing' ? t.syncing : t.device;
  const title = status === 'synced' ? t.titleSynced : status === 'syncing' ? t.titleSyncing : t.titleDevice;
  const tickKey = Math.floor(nowTs / 1000);

  return (
    <div className="atomic-seal-wrap" ref={wrapRef}>
      <button
        type="button"
        className="hero-meta-pill atomic-seal"
        data-status={status}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`${title}. ${t.open}`}
        title={title}
      >
        <span className="atomic-seal-icon" aria-hidden="true">
          {status === 'synced' && <span key={tickKey} className="atomic-seal-tick" />}
          <Atom size={13} />
        </span>
        <span className="atomic-seal-text">{sealText}</span>
        {status === 'synced' && <span className="atomic-seal-acc">±{cal.accuracyMs} {t.msUnit}</span>}
      </button>

      {open && (
        <div className="atomic-panel" role="dialog" aria-label={title}>
          <div className="atomic-panel-head">
            <span className="atomic-panel-badge" data-status={status} aria-hidden="true">
              <Atom size={16} />
            </span>
            <span className="atomic-panel-title">{title}</span>
          </div>

          {cal.synced ? (
            <>
              <p className="atomic-panel-verdict" data-exact={isExact}>
                {deviationLabel}
              </p>

              <div className="atomic-gauge" aria-hidden="true">
                <div className="atomic-gauge-track">
                  <span
                    className="atomic-gauge-band"
                    style={{ left: `${50 - bandPct}%`, width: `${bandPct * 2}%` }}
                  />
                  <span className="atomic-gauge-zero" />
                  <span
                    className="atomic-gauge-marker"
                    style={{ left: `${Math.min(100, Math.max(0, markerPct))}%` }}
                  />
                </div>
                <div className="atomic-gauge-labels">
                  <span>−{scaleLabel} {t.secUnit} · {t.behindLabel}</span>
                  <span>0</span>
                  <span>{t.aheadLabel} · +{scaleLabel} {t.secUnit}</span>
                </div>
              </div>

              <dl className="atomic-panel-grid">
                <div>
                  <dt>{t.precision}</dt>
                  <dd className="mono">±{cal.accuracyMs} {t.msUnit}</dd>
                </div>
                <div>
                  <dt>{t.latency}</dt>
                  <dd className="mono">{cal.rttMs} {t.msUnit}</dd>
                </div>
                <div>
                  <dt>{t.source}</dt>
                  <dd>{cal.source}</dd>
                </div>
                <div>
                  <dt>{t.lastSync}</dt>
                  <dd>{cal.lastSyncAt ? formatAgo(nowTs - cal.lastSyncAt, locale, t) : '—'}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="atomic-panel-note">{status === 'syncing' ? t.titleSyncing : t.deviceNote}</p>
          )}

          <div className="atomic-panel-foot">
            <button
              type="button"
              className="btn-secondary atomic-resync"
              onClick={handleResync}
              disabled={resyncing || status === 'syncing'}
            >
              <RefreshCw size={13} className={resyncing || status === 'syncing' ? 'atomic-spin' : undefined} aria-hidden="true" />
              <span>{t.resync}</span>
            </button>
          </div>
          <p className="atomic-panel-note">{t.note}</p>
        </div>
      )}
    </div>
  );
};
