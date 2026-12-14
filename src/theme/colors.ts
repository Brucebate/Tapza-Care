/**
 * Tapza Care color tokens derived from `tapza_care_design_system.md`.
 * Supports switching between Normal Day and Diwali Festival themes via remote config.
 */
export const Palette = {
  // Brand & Primary Actions
  tealPrimary: '#087F8C',
  tealDark: '#075E66',
  mintSecondary: '#DDF5EF',
  mintSurface: '#EFF9F6',
  aquaSurface: '#E6F4F5',

  // Neutrals & Surfaces
  white: '#FFFFFF',
  canvas: '#F7FAFA',
  surfaceSubtle: '#F2F6F6',
  inkPrimary: '#172B2B',
  inkSecondary: '#687A7A',
  inkMuted: '#526363',
  inkDark: '#101010',

  // Borders
  borderSubtle: '#E4ECEA',
  borderStrong: '#C7D6D3',

  // Accent & Diwali Festival
  amberAccent: '#F2B45B',
  amberSoft: '#FFF4E0',
  festivalPrimary: '#B85C00',
  festivalSurface: '#FFF9EE',
  festivalBorder: '#F5DEC0',

  // Semantic Status
  success: '#23845B',
  successSoft: '#E6F5EE',
  warning: '#B4690E',
  warningSoft: '#FEF3E2',
  error: '#C84545',
  errorSoft: '#FDECEC',
} as const;

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  onPrimary: string;
  secondary: string;
  onSecondary: string;
  background: string;
  onBackground: string;
  surface: string;
  onSurface: string;
  surfaceMint: string;
  onSurfaceMint: string;
  surfaceAqua: string;
  onSurfaceAqua: string;
  surfaceSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  onAccent: string;
  accentSoft: string;
  festivalPrimary: string;
  onFestivalPrimary: string;
  festivalSurface: string;
  festivalBorder: string;
  success: string;
  onSuccess: string;
  successSoft: string;
  warning: string;
  onWarning: string;
  warningSoft: string;
  error: string;
  onError: string;
  errorSoft: string;
  border: string;
  borderStrong: string;
  outline: string;
}

export const Colors: ThemeColors = {
  primary: Palette.tealPrimary,
  primaryDark: Palette.tealDark,
  onPrimary: Palette.white,
  secondary: Palette.mintSecondary,
  onSecondary: Palette.inkPrimary,
  background: Palette.canvas,
  onBackground: Palette.inkPrimary,
  surface: Palette.white,
  onSurface: Palette.inkPrimary,
  surfaceMint: Palette.mintSurface,
  onSurfaceMint: Palette.inkPrimary,
  surfaceAqua: Palette.aquaSurface,
  onSurfaceAqua: Palette.inkPrimary,
  surfaceSubtle: Palette.surfaceSubtle,
  textPrimary: Palette.inkPrimary,
  textSecondary: Palette.inkSecondary,
  textMuted: Palette.inkMuted,
  accent: Palette.amberAccent,
  onAccent: Palette.inkPrimary,
  accentSoft: Palette.amberSoft,
  festivalPrimary: Palette.festivalPrimary,
  onFestivalPrimary: Palette.white,
  festivalSurface: Palette.festivalSurface,
  festivalBorder: Palette.festivalBorder,
  success: Palette.success,
  onSuccess: Palette.white,
  successSoft: Palette.successSoft,
  warning: Palette.warning,
  onWarning: Palette.inkDark,
  warningSoft: Palette.warningSoft,
  error: Palette.error,
  onError: Palette.white,
  errorSoft: Palette.errorSoft,
  border: Palette.borderSubtle,
  borderStrong: Palette.borderStrong,
  outline: Palette.inkSecondary,
};

export type AppThemeMode = 'normal' | 'festival';

export const Gradients: {
  primaryAction: string[];
  disabledAction: string[];
  heroAura: string[];
} = {
  primaryAction: [Palette.tealPrimary, Palette.tealDark],
  disabledAction: [Palette.borderStrong, Palette.borderStrong],
  heroAura: [Palette.mintSurface, Palette.aquaSurface, Palette.canvas],
};

export function getThemeColors(mode: AppThemeMode = 'normal'): ThemeColors {
  if (mode === 'festival') {
    return {
      ...Colors,
      primary: Palette.festivalPrimary,
      primaryDark: Palette.festivalPrimary,
      onPrimary: Palette.white,
      surfaceMint: Palette.festivalSurface,
      border: Palette.festivalBorder,
    };
  }
  return Colors;
}
