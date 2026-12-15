import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Spacing, Typography } from '../../../theme';

export const sheetBackgroundStyle = {
  backgroundColor: Colors.surface,
  borderTopLeftRadius: normalize(Radii.xl),
  borderTopRightRadius: normalize(Radii.xl),
  borderWidth: 1,
  borderColor: Colors.border,
};

export const sheetHandleIndicatorStyle = {
  backgroundColor: Colors.borderStrong,
};

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingTop: normalizeVertical(Spacing.xs),
    gap: normalizeVertical(Spacing.sm),
  },
  header: {
    gap: normalizeVertical(2),
  },
  title: {
    ...responsiveText(Typography.sectionHeading),
    color: Colors.textPrimary,
  },
  subtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  fieldLabel: {
    ...responsiveText(Typography.label),
    color: Colors.textPrimary,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: normalize(Spacing.sm),
  },
  pill: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.md),
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  pillText: {
    ...responsiveText(Typography.caption),
    color: Colors.textPrimary,
  },
  pillTextActive: {
    color: Colors.onPrimary,
  },
  summaryBox: {
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
    gap: normalizeVertical(Spacing.xs),
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
  },
  summaryLabel: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  summaryValue: {
    ...responsiveText(Typography.cardTitleCompact),
    ...Typography.tabularNumbers,
    color: Colors.textPrimary,
  },
  promoBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.successSoft,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(2),
  },
  promoBadgeText: {
    ...responsiveText(Typography.label),
    color: Colors.success,
  },
  listContent: {
    gap: normalizeVertical(Spacing.sm),
  },
  rowCard: {
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
  },
  rowCardActive: {
    backgroundColor: Colors.surfaceMint,
    borderColor: Colors.primary,
  },
  rowInfo: {
    flex: 1,
    gap: normalizeVertical(2),
  },
  rowTitle: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  rowMeta: {
    ...responsiveText(Typography.caption),
    ...Typography.tabularNumbers,
    color: Colors.textSecondary,
  },
  rowMetaSuccess: {
    color: Colors.success,
  },
  iconAction: {
    width: Math.max(44, normalize(44)),
    height: Math.max(44, normalize(44)),
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.sm),
  },
  textInput: {
    flex: 1,
    minHeight: Math.max(44, normalizeVertical(46)),
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    borderRadius: normalize(Radii.default),
    paddingHorizontal: normalize(Spacing.md),
    ...responsiveText(Typography.body),
    color: Colors.textPrimary,
  },
  inlineButton: {
    minHeight: Math.max(44, normalizeVertical(46)),
    paddingHorizontal: normalize(Spacing.lg),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inlineButtonText: {
    ...responsiveText(Typography.buttonSm),
    color: Colors.onPrimary,
  },
  datesScrollContent: {
    gap: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(Spacing.xs),
  },
  doctorsScrollContent: {
    gap: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(Spacing.xs),
  },
  doctorChipCard: {
    width: normalize(140),
    minHeight: Math.max(44, normalizeVertical(76)),
    padding: normalize(Spacing.sm),
    borderRadius: normalize(Radii.md),
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'space-between',
    gap: normalizeVertical(Spacing.xs),
  },
  doctorChipCardActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  doctorChipName: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  doctorChipSpecialty: {
    ...responsiveText(Typography.label),
    color: Colors.primaryDark,
  },
  doctorChipMeta: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.textSecondary,
  },
  doctorChipTextActive: {
    color: Colors.onPrimary,
  },
  doctorChipSubtextActive: {
    color: Colors.secondary,
  },
  doctorChipStatusPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
    backgroundColor: Colors.successSoft,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(2),
  },
  doctorChipStatusPending: {
    backgroundColor: Colors.warningSoft,
  },
  doctorChipStatusText: {
    ...responsiveText(Typography.label),
    color: Colors.success,
  },
  doctorChipStatusTextPending: {
    color: Colors.warning,
  },
  dateCardMuted: {
    backgroundColor: Colors.surfaceSubtle,
    borderColor: Colors.border,
    opacity: 0.72,
  },
  dateCard: {
    minWidth: Math.max(44, normalize(62)),
    minHeight: Math.max(44, normalizeVertical(60)),
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.sm),
    borderRadius: normalize(Radii.md),
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: normalizeVertical(2),
  },
  dateCardActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dateDayText: {
    ...responsiveText(Typography.label),
    color: Colors.textSecondary,
  },
  dateNumText: {
    ...responsiveText(Typography.cardTitleCompact),
    ...Typography.tabularNumbers,
    color: Colors.textPrimary,
  },
  dateTextActive: {
    color: Colors.onPrimary,
  },
  slotStateBox: {
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
    gap: normalizeVertical(Spacing.sm),
  },
  slotLoadingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.sm),
  },
  slotStateTitle: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  slotStateSubtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: normalize(Spacing.sm),
  },
  skeletonPill: {
    width: normalize(96),
    height: Math.max(44, normalizeVertical(44)),
    borderRadius: Radii.full,
    backgroundColor: Colors.border,
  },
  slotCenterBox: {
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    alignItems: 'center',
    gap: normalizeVertical(Spacing.sm),
  },
  slotErrorBox: {
    backgroundColor: Colors.errorSoft,
    borderWidth: 1,
    borderColor: Colors.error,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    alignItems: 'center',
    gap: normalizeVertical(Spacing.sm),
  },
  slotStateTitleCentered: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  slotStateSubtitleCentered: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  stateActionBtn: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.lg),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: normalize(Spacing.xs),
  },
  stateActionBtnText: {
    ...responsiveText(Typography.label),
    color: Colors.primaryDark,
  },
  errorRetryBtn: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.lg),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.error,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: normalize(Spacing.xs),
  },
  errorRetryBtnText: {
    ...responsiveText(Typography.label),
    color: Colors.onError,
  },
  lottieSmall: {
    width: normalize(84),
    height: normalize(84),
  },
  lottieSuccess: {
    width: normalize(120),
    height: normalize(120),
  },
  pendingLoaderBox: {
    width: normalize(88),
    height: normalize(88),
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalizeVertical(Spacing.xs),
  },
  successHero: {
    alignItems: 'center',
    gap: normalizeVertical(Spacing.xs),
  },
  successTitle: {
    ...responsiveText(Typography.sectionHeading),
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  failedTitle: {
    ...responsiveText(Typography.sectionHeading),
    color: Colors.error,
    textAlign: 'center',
  },
  successSubtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  syncPillPending: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
    backgroundColor: Colors.warningSoft,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.xs),
  },
  syncTextPending: {
    ...responsiveText(Typography.label),
    color: Colors.warning,
  },
  syncPillConfirmed: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
    backgroundColor: Colors.successSoft,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.xs),
  },
  syncTextConfirmed: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.success,
  },
  syncFailedCard: {
    backgroundColor: Colors.errorSoft,
    borderWidth: 1,
    borderColor: Colors.error,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
  },
  syncFailedText: {
    flex: 1,
    ...responsiveText(Typography.label),
    color: Colors.error,
  },
  successActions: {
    gap: normalizeVertical(Spacing.sm),
  },
  secondaryButton: {
    minHeight: Math.max(44, normalizeVertical(44)),
    borderRadius: normalize(Radii.md),
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    ...responsiveText(Typography.buttonSm),
    color: Colors.textPrimary,
  },
  pressed: {
    opacity: 0.78,
  },
});
