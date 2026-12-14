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
    paddingTop: normalizeVertical(Spacing.sm),
    gap: normalizeVertical(Spacing.md),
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
  pressed: {
    opacity: 0.78,
  },
});
