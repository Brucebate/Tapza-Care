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
  addWrapper: {
    marginBottom: normalizeVertical(Spacing.lg),
  },
  summaryCard: {
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
    gap: normalizeVertical(Spacing.xs),
    marginBottom: normalizeVertical(Spacing.lg),
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
  },
  summaryTitle: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  summaryCount: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.primaryDark,
  },
  progressTrack: {
    height: normalizeVertical(6),
    borderRadius: Radii.full,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: Radii.full,
    backgroundColor: Colors.primary,
  },
  progressFillComplete: {
    backgroundColor: Colors.success,
  },
  listContent: {
    gap: normalizeVertical(Spacing.md),
  },
  rxCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.sm),
    ...Shadows.card,
  },
  rxHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
  },
  rxTitleBlock: {
    flex: 1,
    gap: normalizeVertical(2),
  },
  rxTitle: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
  },
  rxDoctor: {
    ...responsiveText(Typography.caption),
    color: Colors.primaryDark,
  },
  deleteIconBtn: {
    width: Math.max(44, normalize(44)),
    height: Math.max(44, normalize(44)),
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -normalizeVertical(Spacing.xs),
    marginRight: -normalize(Spacing.xs),
  },
  slotTagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: normalize(Spacing.xs),
  },
  slotTag: {
    backgroundColor: Colors.surfaceSubtle,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(2),
  },
  slotTagText: {
    ...responsiveText(Typography.label),
    color: Colors.textSecondary,
  },
  rxFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
    paddingTop: normalizeVertical(Spacing.xs),
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  footerBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  medCountPill: {
    backgroundColor: Colors.surfaceAqua,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(2),
  },
  medCountText: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.primaryDark,
  },
  adherencePill: {
    backgroundColor: Colors.warningSoft,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(2),
  },
  adherencePillComplete: {
    backgroundColor: Colors.successSoft,
  },
  adherencePillText: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.warning,
  },
  adherencePillTextComplete: {
    color: Colors.success,
  },
  openLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  openLinkText: {
    ...responsiveText(Typography.label),
    color: Colors.primary,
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
    backgroundColor: Colors.surfaceMint,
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
  pressed: {
    opacity: 0.78,
  },
});
