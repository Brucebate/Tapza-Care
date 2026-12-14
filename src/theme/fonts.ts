import { Platform } from 'react-native';

/**
 * Custom font family names matching the bundled static TTF filenames (Android)
 * and PostScript names (iOS). Do not combine these with numeric `fontWeight`
 * values in styles, as static weights are already baked into each family.
 */
export const FontFamily = {
  instrumentSerifRegular: 'InstrumentSerif-Regular',
  instrumentSerifItalic: 'InstrumentSerif-Italic',
  plusJakartaExtraLight: 'PlusJakartaSans-ExtraLight',
  plusJakartaExtraLightItalic: 'PlusJakartaSans-ExtraLightItalic',
  plusJakartaLight: 'PlusJakartaSans-Light',
  plusJakartaLightItalic: 'PlusJakartaSans-LightItalic',
  plusJakartaRegular: 'PlusJakartaSans-Regular',
  plusJakartaItalic: 'PlusJakartaSans-Italic',
  plusJakartaMedium: 'PlusJakartaSans-Medium',
  plusJakartaMediumItalic: 'PlusJakartaSans-MediumItalic',
  plusJakartaSemiBold: 'PlusJakartaSans-SemiBold',
  plusJakartaSemiBoldItalic: 'PlusJakartaSans-SemiBoldItalic',
  plusJakartaBold: 'PlusJakartaSans-Bold',
  plusJakartaBoldItalic: 'PlusJakartaSans-BoldItalic',
  plusJakartaExtraBold: 'PlusJakartaSans-ExtraBold',
  plusJakartaExtraBoldItalic: 'PlusJakartaSans-ExtraBoldItalic',
} as const;

export type FontFamilyName = (typeof FontFamily)[keyof typeof FontFamily];

/**
 * Semantic font roles mapped to bundled fonts.
 * Body defaults to bundled Plus Jakarta Sans until Instrument Sans / Red Hat Mono
 * assets are added to `src/assets/fonts/`.
 */
export const FontRole = {
  headingBold: FontFamily.plusJakartaBold,
  headingSemiBold: FontFamily.plusJakartaSemiBold,
  editorialRegular: FontFamily.instrumentSerifRegular,
  editorialItalic: FontFamily.instrumentSerifItalic,
  bodyRegular: FontFamily.plusJakartaRegular,
  bodyMedium: FontFamily.plusJakartaMedium,
  bodySemiBold: FontFamily.plusJakartaSemiBold,
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }),
} as const;
