import {
  shouldSimulateFailure,
  simulateNetworkDelay,
} from '../../../shared/services/mockNetworkConfig';
import { storage } from '../../../shared/storage/mmkv';
import type { AppThemeMode } from '../../../theme';

export type HomeSectionId =
  | 'wellness'
  | 'categories'
  | 'services'
  | 'promo'
  | 'offer'
  | 'quickActions'
  | 'doctors';

export interface HomeConfig {
  themeMode: AppThemeMode;
  sectionsOrder: readonly HomeSectionId[];
  fetchedAt: string;
  source: 'remote' | 'cache' | 'fallback';
}

const CACHED_CONFIG_KEY = 'tapza.cachedHomeConfig';

export const DEFAULT_SECTIONS_ORDER: readonly HomeSectionId[] = [
  'wellness',
  'categories',
  'services',
  'promo',
  'offer',
  'quickActions',
  'doctors',
];

export const DEFAULT_HOME_CONFIG: HomeConfig = {
  themeMode: 'normal',
  sectionsOrder: DEFAULT_SECTIONS_ORDER,
  fetchedAt: 'default',
  source: 'fallback',
};

/**
 * Reads the last good cached `/config` payload from MMKV.
 */
export function getCachedHomeConfig(): HomeConfig | null {
  const raw = storage.getString(CACHED_CONFIG_KEY);
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<HomeConfig>;
    if (
      !Array.isArray(parsed.sectionsOrder) ||
      parsed.sectionsOrder.length === 0
    ) {
      return null;
    }
    return {
      themeMode: parsed.themeMode === 'festival' ? 'festival' : 'normal',
      sectionsOrder: parsed.sectionsOrder as readonly HomeSectionId[],
      fetchedAt: parsed.fetchedAt ?? 'cached',
      source: 'cache',
    };
  } catch {
    return null;
  }
}

export function clearCachedHomeConfig(): void {
  storage.remove(CACHED_CONFIG_KEY);
}

/**
 * Fetches `/config` honoring the mock latency and failure switches, and caches
 * every successful payload in MMKV as the last good config.
 */
export async function fetchHomeConfig(): Promise<HomeConfig> {
  await simulateNetworkDelay('config');

  if (shouldSimulateFailure()) {
    throw new Error('CONFIG_FETCH_FAILED');
  }

  const nextConfig: HomeConfig = {
    themeMode: 'normal',
    sectionsOrder: DEFAULT_SECTIONS_ORDER,
    fetchedAt: new Date().toISOString(),
    source: 'remote',
  };

  storage.set(CACHED_CONFIG_KEY, JSON.stringify(nextConfig));
  return nextConfig;
}
