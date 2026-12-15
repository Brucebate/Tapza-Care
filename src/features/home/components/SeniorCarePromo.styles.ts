import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Spacing, Typography } from '../../../theme';

export const styles = StyleSheet.create({
  section: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingTop: normalizeVertical(Spacing.lg),
    backgroundColor: Colors.background,
  },
  banner: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: Colors.primaryDark,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.md),
  },
  festiveRangoli: {
    position: 'absolute',
    right: -normalize(24),
    bottom: -normalizeVertical(28),
    opacity: 0.16,
  },
  festiveLantern: {
    position: 'absolute',
    right: normalize(Spacing.md),
    top: -normalizeVertical(4),
    opacity: 0.9,
    zIndex: 2,
  },
  copyColumn: {
    flex: 1,
    gap: normalizeVertical(Spacing.xs),
  },
  eyebrow: {
    ...responsiveText(Typography.label),
    color: Colors.secondary,
  },
  title: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.onPrimary,
  },
  description: {
    ...responsiveText(Typography.caption),
    color: Colors.secondary,
  },
  ctaButton: {
    minHeight: Math.max(44, normalizeVertical(44)),
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.default),
    paddingHorizontal: normalize(Spacing.lg),
    paddingVertical: normalizeVertical(Spacing.sm),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  ctaText: {
    ...responsiveText(Typography.buttonSm),
    color: Colors.primaryDark,
  },
  pressed: {
    opacity: 0.78,
  },
});
