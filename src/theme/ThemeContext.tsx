import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  DEFAULT_HOME_CONFIG,
  fetchHomeConfig,
  getCachedHomeConfig,
  type HomeConfig,
} from '../features/home/services/configService';
import { subscribeMockNetworkConfig } from '../shared/services/mockNetworkConfig';
import type { FestivalConfig, LayoutConfig } from '../shared/types/api';
import { Colors, Gradients, Palette, type ThemeColors } from './colors';

export interface AppThemeContextValue {
  homeConfig: HomeConfig;
  layoutConfig: LayoutConfig;
  themeColors: ThemeColors;
  festival?: FestivalConfig;
  isFestival: boolean;
  heroGradient: string[];
  wellnessGradient: string[];
  isLoadingConfig: boolean;
  isConfigFailed: boolean;
  refreshConfig: () => Promise<HomeConfig | null>;
  applyHomeConfig: (config: HomeConfig) => void;
}

export function buildThemeColorsFromLayout(layout: LayoutConfig): ThemeColors {
  const remote = layout.theme;
  const festivalActive = Boolean(remote.festival);
  return {
    ...Colors,
    primary: remote.primary,
    primaryDark: festivalActive ? Palette.festivalDark : Colors.primaryDark,
    secondary: remote.secondary,
    background: remote.background,
    surface: remote.surface,
    surfaceMint: festivalActive ? Palette.amberSoft : Colors.surfaceMint,
    surfaceAqua: festivalActive ? Palette.festivalCreamStart : Colors.surfaceAqua,
    surfaceOffer: festivalActive
      ? Palette.festivalOfferSurface
      : Colors.surfaceOffer,
    surfaceSubtle: remote.secondary,
    textPrimary: remote.textPrimary,
    textSecondary: remote.textSecondary,
    accent: remote.accent,
    accentSoft: remote.secondary,
    border: festivalActive ? Palette.festivalBorder : Colors.border,
    borderStrong: festivalActive ? Palette.amberAccent : Colors.borderStrong,
  };
}

const FALLBACK_VALUE: AppThemeContextValue = {
  homeConfig: DEFAULT_HOME_CONFIG,
  layoutConfig: DEFAULT_HOME_CONFIG,
  themeColors: buildThemeColorsFromLayout(DEFAULT_HOME_CONFIG),
  festival: DEFAULT_HOME_CONFIG.theme.festival,
  isFestival: Boolean(DEFAULT_HOME_CONFIG.theme.festival),
  heroGradient: DEFAULT_HOME_CONFIG.theme.festival
    ? Gradients.festivalHeroHeader
    : Gradients.heroHeader,
  wellnessGradient: DEFAULT_HOME_CONFIG.theme.festival
    ? Gradients.festivalWellnessSection
    : Gradients.wellnessSection,
  isLoadingConfig: false,
  isConfigFailed: false,
  refreshConfig: async () => null,
  applyHomeConfig: () => {},
};

const ThemeContext = createContext<AppThemeContextValue>(FALLBACK_VALUE);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isMountedRef = useRef(true);
  const [homeConfig, setHomeConfig] = useState<HomeConfig>(
    () => getCachedHomeConfig() ?? DEFAULT_HOME_CONFIG,
  );
  const [isLoadingConfig, setIsLoadingConfig] = useState(false);
  const [isConfigFailed, setIsConfigFailed] = useState(false);

  const refreshConfig = useCallback(async (): Promise<HomeConfig | null> => {
    if (!isMountedRef.current) {
      return null;
    }
    setIsLoadingConfig(true);
    try {
      const next = await fetchHomeConfig();
      if (!isMountedRef.current) {
        return next;
      }
      setHomeConfig(next);
      setIsConfigFailed(false);
      return next;
    } catch {
      if (!isMountedRef.current) {
        return null;
      }
      const cached = getCachedHomeConfig();
      if (cached) {
        setHomeConfig(cached);
      }
      setIsConfigFailed(true);
      return null;
    } finally {
      if (isMountedRef.current) {
        setIsLoadingConfig(false);
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    refreshConfig().catch(() => {
      if (isMountedRef.current) {
        setIsConfigFailed(true);
      }
    });

    const unsubscribe = subscribeMockNetworkConfig(() => {
      refreshConfig().catch(() => {
        if (isMountedRef.current) {
          setIsConfigFailed(true);
        }
      });
    });

    return () => {
      isMountedRef.current = false;
      unsubscribe();
    };
  }, [refreshConfig]);

  const applyHomeConfig = useCallback((config: HomeConfig) => {
    setHomeConfig(config);
    setIsConfigFailed(false);
  }, []);

  const value = useMemo<AppThemeContextValue>(() => {
    const isFestival = Boolean(homeConfig.theme.festival);
    return {
      homeConfig,
      layoutConfig: homeConfig,
      themeColors: buildThemeColorsFromLayout(homeConfig),
      festival: homeConfig.theme.festival,
      isFestival,
      heroGradient: isFestival
        ? Gradients.festivalHeroHeader
        : Gradients.heroHeader,
      wellnessGradient: isFestival
        ? Gradients.festivalWellnessSection
        : Gradients.wellnessSection,
      isLoadingConfig,
      isConfigFailed,
      refreshConfig,
      applyHomeConfig,
    };
  }, [
    applyHomeConfig,
    homeConfig,
    isConfigFailed,
    isLoadingConfig,
    refreshConfig,
  ]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useAppTheme(): AppThemeContextValue {
  return useContext(ThemeContext);
}
