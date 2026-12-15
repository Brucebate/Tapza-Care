import { storage } from '../storage/mmkv';

export type LatencyMode = 'normal' | 'slow';

export interface MockNetworkConfig {
  latencyMode: LatencyMode;
  failFetch: boolean;
  failBookingSync: boolean;
  emptyDoctors: boolean;
  festivalMode: boolean;
}

type RequestKind = 'config' | 'list' | 'slots' | 'sync';
type ConfigListener = (config: MockNetworkConfig) => void;

const Keys = {
  latencyMode: 'tapza.sim.latencyMode',
  failFetch: 'tapza.sim.failFetch',
  failBookingSync: 'tapza.sim.failBookingSync',
  emptyDoctors: 'tapza.sim.emptyDoctors',
  festivalMode: 'tapza.sim.festivalMode',
} as const;

const NORMAL_DELAYS_MS: Record<RequestKind, number> = {
  config: 180,
  list: 220,
  slots: 320,
  sync: 750,
};

const SLOW_DELAYS_MS: Record<RequestKind, number> = {
  config: 2200,
  list: 1800,
  slots: 1500,
  sync: 1800,
};

const listeners = new Set<ConfigListener>();

function notifyListeners(config: MockNetworkConfig): void {
  listeners.forEach(listener => listener(config));
}

export function getMockNetworkConfig(): MockNetworkConfig {
  const rawLatency = storage.getString(Keys.latencyMode);
  return {
    latencyMode: rawLatency === 'slow' ? 'slow' : 'normal',
    failFetch: storage.getBoolean(Keys.failFetch) ?? false,
    failBookingSync: storage.getBoolean(Keys.failBookingSync) ?? false,
    emptyDoctors: storage.getBoolean(Keys.emptyDoctors) ?? false,
    festivalMode: storage.getBoolean(Keys.festivalMode) ?? false,
  };
}

export function setLatencyMode(mode: LatencyMode): MockNetworkConfig {
  storage.set(Keys.latencyMode, mode);
  const next = getMockNetworkConfig();
  notifyListeners(next);
  return next;
}

export function setFailFetch(failFetch: boolean): MockNetworkConfig {
  storage.set(Keys.failFetch, failFetch);
  const next = getMockNetworkConfig();
  notifyListeners(next);
  return next;
}

export function setFailBookingSync(
  failBookingSync: boolean,
): MockNetworkConfig {
  storage.set(Keys.failBookingSync, failBookingSync);
  const next = getMockNetworkConfig();
  notifyListeners(next);
  return next;
}

export function setEmptyDoctors(emptyDoctors: boolean): MockNetworkConfig {
  storage.set(Keys.emptyDoctors, emptyDoctors);
  const next = getMockNetworkConfig();
  notifyListeners(next);
  return next;
}

export function setFestivalMode(festivalMode: boolean): MockNetworkConfig {
  storage.set(Keys.festivalMode, festivalMode);
  const next = getMockNetworkConfig();
  notifyListeners(next);
  return next;
}

export function resetMockNetworkConfig(): MockNetworkConfig {
  storage.remove(Keys.latencyMode);
  storage.remove(Keys.failFetch);
  storage.remove(Keys.failBookingSync);
  storage.remove(Keys.emptyDoctors);
  storage.remove(Keys.festivalMode);
  const next = getMockNetworkConfig();
  notifyListeners(next);
  return next;
}

export function subscribeMockNetworkConfig(
  listener: ConfigListener,
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSimulatedDelayMs(kind: RequestKind): number {
  const { latencyMode } = getMockNetworkConfig();
  return latencyMode === 'slow'
    ? SLOW_DELAYS_MS[kind]
    : NORMAL_DELAYS_MS[kind];
}

export async function simulateNetworkDelay(kind: RequestKind): Promise<void> {
  const delayMs = getSimulatedDelayMs(kind);
  await new Promise<void>(resolve => setTimeout(resolve, delayMs));
}

export function shouldSimulateFailure(): boolean {
  return getMockNetworkConfig().failFetch;
}

export function shouldSimulateBookingFailure(): boolean {
  const { failFetch, failBookingSync } = getMockNetworkConfig();
  return failFetch || failBookingSync;
}
