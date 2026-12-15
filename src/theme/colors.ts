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
  offerSurface: '#EDF5FC',
  offerAppliedSurface: '#E6F5EE',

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
  festivalDark: '#7A2E00',
  festivalWarmMid: '#C2590A',
  festivalDeepGlow: '#541D00',
  festivalCreamStart: '#FFF1D6',
  festivalCreamMid: '#FFF8EC',
  festivalSurface: '#FFF9EE',
  festivalBorder: '#F5DEC0',
  festivalOfferSurface: '#FFF5E6',

  // Semantic Status
  success: '#23845B',
  successSoft: '#E6F5EE',
  warning: '#B4690E',
  warningSoft: '#FEF3E2',
  error: '#C84545',
  errorSoft: '#FDECEC',

  // Hero & Translucent Overlays
  heroDeep: '#05464C',
  overlayWhite15: 'rgba(255, 255, 255, 0.14)',
  overlayWhite50: 'rgba(255, 255, 255, 0.5)',
  overlayWhite90: 'rgba(255, 255, 255, 0.9)',
  overlayWhite95: 'rgba(255, 255, 255, 0.95)',
  overlayDark50: 'rgba(16, 16, 16, 0.48)',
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
  surfaceOffer: string;
  surfaceOfferApplied: string;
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
  overlayWhite15: string;
  overlayWhite50: string;
  overlayWhite90: string;
  overlayWhite95: string;
  overlayDark50: string;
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
  surfaceOffer: Palette.offerSurface,
  surfaceOfferApplied: Palette.offerAppliedSurface,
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
  overlayWhite15: Palette.overlayWhite15,
  overlayWhite50: Palette.overlayWhite50,
  overlayWhite90: Palette.overlayWhite90,
  overlayWhite95: Palette.overlayWhite95,
  overlayDark50: Palette.overlayDark50,
};

export type AppThemeMode = 'normal' | 'festival';

export const Gradients: {
  primaryAction: string[];
  festivalPrimaryAction: string[];
  disabledAction: string[];
  heroAura: string[];
  heroHeader: string[];
  wellnessSection: string[];
  festivalHeroHeader: string[];
  festivalWellnessSection: string[];
  festivalBanner: string[];
} = {
  primaryAction: [Palette.tealPrimary, Palette.tealDark],
  festivalPrimaryAction: [Palette.festivalPrimary, Palette.festivalDark],
  disabledAction: [Palette.borderStrong, Palette.borderStrong],
  heroAura: [Palette.mintSurface, Palette.aquaSurface, Palette.canvas],
  heroHeader: [Palette.tealDark, Palette.tealPrimary, Palette.heroDeep],
  wellnessSection: [Palette.aquaSurface, Palette.mintSurface, Palette.canvas],
  festivalHeroHeader: [
    Palette.festivalDark,
    Palette.festivalWarmMid,
    Palette.festivalDeepGlow,
  ],
  festivalWellnessSection: [
    Palette.festivalCreamStart,
    Palette.festivalCreamMid,
    Palette.festivalSurface,
  ],
  festivalBanner: [Palette.festivalCreamStart, Palette.amberSoft],
};

/**
 * Multi-tone color tokens used inside custom `react-native-svg` illustrations.
 */
export const IconPalette = {
  white: Palette.white,
  highlightSoft: 'rgba(255, 255, 255, 0.45)',
  highlightCrisp: 'rgba(255, 255, 255, 0.75)',
  shadowSoft: 'rgba(23, 43, 43, 0.12)',

  // Blood Tests (crimson drop)
  bloodLight: '#FF5A5F',
  bloodMid: '#E52534',
  bloodDeep: '#9E0B1C',
  bloodBg: '#FDECEE',

  // Steal Deals (coral & gold badge)
  dealGold: '#FFCA3A',
  dealOrange: '#FF7B29',
  dealCoral: '#F24738',
  dealBg: '#FFF4E2',

  // Doctor Visit (teal & navy stethoscope + red heart)
  scopeTeal: '#087F8C',
  scopeTealDark: '#054E56',
  scopeNavy: '#1D3557',
  scopeSilver: '#DCE7EA',
  scopeGold: '#F2B45B',
  scopeHeart: '#E63946',
  scopeBg: '#E7F6F8',

  // Pharmacy (coral/teal capsule + sunny amber tablet)
  pillCoral: '#FF5E57',
  pillCoralDark: '#D93832',
  pillTeal: '#087F8C',
  pillTealDark: '#065D67',
  tabletGold: '#F7B731',
  tabletGoldRim: '#D99316',
  pillBg: '#FFF1F0',

  // Vaccines (emerald fluid + sky barrel + steel needle)
  syringeGlass: '#D7EEF9',
  syringeRim: '#3C8DAD',
  vaccineEmerald: '#23A46E',
  vaccineEmeraldDeep: '#15704A',
  needleSteel: '#7B8F9A',
  plungerTeal: '#087F8C',
  vaccineBg: '#E8F7F0',

  // Bank Offer SVG Brand Tokens
  kotakRed: '#ED1C24',
  kotakNavy: '#003366',
  hdfcRed: '#ED232A',
  hdfcBlue: '#004C8F',
  iciciOrange: '#F37021',
  iciciMaroon: '#9B1C1F',

  // Diwali Festival SVG Tokens
  diyaClay: '#B84A27',
  diyaClayDark: '#7C2D12',
  diyaGoldRim: '#F2B45B',
  flameOuter: '#F59E0B',
  flameMid: '#FFD166',
  flameCore: '#FFFBEB',
  flameGlow: 'rgba(255, 209, 102, 0.34)',
  toranLeaf: '#2E7D32',
  toranLeafDark: '#1B5E20',
  marigoldBright: '#FBBF24',
  marigoldDeep: '#EA580C',
  rangoliMagenta: '#C2185B',
  rangoliGold: '#F59E0B',
  rangoliTeal: '#087F8C',
  lanternCrimson: '#B91C1C',
  lanternGold: '#FCD34D',
} as const;

export function getThemeColors(mode: AppThemeMode = 'normal'): ThemeColors {
  if (mode === 'festival') {
    return {
      ...Colors,
      primary: Palette.festivalPrimary,
      primaryDark: Palette.festivalDark,
      onPrimary: Palette.white,
      secondary: Palette.amberSoft,
      background: Palette.festivalSurface,
      surfaceMint: Palette.amberSoft,
      surfaceAqua: Palette.festivalCreamStart,
      surfaceOffer: Palette.festivalOfferSurface,
      surfaceSubtle: Palette.festivalCreamMid,
      accent: Palette.amberAccent,
      border: Palette.festivalBorder,
      borderStrong: Palette.amberAccent,
    };
  }
  return Colors;
}
