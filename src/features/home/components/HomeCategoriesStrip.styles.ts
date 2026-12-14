import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Spacing, Typography } from '../../../theme';

export const styles = StyleSheet.create({
  section: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingVertical: normalizeVertical(Spacing.md),
  },
  scrollContent: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    gap: normalize(Spacing.sm),
  },
  chip: {
    minHeight: Math.max(44, normalizeVertical(44)),
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.lg),
    paddingVertical: normalizeVertical(Spacing.sm),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  chipActive: {
    backgroundColor: Colors.primary,
  },
  chipInactive: {
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipPressed: {
    opacity: 0.75,
  },
  chipLabel: {
    ...responsiveText(Typography.buttonSm),
  },
  chipLabelActive: {
    color: Colors.onPrimary,
  },
  chipLabelInactive: {
    color: Colors.textPrimary,
  },
});
