import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

export const styles = StyleSheet.create({
  section: {
    backgroundColor: Colors.surface,
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingVertical: normalizeVertical(Spacing.md),
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: normalizeVertical(Spacing.sm),
  },
  header: {
    gap: normalizeVertical(2),
  },
  title: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
  },
  subtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  list: {
    gap: normalizeVertical(Spacing.sm),
  },
  serviceCard: {
    backgroundColor: Colors.surfaceMint,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.md),
    ...Shadows.card,
  },
  serviceInfo: {
    flex: 1,
    gap: normalizeVertical(2),
  },
  serviceTitle: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  serviceSubtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.textMuted,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
    marginTop: normalizeVertical(2),
  },
  oldPrice: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  finalPrice: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.primaryDark,
  },
  bookButton: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.lg),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookButtonText: {
    ...responsiveText(Typography.buttonSm),
    color: Colors.onPrimary,
  },
  pressed: {
    opacity: 0.78,
  },
});
