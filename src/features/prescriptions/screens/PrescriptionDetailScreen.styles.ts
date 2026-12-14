import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

const backBtnSize = Math.max(44, normalize(44));
const slotBadgeSize = normalize(32);

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    backgroundColor: Colors.surface,
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingBottom: normalizeVertical(Spacing.lg),
    gap: normalizeVertical(Spacing.md),
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
  },
  backButton: {
    width: backBtnSize,
    height: backBtnSize,
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleGroup: {
    flex: 1,
    gap: normalizeVertical(2),
  },
  title: {
    ...responsiveText(Typography.screenTitle),
    color: Colors.textPrimary,
  },
  subtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.primaryDark,
  },
  adherenceBanner: {
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
    gap: normalizeVertical(Spacing.xs),
  },
  adherenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
  },
  adherenceLabel: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  adherenceMeta: {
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
  scrollContent: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingTop: normalizeVertical(Spacing.lg),
    gap: normalizeVertical(Spacing.xl),
  },
  slotSection: {
    gap: normalizeVertical(Spacing.sm),
  },
  slotHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.sm),
  },
  slotIconBox: {
    width: slotBadgeSize,
    height: slotBadgeSize,
    borderRadius: normalize(Radii.sm),
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotHeaderTitle: {
    ...responsiveText(Typography.sectionHeading),
    ...Typography.tabularNumbers,
    color: Colors.textPrimary,
  },
  doseCard: {
    minHeight: Math.max(44, normalizeVertical(64)),
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
    ...Shadows.card,
  },
  doseCardTaken: {
    backgroundColor: Colors.surfaceMint,
    borderColor: Colors.success,
  },
  doseInfo: {
    flex: 1,
    gap: normalizeVertical(2),
  },
  doseTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  doseName: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  dosagePill: {
    backgroundColor: Colors.surfaceSubtle,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(2),
  },
  dosageText: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.primaryDark,
  },
  doseInstruction: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  doseStatusPending: {
    ...responsiveText(Typography.label),
    color: Colors.primary,
  },
  doseStatusTaken: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.success,
  },
  emptySlotBox: {
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
  },
  emptySlotText: {
    ...responsiveText(Typography.caption),
    color: Colors.textMuted,
  },
  notFoundBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: normalize(Spacing.xl),
  },
  pressed: {
    opacity: 0.78,
  },
});
