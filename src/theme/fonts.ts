/**
 * Custom font family names matching the static TTF filenames (Android)
 * and PostScript names (iOS). Do not pair these with numeric `fontWeight`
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
