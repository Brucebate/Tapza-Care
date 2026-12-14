import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

const iconCircleSize = normalize(40);

export const styles = StyleSheet.create({
  section: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingVertical: normalizeVertical(Spacing.xl),
    gap: normalizeVertical(Spacing.md),
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  heading: {
    ...responsiveText(Typography.sectionHeading),
    color: Colors.textPrimary,
  },
  row: {
    flexDirection: 'row',
    gap: normalize(Spacing.sm),
  },
  actionCard: {
    flex: 1,
    minHeight: normalizeVertical(88),
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    paddingVertical: normalizeVertical(Spacing.md),
    paddingHorizontal: normalize(Spacing.xs),
    alignItems: 'center',
    justifyContent: 'center',
    gap: normalizeVertical(Spacing.xs),
    ...Shadows.card,
  },
  iconCircle: {
    width: iconCircleSize,
    height: iconCircleSize,
    borderRadius: Radii.full,
    backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...responsiveText(Typography.actionLabel),
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});
