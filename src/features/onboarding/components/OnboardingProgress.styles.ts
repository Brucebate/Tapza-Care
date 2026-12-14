import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Spacing, Typography } from '../../../theme';

const touchSize = Math.max(44, normalize(44));

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: normalizeVertical(Spacing.md),
    minHeight: touchSize,
  },
  stepCluster: {
    gap: normalizeVertical(Spacing.xs),
  },
  pillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  pill: {
    height: normalizeVertical(6),
    borderRadius: Radii.full,
  },
  pillActive: {
    backgroundColor: Colors.primary,
  },
  pillInactive: {
    backgroundColor: Colors.borderStrong,
  },
  stepText: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.textSecondary,
  },
});
