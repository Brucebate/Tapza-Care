import type { ViewStyle } from 'react-native';
import { Palette } from './colors';

/**
 * Flat hairline borders (`1px solid #E4ECEA`) for cards and subtle top border
 * for bottom bars, keeping surfaces crisp without Android elevation artifacts.
 */
export const Shadows = {
  none: {
    elevation: 0,
  },
  card: {
    borderWidth: 1,
    borderColor: Palette.borderSubtle,
    elevation: 0,
  },
  floatingBar: {
    borderTopWidth: 1,
    borderTopColor: Palette.borderSubtle,
    elevation: 0,
  },
} satisfies Record<string, ViewStyle>;
