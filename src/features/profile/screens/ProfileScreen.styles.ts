import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: normalize(Spacing.pageMargin),
  },
  header: {
    marginBottom: normalizeVertical(Spacing.section),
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
  card: {
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.md),
    marginBottom: normalizeVertical(Spacing.lg),
    ...Shadows.card,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  sectionTitle: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  sectionSubtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
    minHeight: Math.max(44, normalizeVertical(56)),
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: normalize(Radii.default),
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.xs),
  },
  switchRowActive: {
    backgroundColor: Colors.surfaceMint,
    borderColor: Colors.primary,
  },
  switchRowDanger: {
    backgroundColor: Colors.errorSoft,
    borderColor: Colors.error,
  },
  switchIconBox: {
    width: normalize(34),
    height: normalize(34),
    borderRadius: normalize(Radii.sm),
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchIconBoxActive: {
    backgroundColor: Colors.surface,
    borderColor: Colors.secondary,
  },
  switchIconBoxDanger: {
    backgroundColor: Colors.surface,
    borderColor: Colors.errorSoft,
  },
  switchLabel: {
    flex: 1,
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  noticeText: {
    ...responsiveText(Typography.label),
    color: Colors.success,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: normalizeVertical(Spacing.sm),
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  rowLabel: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  rowValue: {
    ...responsiveText(Typography.label),
    color: Colors.textPrimary,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: normalize(Spacing.sm),
    paddingTop: normalizeVertical(Spacing.xs),
  },
  actionButton: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.md),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  actionButtonText: {
    ...responsiveText(Typography.label),
    color: Colors.primary,
  },
  pressedControl: {
    opacity: 0.6,
  },
});
