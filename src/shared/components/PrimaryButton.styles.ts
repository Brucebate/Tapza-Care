import { StyleSheet } from 'react-native';
import { Colors, Radii, Spacing, Typography } from '../../theme';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../utils/responsive';

export const styles = StyleSheet.create({
  wrapper: {
    borderRadius: normalize(Radii.default),
    overflow: 'hidden',
  },
  disabledWrapper: {
    opacity: 0.6,
  },
  gradient: {
    minHeight: Math.max(44, normalizeVertical(52)),
    paddingHorizontal: normalize(Spacing.xl),
    paddingVertical: normalizeVertical(Spacing.md),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...responsiveText(Typography.button),
    color: Colors.onPrimary,
  },
  iconSlot: {
    marginLeft: normalize(Spacing.sm),
  },
});
