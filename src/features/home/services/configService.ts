import { mockRequest } from '../../../shared/services/mockBackend';
import { NORMAL_LAYOUT_CONFIG } from '../../../shared/services/mockData';
import { storage } from '../../../shared/storage/mmkv';
import {
  type LayoutConfig,
  type LayoutSectionConfig,
  MockHttpError,
} from '../../../shared/types/api';
import type { AppThemeMode } from '../../../theme';

export type HomeSectionId =
  | 'wellness'
  | 'categories'
  | 'services'
  | 'promo'
  | 'offer'
  | 'quickActions'
  | 'doctors';

export interface HomeConfig extends LayoutConfig {
  themeMode: AppThemeMode;
  sectionsOrder: readonly HomeSectionId[];
  fetchedAt: string;
  source: 'remote' | 'cache' | 'fallback';
}

const CACHED_CONFIG_KEY = 'tapza.cachedHomeConfig';

const SECTION_TYPE_TO_ID: Record<string, HomeSectionId> = {
  wellness_bento: 'wellness',
  categories: 'categories',
  service_spotlight: 'services',
  promo_banner: 'promo',
  bank_offers: 'offer',
  quick_actions: 'quickActions',
  doctors_carousel: 'doctors',
};

export const DEFAULT_SECTIONS_ORDER: readonly HomeSectionId[] = [
  'wellness',
  'categories',
  'services',
  'promo',
  'offer',
  'quickActions',
  'doctors',
];

function deriveSectionsOrder(
  sections: readonly LayoutSectionConfig[],
): HomeSectionId[] {
  const mapped: HomeSectionId[] = [];
  for (const section of sections) {
    const id = SECTION_TYPE_TO_ID[section.type];
    if (id) {
      mapped.push(id);
    }
  }
  return mapped.length > 0 ? mapped : [...DEFAULT_SECTIONS_ORDER];
}

export function layoutToHomeConfig(
  layout: LayoutConfig,
  source: HomeConfig['source'],
  fetchedAt: string,
): HomeConfig {
  return {
    version: layout.version,
    theme: layout.theme,
    tabs: layout.tabs,
    sections: layout.sections,
    themeMode: layout.theme.festival ? 'festival' : 'normal',
    sectionsOrder: deriveSectionsOrder(layout.sections),
    fetchedAt,
    source,
  };
}

export const DEFAULT_HOME_CONFIG: HomeConfig = layoutToHomeConfig(
  NORMAL_LAYOUT_CONFIG,
  'fallback',
  'default',
);

/**
 * Reads the last good cached `GET /config` LayoutConfig payload from MMKV.
 */
export function getCachedHomeConfig(): HomeConfig | null {
  const raw = storage.getString(CACHED_CONFIG_KEY);
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<HomeConfig>;
    if (
      !parsed.theme ||
      !Array.isArray(parsed.tabs) ||
      !Array.isArray(parsed.sections) ||
      parsed.sections.length === 0
    ) {
      return null;
    }
    return layoutToHomeConfig(
      {
        version: parsed.version ?? NORMAL_LAYOUT_CONFIG.version,
        theme: parsed.theme,
        tabs: parsed.tabs,
        sections: parsed.sections,
      },
      'cache',
      parsed.fetchedAt ?? 'cached',
    );
  } catch {
    return null;
  }
}

export function clearCachedHomeConfig(): void {
  storage.remove(CACHED_CONFIG_KEY);
}

/**
 * Fetches `GET /config` via the canonical mock backend (`LayoutConfig`)
 * and caches every successful payload in MMKV as the last good config.
 */
export async function fetchHomeConfig(): Promise<HomeConfig> {
  try {
    const response = await mockRequest<LayoutConfig>('GET', '/config');
    const nextConfig = layoutToHomeConfig(
      response.data,
      'remote',
      new Date().toISOString(),
    );
    storage.set(CACHED_CONFIG_KEY, JSON.stringify(nextConfig));
    return nextConfig;
  } catch (error) {
    if (error instanceof MockHttpError) {
      throw new Error(error.code);
    }
    throw error;
  }
}
