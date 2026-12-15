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
import { Colors, type ThemeColors } from './colors';

export interface AppThemeContextValue {
  homeConfig: HomeConfig;
  layoutConfig: LayoutConfig;
  themeColors: ThemeColors;
  festival?: FestivalConfig;
  isLoadingConfig: boolean;
  isConfigFailed: boolean;
  refreshConfig: () => Promise<HomeConfig | null>;
  applyHomeConfig: (config: HomeConfig) => void;
}

export function buildThemeColorsFromLayout(layout: LayoutConfig): ThemeColors {
  const remote = layout.theme;
  return {
    ...Colors,
    primary: remote.primary,
    primaryDark: remote.primary,
    secondary: remote.secondary,
    background: remote.background,
    surface: remote.surface,
    surfaceSubtle: remote.secondary,
    textPrimary: remote.textPrimary,
    textSecondary: remote.textSecondary,
    accent: remote.accent,
    accentSoft: remote.secondary,
  };
}

const FALLBACK_VALUE: AppThemeContextValue = {
  homeConfig: DEFAULT_HOME_CONFIG,
  layoutConfig: DEFAULT_HOME_CONFIG,
  themeColors: buildThemeColorsFromLayout(DEFAULT_HOME_CONFIG),
  festival: DEFAULT_HOME_CONFIG.theme.festival,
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

  const value = useMemo<AppThemeContextValue>(
    () => ({
      homeConfig,
      layoutConfig: homeConfig,
      themeColors: buildThemeColorsFromLayout(homeConfig),
      festival: homeConfig.theme.festival,
      isLoadingConfig,
      isConfigFailed,
      refreshConfig,
      applyHomeConfig,
    }),
    [applyHomeConfig, homeConfig, isConfigFailed, isLoadingConfig, refreshConfig],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useAppTheme(): AppThemeContextValue {
  return useContext(ThemeContext);
}
