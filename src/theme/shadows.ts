import type { ViewStyle } from 'react-native';
import { Palette } from './colors';
import { Layout } from './spacing';

/**
 * Hairline borders paired with subtle ambient elevation (`0 2px 8px rgba(23, 43, 43, 0.04)`)
 * as defined in `tapza_care_design_system.md`.
 */
export const Shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  card: {
    borderWidth: Layout.borderWidthHairline,
    borderColor: Palette.borderSubtle,
    shadowColor: Palette.inkPrimary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  floatingBar: {
    borderTopWidth: Layout.borderWidthHairline,
    borderTopColor: Palette.borderSubtle,
    shadowColor: Palette.inkPrimary,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 4,
  },
} satisfies Record<string, ViewStyle>;
