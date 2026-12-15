import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Spacing, Typography } from '../../../theme';

const greetingMetrics = responsiveText(Typography.heroGreeting);
const addressMetrics = responsiveText(Typography.label);
const ADDRESS_GAP = normalizeVertical(2);
const AVATAR_SIZE = Math.max(44, normalize(44));

export const TOP_BAR_HEIGHT = Math.max(
  AVATAR_SIZE,
  (greetingMetrics.lineHeight ?? 30) +
    ADDRESS_GAP +
    (addressMetrics.lineHeight ?? 18),
);
export const SEARCH_BAR_HEIGHT = Math.max(44, normalizeVertical(48));

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.primaryDark,
    overflow: 'hidden',
  },
  parallaxLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  gradientFill: {
    flex: 1,
  },
  ambientCircleLarge: {
    position: 'absolute',
    width: normalize(220),
    height: normalize(220),
    borderRadius: Radii.full,
    backgroundColor: Colors.overlayWhite15,
    top: -normalizeVertical(40),
    right: -normalize(60),
  },
  ambientCircleSmall: {
    position: 'absolute',
    width: normalize(130),
    height: normalize(130),
    borderRadius: Radii.full,
    backgroundColor: Colors.overlayWhite15,
    bottom: normalizeVertical(24),
    left: -normalize(36),
  },
  toranOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  rangoliBackdrop: {
    position: 'absolute',
    right: -normalize(30),
    bottom: normalizeVertical(6),
    opacity: 0.22,
  },
  lanternHang: {
    position: 'absolute',
    right: normalize(Spacing.lg),
    bottom: normalizeVertical(Spacing.xxxl),
    opacity: 0.92,
    zIndex: 2,
  },
  content: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingBottom: normalizeVertical(Spacing.xxxl),
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
    minHeight: TOP_BAR_HEIGHT,
  },
  greetingBlock: {
    flex: 1,
    gap: ADDRESS_GAP,
    justifyContent: 'center',
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  greetingText: {
    flex: 1,
    ...greetingMetrics,
    color: Colors.onPrimary,
  },
  greetingName: {
    ...Typography.editorialHeroItalic,
    color: Colors.accent,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  addressText: {
    flex: 1,
    ...addressMetrics,
    color: Colors.secondary,
  },
  avatarButton: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: Radii.full,
    borderWidth: 2,
    borderColor: Colors.overlayWhite50,
    backgroundColor: Colors.overlayWhite15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    ...responsiveText(Typography.label),
    color: Colors.onPrimary,
  },
  searchSlotSpacer: {
    height: SEARCH_BAR_HEIGHT,
    marginTop: normalizeVertical(Spacing.md),
    marginBottom: normalizeVertical(Spacing.lg),
  },
  heroCopyBlock: {
    paddingTop: normalizeVertical(Spacing.xs),
    gap: normalizeVertical(Spacing.md),
    alignItems: 'flex-start',
  },
  heroCopyInner: {
    maxWidth: normalize(300),
    gap: normalizeVertical(Spacing.xs),
    alignItems: 'flex-start',
  },
  heroBadge: {
    backgroundColor: Colors.accent,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.xs),
  },
  heroBadgeText: {
    ...responsiveText(Typography.label),
    color: Colors.onAccent,
  },
  heroTitle: {
    ...responsiveText(Typography.displayMobile),
    color: Colors.onPrimary,
  },
  heroSubtitle: {
    ...responsiveText(Typography.body),
    color: Colors.onPrimary,
  },
  heroCta: {
    minHeight: Math.max(44, normalizeVertical(44)),
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    paddingHorizontal: normalize(Spacing.lg),
    paddingVertical: normalizeVertical(Spacing.md),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  heroCtaText: {
    ...responsiveText(Typography.button),
    color: Colors.primaryDark,
  },
  pressed: {
    opacity: 0.75,
  },
});
