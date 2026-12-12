import { useState, useEffect, useRef, useCallback } from 'react';
import type { LanguageCode } from './i18n';

const ALARM_FALLBACK_LABELS: Record<LanguageCode, string> = {
  es: 'Alarma',
  en: 'Alarm',
  zh: '闹钟',
  hi: 'अलार्म',
  ar: 'المنبّه',
  fr: 'Alarme',
  bn: 'অ্যালার্ম',
  pt: 'Alarme',
  ru: 'Будильник',
  ja: 'アラーム'
};

function getDefaultAlarmLabel(): string {
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('941_language') : null;
    const nav = typeof navigator !== 'undefined' ? navigator.language?.split('-')[0] : null;
    const code = (saved || nav || 'en') as LanguageCode;
    return ALARM_FALLBACK_LABELS[code] || ALARM_FALLBACK_LABELS.en;
  } catch {
    return ALARM_FALLBACK_LABELS.en;
  }
}

export interface AlarmItem {
  id: string;
  hours: number;
  minutes: number;
  label: string;
  enabled: boolean;
}

// Single shared AudioContext to prevent browser 6-instance exhaustion
let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function playChime(type: 'timer' | 'alarm' = 'alarm') {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const notes = type === 'timer' ? [880, 1108.73] : [784, 784, 987.77];
    notes.forEach((freq, i) => {
      const start = ctx.currentTime + i * 0.28;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.18, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.26);
    });
  } catch {
    // Ignore audio errors
  }
}

export function formatTimerCompact(ms: number): string {
  const totalSec = Math.ceil(ms / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return hrs > 0
    ? `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    : `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export interface PersistentTimeTools {
  // Timer
  timerInitialMs: number;
  timerRemainingMs: number;
  timerRunning: boolean;
  timerFinished: boolean;
  selectTimerPreset: (seconds: number) => void;
  toggleTimer: () => void;
  resetTimer: () => void;
  dismissTimerFinished: () => void;
  // Alarms
  alarms: AlarmItem[];
  ringingAlarm: AlarmItem | null;
  addAlarm: (hours: number, minutes: number, label: string, fallbackLabel?: string) => void;
  toggleAlarm: (id: string) => void;
  removeAlarm: (id: string) => void;
  dismissAlarm: () => void;
  testTone: () => void;
}

/**
 * Persistent global Timer & Alarm engine mounted at App level.
 * Never loses state when navigating across tabs and survives background throttling.
 */
export function useTimeTools(): PersistentTimeTools {
  // ── Timer State ──
  const [timerInitialMs, setTimerInitialMs] = useState(300_000);
  const [timerRemainingMs, setTimerRemainingMs] = useState(300_000);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerFinished, setTimerFinished] = useState(false);
  const timerEndAtRef = useRef<number>(0);

  // ── Alarm State ──
  const [alarms, setAlarms] = useState<AlarmItem[]>(() => {
    try {
      const saved = localStorage.getItem('941_alarms');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
    return [];
  });
  const [ringingAlarm, setRingingAlarm] = useState<AlarmItem | null>(null);
  const triggeredTodayRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    try {
      localStorage.setItem('941_alarms', JSON.stringify(alarms));
    } catch {
      // Ignore
    }
  }, [alarms]);

  // Persistent timer loop (uses Date.now() so it stays accurate even in background tabs)
  useEffect(() => {
    if (!timerRunning) return;
    timerEndAtRef.current = Date.now() + timerRemainingMs;

    const interval = window.setInterval(() => {
      const left = Math.max(0, timerEndAtRef.current - Date.now());
      setTimerRemainingMs(left);
      if (left <= 0) {
        setTimerRunning(false);
        setTimerFinished(true);
        playChime('timer');
      }
    }, 100);

    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerRunning]);

  // Persistent alarm scheduler (window-crossing check — immune to throttling)
  useEffect(() => {
    const enabledAlarms = alarms.filter((a) => a.enabled);
    if (enabledAlarms.length === 0) return;

    const checkAlarms = () => {
      const now = new Date();
      const dateStamp = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
      const currentH = now.getHours();
      const currentM = now.getMinutes();

      for (const alarm of enabledAlarms) {
        const key = `${alarm.id}|${dateStamp}|${alarm.hours}:${alarm.minutes}`;
        if (triggeredTodayRef.current.has(key)) continue;
        if (alarm.hours === currentH && alarm.minutes === currentM) {
          triggeredTodayRef.current.add(key);
          setRingingAlarm(alarm);
          playChime('alarm');
          break;
        }
      }
    };

    checkAlarms();
    const id = window.setInterval(checkAlarms, 1000);
    return () => window.clearInterval(id);
  }, [alarms]);

  const selectTimerPreset = useCallback((seconds: number) => {
    const ms = seconds * 1000;
    setTimerRunning(false);
    setTimerFinished(false);
    setTimerInitialMs(ms);
    setTimerRemainingMs(ms);
  }, []);

  const toggleTimer = useCallback(() => {
    getAudioContext(); // Unlock audio on user gesture
    setTimerFinished(false);
    setTimerRunning((prev) => {
      if (!prev && timerRemainingMs <= 0) {
        setTimerRemainingMs(timerInitialMs);
      }
      return !prev;
    });
  }, [timerInitialMs, timerRemainingMs]);

  const resetTimer = useCallback(() => {
    setTimerRunning(false);
    setTimerFinished(false);
    setTimerRemainingMs(timerInitialMs);
  }, [timerInitialMs]);

  const dismissTimerFinished = useCallback(() => {
    setTimerFinished(false);
  }, []);

  const addAlarm = useCallback((hours: number, minutes: number, label: string = '', fallbackLabel?: string) => {
    getAudioContext(); // Unlock audio on user gesture
    const cleanLabel = (label || '').trim() || (fallbackLabel || '').trim() || getDefaultAlarmLabel();
    const item: AlarmItem = {
      id: `${Date.now()}`,
      hours: Math.max(0, Math.min(23, hours)),
      minutes: Math.max(0, Math.min(59, minutes)),
      label: cleanLabel,
      enabled: true
    };
    setAlarms((prev) => [...prev, item]);
  }, []);

  const toggleAlarm = useCallback((id: string) => {
    setAlarms((prev) => prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)));
  }, []);

  const removeAlarm = useCallback((id: string) => {
    setAlarms((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const dismissAlarm = useCallback(() => {
    setRingingAlarm(null);
  }, []);

  const testTone = useCallback(() => {
    playChime('alarm');
  }, []);

  return {
    timerInitialMs,
    timerRemainingMs,
    timerRunning,
    timerFinished,
    selectTimerPreset,
    toggleTimer,
    resetTimer,
    dismissTimerFinished,
    alarms,
    ringingAlarm,
    addAlarm,
    toggleAlarm,
    removeAlarm,
    dismissAlarm,
    testTone
  };
}
