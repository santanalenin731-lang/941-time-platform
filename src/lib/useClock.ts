import { useState, useEffect } from 'react';

/**
 * 9:41 Atomic Time Engine
 * -----------------------
 * Browsers cannot speak NTP directly, so we synchronize over HTTPS with public
 * time servers that are themselves disciplined by NTP to atomic/GPS references.
 *
 * Algorithm (Cristian / NTP-style):
 *  - Take several samples against the time source.
 *  - For each sample: offset = serverTime - (clientSendWall + RTT / 2).
 *  - Keep the sample with the LOWEST round-trip time (least network asymmetry).
 *  - Estimated accuracy = best RTT / 2 (+ server resolution).
 *  - Re-sync periodically and whenever the tab becomes visible again.
 *  - If every source fails, fall back honestly to the device clock.
 */

type TickListener = (now: number) => void;
type CalibrationListener = (cal: ClockCalibration) => void;

export type SyncStatus = 'syncing' | 'synced' | 'device';

export interface ClockCalibration {
  /** true once at least one atomic source has been reached */
  synced: boolean;
  status: SyncStatus;
  /** serverTime - deviceTime, in ms. Positive => device is BEHIND, negative => device is AHEAD */
  offsetMs: number;
  /** Best round-trip time measured, in ms */
  rttMs: number;
  /** Estimated ± accuracy, in ms */
  accuracyMs: number;
  /** Human-readable source name */
  source: string | null;
  /** Epoch ms (atomic time) of the last successful sync */
  lastSyncAt: number | null;
  /** Number of samples used in the last sync */
  samples: number;
}

interface TimeSource {
  id: string;
  name: string;
  url: () => string;
  /** Server resolution / processing uncertainty in ms */
  resolutionMs: number;
  parse: (res: Response) => Promise<number>;
}

const TIME_SOURCES: TimeSource[] = [
  {
    id: 'akamai',
    name: 'Akamai Time (NTP)',
    url: () => `https://time.akamai.com/?iso&ms&_=${Date.now()}`,
    resolutionMs: 1,
    parse: async (res) => Date.parse((await res.text()).trim())
  },
  {
    id: 'timeapi',
    name: 'TimeAPI.io (NTP)',
    url: () => 'https://timeapi.io/api/Time/current/zone?timeZone=UTC',
    resolutionMs: 1,
    parse: async (res) => {
      const data = (await res.json()) as { dateTime?: string };
      if (!data.dateTime) return NaN;
      // e.g. "2026-12-01T00:25:48.7865225" (UTC, no Z, 7 fractional digits)
      const trimmed = data.dateTime.replace(/(\.\d{3})\d*$/, '$1');
      return Date.parse(`${trimmed}Z`);
    }
  }
];

const SAMPLES_PER_SYNC = 5;
const SAMPLE_TIMEOUT_MS = 2500;
const RESYNC_INTERVAL_MS = 10 * 60 * 1000;
const MAX_SANE_OFFSET_MS = 24 * 60 * 60 * 1000;

const listeners = new Set<TickListener>();
const calListeners = new Set<CalibrationListener>();
let timerId: number | null = null;
let resyncTimerId: number | null = null;
let syncInFlight: Promise<void> | null = null;

let calibration: ClockCalibration = {
  synced: false,
  status: 'syncing',
  offsetMs: 0,
  rttMs: 0,
  accuracyMs: 0,
  source: null,
  lastSyncAt: null,
  samples: 0
};

/** Current atomic-calibrated epoch ms (falls back to device clock when not synced). */
export function getAtomicNow(): number {
  return Date.now() + calibration.offsetMs;
}

export function getClockCalibration(): ClockCalibration {
  return calibration;
}

function setCalibration(next: ClockCalibration) {
  calibration = next;
  calListeners.forEach((fn) => fn(calibration));
  notify();
  scheduleNextTick();
}

function notify() {
  const now = getAtomicNow();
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
  // Align ticks to the TRUE (atomic) second boundary
  const delay = 1000 - (getAtomicNow() % 1000) + 8;
  timerId = window.setTimeout(() => {
    notify();
    scheduleNextTick();
  }, delay);
}

interface Sample {
  offsetMs: number;
  rttMs: number;
}

async function takeSample(source: TimeSource): Promise<Sample | null> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), SAMPLE_TIMEOUT_MS);
  try {
    const wallSend = Date.now();
    const t0 = performance.now();
    const res = await fetch(source.url(), { cache: 'no-store', signal: controller.signal });
    const t1 = performance.now();
    if (!res.ok) return null;
    const serverMs = await source.parse(res);
    if (!Number.isFinite(serverMs) || serverMs <= 0) return null;
    const rttMs = t1 - t0;
    const offsetMs = serverMs - (wallSend + rttMs / 2);
    if (Math.abs(offsetMs) > MAX_SANE_OFFSET_MS) return null;
    return { offsetMs, rttMs };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

async function syncWithSource(source: TimeSource): Promise<boolean> {
  const samples: Sample[] = [];
  for (let i = 0; i < SAMPLES_PER_SYNC; i++) {
    const s = await takeSample(source);
    if (s) samples.push(s);
    else if (i === 0) return false; // source unreachable, try the next one
  }
  if (samples.length === 0) return false;

  // The first sample usually pays DNS/TLS cost; lowest RTT wins.
  samples.sort((a, b) => a.rttMs - b.rttMs);
  const best = samples[0];
  const offsetMs = Math.round(best.offsetMs);
  const rttMs = Math.round(best.rttMs);
  const accuracyMs = Math.max(1, Math.round(best.rttMs / 2 + source.resolutionMs));

  setCalibration({
    synced: true,
    status: 'synced',
    offsetMs,
    rttMs,
    accuracyMs,
    source: source.name,
    lastSyncAt: Date.now() + offsetMs,
    samples: samples.length
  });
  return true;
}

async function runSync(): Promise<void> {
  if (typeof window === 'undefined') return;
  if (syncInFlight) return syncInFlight;

  syncInFlight = (async () => {
    if (!calibration.synced) {
      setCalibration({ ...calibration, status: 'syncing' });
    }
    let ok = false;
    for (const source of TIME_SOURCES) {
      ok = await syncWithSource(source);
      if (ok) break;
    }
    if (!ok && !calibration.synced) {
      setCalibration({ ...calibration, status: 'device', offsetMs: 0 });
    }
    scheduleResync();
  })().finally(() => {
    syncInFlight = null;
  });

  return syncInFlight;
}

function scheduleResync() {
  if (resyncTimerId !== null) window.clearTimeout(resyncTimerId);
  resyncTimerId = window.setTimeout(() => {
    if (!document.hidden) runSync();
  }, RESYNC_INTERVAL_MS);
}

/** Manually trigger a fresh atomic synchronization. */
export function resyncAtomicClock(): Promise<void> {
  return runSync();
}

let started = false;
function ensureStarted() {
  if (started || typeof window === 'undefined') return;
  started = true;
  runSync();
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      if (listeners.size > 0) {
        notify();
        scheduleNextTick();
      }
      // Re-sync on return if the last sync is older than 2 minutes
      const last = calibration.lastSyncAt;
      if (started && (!last || getAtomicNow() - last > 120_000)) runSync();
    } else if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
  });
}

/**
 * Centralized, second-aligned, atomic-calibrated clock hook.
 */
export function useClock(): number {
  const [now, setNow] = useState<number>(() => getAtomicNow());

  useEffect(() => {
    ensureStarted();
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
    ensureStarted();
    setCal(calibration);
    const fn: CalibrationListener = (c) => setCal(c);
    calListeners.add(fn);
    return () => {
      calListeners.delete(fn);
    };
  }, []);

  return cal;
}
