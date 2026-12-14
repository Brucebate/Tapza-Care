import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

const backButtonSize = Math.max(44, normalize(44));
const avatarSize = normalize(60);

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingBottom: normalizeVertical(Spacing.md),
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: normalizeVertical(Spacing.md),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
  },
  backButton: {
    width: backButtonSize,
    height: backButtonSize,
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceMint,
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
    ...Typography.tabularNumbers,
    color: Colors.textSecondary,
  },
  searchBar: {
    minHeight: Math.max(44, normalizeVertical(48)),
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: normalize(Radii.md),
    paddingLeft: normalize(Spacing.md),
    paddingRight: normalize(Spacing.xs),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.sm),
  },
  searchInput: {
    flex: 1,
    ...responsiveText(Typography.body),
    color: Colors.textPrimary,
    paddingVertical: normalizeVertical(Spacing.sm),
  },
  clearButton: {
    width: backButtonSize,
    height: backButtonSize,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingTop: normalizeVertical(Spacing.lg),
    gap: normalizeVertical(Spacing.md),
  },
  doctorCard: {
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.md),
    ...Shadows.card,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
  },
  avatar: {
    width: avatarSize,
    height: avatarSize,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surfaceMint,
  },
  identityGroup: {
    flex: 1,
    gap: normalizeVertical(2),
  },
  doctorName: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
  },
  doctorSpecialty: {
    ...responsiveText(Typography.caption),
    color: Colors.primaryDark,
  },
  doctorClinic: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  expPill: {
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(2),
  },
  expText: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.primaryDark,
  },
  metaBlock: {
    gap: normalizeVertical(2),
    paddingTop: normalizeVertical(Spacing.xs),
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  metaFee: {
    ...responsiveText(Typography.caption),
    ...Typography.tabularNumbers,
    color: Colors.textPrimary,
  },
  metaLanguages: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  bookButton: {
    minHeight: Math.max(44, normalizeVertical(44)),
    backgroundColor: Colors.primary,
    borderRadius: normalize(Radii.default),
    flexDirection: 'row',
    gap: normalize(Spacing.xs),
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookButtonBooked: {
    backgroundColor: Colors.successSoft,
    borderWidth: 1,
    borderColor: Colors.success,
  },
  bookButtonPending: {
    backgroundColor: Colors.warningSoft,
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  bookButtonText: {
    ...responsiveText(Typography.button),
    color: Colors.onPrimary,
  },
  bookButtonTextBooked: {
    color: Colors.success,
  },
  bookButtonTextPending: {
    color: Colors.warning,
  },
  bookedBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
    marginTop: normalizeVertical(Spacing.xs),
    backgroundColor: Colors.successSoft,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.sm),
    paddingVertical: normalizeVertical(2),
  },
  bookedBadgePending: {
    backgroundColor: Colors.warningSoft,
  },
  bookedBadgeText: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.success,
  },
  bookedBadgeTextPending: {
    color: Colors.warning,
  },
  emptyState: {
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.xl),
    alignItems: 'center',
    gap: normalizeVertical(Spacing.xs),
    ...Shadows.card,
  },
  emptyTitle: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...responsiveText(Typography.body),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  errorCard: {
    backgroundColor: Colors.errorSoft,
    borderWidth: 1,
    borderColor: Colors.error,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.xl),
    alignItems: 'center',
    gap: normalizeVertical(Spacing.sm),
  },
  errorLottie: {
    width: normalize(84),
    height: normalize(84),
  },
  actionBtn: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.lg),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: normalize(Spacing.xs),
    marginTop: normalizeVertical(Spacing.xs),
  },
  actionBtnText: {
    ...responsiveText(Typography.label),
    color: Colors.onPrimary,
  },
  pressed: {
    opacity: 0.78,
  },
});
