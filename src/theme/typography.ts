import type { TextStyle } from 'react-native';
import { FontRole } from './fonts';

/**
 * Typography scale from `tapza_care_design_system.md`.
 * Uses static font families rather than numeric `fontWeight` so Android and iOS
 * resolve exact bundled weights reliably.
 */
export const Typography = {
  display: {
    fontFamily: FontRole.headingBold,
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.5,
  },
  displayMobile: {
    fontFamily: FontRole.headingBold,
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.25,
  },
  editorialHero: {
    fontFamily: FontRole.editorialRegular,
    fontSize: 40,
    lineHeight: 46,
    letterSpacing: -0.3,
  },
  editorialTitle: {
    fontFamily: FontRole.editorialRegular,
    fontSize: 34,
    lineHeight: 42,
    letterSpacing: -0.25,
  },
  editorialCompact: {
    fontFamily: FontRole.editorialRegular,
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.2,
  },
  editorialHeroItalic: {
    fontFamily: FontRole.editorialItalic,
  },
  screenTitle: {
    fontFamily: FontRole.headingBold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  sectionHeading: {
    fontFamily: FontRole.headingBold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.1,
  },
  cardTitle: {
    fontFamily: FontRole.headingSemiBold,
    fontSize: 17,
    lineHeight: 24,
  },
  bodyLg: {
    fontFamily: FontRole.bodyRegular,
    fontSize: 18,
    lineHeight: 27,
  },
  body: {
    fontFamily: FontRole.bodyRegular,
    fontSize: 16,
    lineHeight: 24,
  },
  bodyMedium: {
    fontFamily: FontRole.bodyMedium,
    fontSize: 16,
    lineHeight: 24,
  },
  caption: {
    fontFamily: FontRole.bodyMedium,
    fontSize: 14,
    lineHeight: 20,
  },
  label: {
    fontFamily: FontRole.bodySemiBold,
    fontSize: 13,
    lineHeight: 18,
  },
  tabLabel: {
    fontFamily: FontRole.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
  },
  button: {
    fontFamily: FontRole.headingSemiBold,
    fontSize: 16,
    lineHeight: 20,
  },
  mono: {
    fontFamily: FontRole.mono,
    fontSize: 13,
    lineHeight: 18,
    fontVariant: ['tabular-nums'],
  },
  tabularNumbers: {
    fontVariant: ['tabular-nums'],
  },
} satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof Typography;
