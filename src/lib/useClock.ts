import { useState, useEffect } from 'react';

type TickListener = (now: number) => void;
type CalibrationListener = (cal: ClockCalibration) => void;

export interface ClockCalibration {
  synced: boolean;
  offsetMs: number;
  rttMs: number;
}

const listeners = new Set<TickListener>();
const calListeners = new Set<CalibrationListener>();
let timerId: number | null = null;
let calibration: ClockCalibration = { synced: false, offsetMs: 0, rttMs: 0 };
let calibrationAttempted = false;

function getCalibratedNow(): number {
  return Date.now() + calibration.offsetMs;
}

function notify() {
  const now = getCalibratedNow();
  listeners.forEach((fn) => fn(now));
}

function scheduleNextTick() {
  if (timerId !== null) {
    window.clearTimeout(timerId);
    timerId = null;
  }
  if (listeners.size === 0 || (typeof document !== 'undefined' && document.hidden)) {
    return;
  }
  const delay = 1000 - (getCalibratedNow() % 1000) + 12;
  timerId = window.setTimeout(() => {
    notify();
    scheduleNextTick();
  }, delay);
}

async function runHttpTimeCalibration() {
  if (calibrationAttempted || typeof window === 'undefined') return;
  calibrationAttempted = true;
  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 2200);
    const t0 = performance.now();
    const res = await fetch('https://worldtimeapi.org/api/timezone/Etc/UTC', {
      cache: 'no-store',
      signal: controller.signal
    });
    const t1 = performance.now();
    window.clearTimeout(timeout);
    if (!res.ok) return;
    const data = (await res.json()) as { unixtime?: number; datetime?: string };
    const serverMs = data.datetime ? Date.parse(data.datetime) : (data.unixtime ?? 0) * 1000;
    if (!Number.isFinite(serverMs) || serverMs <= 0) return;

    const rttMs = Math.round(t1 - t0);
    const estimatedClientAtServer = Date.now() - rttMs / 2;
    const offsetMs = Math.round(serverMs - estimatedClientAtServer);

    // Sanity clamp: ignore absurd >5min offsets from proxies
    if (Math.abs(offsetMs) < 300_000) {
      calibration = { synced: true, offsetMs, rttMs };
      calListeners.forEach((fn) => fn(calibration));
      notify();
    }
  } catch {
    // Graceful silent fallback to local device clock
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && listeners.size > 0) {
      notify();
      scheduleNextTick();
    } else if (document.hidden && timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
  });
}

/**
 * Centralized, second-aligned, HTTP-NTP calibrated clock hook.
 */
export function useClock(): number {
  const [now, setNow] = useState<number>(() => getCalibratedNow());

  useEffect(() => {
    runHttpTimeCalibration();
    const listener: TickListener = (ts) => setNow(ts);
    listeners.add(listener);
    if (listeners.size === 1) {
      scheduleNextTick();
    }
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0 && timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    };
  }, []);

  return now;
}

export function useClockCalibration(): ClockCalibration {
  const [cal, setCal] = useState<ClockCalibration>(calibration);

  useEffect(() => {
    runHttpTimeCalibration();
    const fn: CalibrationListener = (c) => setCal(c);
    calListeners.add(fn);
    return () => {
      calListeners.delete(fn);
    };
  }, []);

  return cal;
}
