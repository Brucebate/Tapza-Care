import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

const avatarSize = normalize(56);

export const styles = StyleSheet.create({
  section: {
    backgroundColor: Colors.surface,
    paddingTop: normalizeVertical(Spacing.xl),
    paddingBottom: normalizeVertical(Spacing.lg),
    gap: normalizeVertical(Spacing.md),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(Spacing.pageMargin),
    minHeight: Math.max(44, normalizeVertical(44)),
  },
  heading: {
    ...responsiveText(Typography.sectionHeading),
    color: Colors.textPrimary,
  },
  seeAllButton: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.sm),
    justifyContent: 'center',
    alignItems: 'center',
  },
  seeAllText: {
    ...responsiveText(Typography.buttonSm),
    color: Colors.primaryDark,
  },
  scrollContent: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    gap: normalize(Spacing.md),
  },
  doctorCard: {
    width: normalize(272),
    backgroundColor: Colors.surfaceMint,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.md),
    justifyContent: 'space-between',
    ...Shadows.card,
  },
  doctorCardBooked: {
    borderWidth: 1,
    borderColor: Colors.success,
  },
  doctorCardPending: {
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
  },
  doctorAvatar: {
    width: avatarSize,
    height: avatarSize,
    borderRadius: Radii.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  doctorAvatarImage: {
    width: avatarSize,
    height: avatarSize,
  },
  doctorIdentity: {
    flex: 1,
    gap: normalizeVertical(Spacing.xs),
  },
  doctorName: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
  },
  doctorSpecialty: {
    ...responsiveText(Typography.caption),
    color: Colors.textMuted,
  },
  metaGroup: {
    gap: normalizeVertical(Spacing.xs),
  },
  metaFee: {
    ...responsiveText(Typography.caption),
    ...Typography.tabularNumbers,
    color: Colors.textPrimary,
  },
  metaLanguages: {
    ...responsiveText(Typography.caption),
    color: Colors.textMuted,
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
  stateCard: {
    marginHorizontal: normalize(Spacing.pageMargin),
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.sm),
    alignItems: 'flex-start',
  },
  errorStateCard: {
    backgroundColor: Colors.errorSoft,
    borderColor: Colors.error,
  },
  stateTitle: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
  },
  stateSubtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  stateRetryBtn: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.lg),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: normalize(Spacing.xs),
  },
  stateRetryText: {
    ...responsiveText(Typography.label),
    color: Colors.onPrimary,
  },
  pressed: {
    opacity: 0.78,
  },
});
