import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

const iconBoxSize = Math.max(44, normalize(52));

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: normalize(Spacing.pageMargin),
  },
  header: {
    marginBottom: normalizeVertical(Spacing.lg),
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.xs),
    borderRadius: Radii.full,
    marginBottom: normalizeVertical(Spacing.md),
  },
  badgeText: {
    ...responsiveText(Typography.label),
    color: Colors.primary,
  },
  title: {
    ...responsiveText(Typography.editorialTitle),
    color: Colors.textPrimary,
    marginBottom: normalizeVertical(Spacing.xs),
  },
  subtitle: {
    ...responsiveText(Typography.body),
    color: Colors.textSecondary,
  },
  listContent: {
    gap: normalizeVertical(Spacing.md),
  },
  bookingCard: {
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.sm),
    ...Shadows.card,
  },
  bookingHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
  },
  bookingTitleGroup: {
    flex: 1,
    gap: normalizeVertical(2),
  },
  bookingTitle: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
  },
  bookingSubtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  feeText: {
    ...responsiveText(Typography.cardTitleCompact),
    ...Typography.tabularNumbers,
    color: Colors.primaryDark,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
    paddingTop: normalizeVertical(Spacing.xs),
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  slotText: {
    ...responsiveText(Typography.caption),
    ...Typography.tabularNumbers,
    color: Colors.textPrimary,
  },
  promoBadge: {
    backgroundColor: Colors.successSoft,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(2),
  },
  promoBadgeText: {
    ...responsiveText(Typography.label),
    color: Colors.success,
  },
  cancelButton: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.md),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.errorSoft,
    alignSelf: 'flex-start',
    justifyContent: 'center',
  },
  cancelButtonText: {
    ...responsiveText(Typography.label),
    color: Colors.error,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.xl),
    alignItems: 'center',
    gap: normalizeVertical(Spacing.md),
    ...Shadows.card,
  },
  iconCircle: {
    width: iconBoxSize,
    height: iconBoxSize,
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceAqua,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  emptyDescription: {
    ...responsiveText(Typography.body),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  emptyCtaWrapper: {
    alignSelf: 'stretch',
    marginTop: normalizeVertical(Spacing.xs),
  },
  pressed: {
    opacity: 0.78,
  },
});
