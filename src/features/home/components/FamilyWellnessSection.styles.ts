import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import {
  Colors,
  Radii,
  Shadows,
  Spacing,
  Typography,
} from '../../../theme';

const tallIconBoxSize = normalize(90);
const stealDealLottieSize = normalize(98);
const gridIconBoxSize = normalize(42);
const gridGap = normalize(Spacing.sm);

export const styles = StyleSheet.create({
  wrapper: {
    marginTop: -normalizeVertical(Spacing.lg),
    borderTopLeftRadius: normalize(Radii.xl),
    borderTopRightRadius: normalize(Radii.xl),
    overflow: 'hidden',
  },
  gradientContainer: {
    paddingTop: normalizeVertical(Spacing.lg),
    paddingBottom: normalizeVertical(Spacing.lg),
  },
  spotlightHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingBottom: normalizeVertical(Spacing.md),
  },
  spotlightPill: {
    backgroundColor: Colors.overlayWhite95,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.xl),
    paddingVertical: normalizeVertical(Spacing.xs),
  },
  spotlightPillFestive: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  spotlightTitle: {
    ...responsiveText(Typography.heroSubheading),
    color: Colors.primaryDark,
    textAlign: 'center',
  },
  bentoRow: {
    flexDirection: 'row',
    paddingHorizontal: normalize(Spacing.pageMargin),
    gap: normalize(Spacing.md),
  },
  tallCard: {
    flex: 0.95,
    minHeight: normalizeVertical(228),
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.sm),
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Shadows.card,
  },
  tallCardHeader: {
    paddingTop: normalizeVertical(Spacing.xs),
    alignItems: 'center',
  },
  tallCardTitle: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  tallCardSubtitle: {
    ...responsiveText(Typography.label),
    color: Colors.textMuted,
    textAlign: 'center',
  },
  tallIconBox: {
    width: tallIconBoxSize,
    height: tallIconBoxSize,
    borderRadius: normalize(Radii.md),
    backgroundColor: Colors.surfaceMint,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stealDealLottie: {
    width: stealDealLottieSize,
    height: stealDealLottieSize,
  },
  dealPricePill: {
    alignSelf: 'stretch',
    backgroundColor: Colors.primary,
    borderRadius: Radii.full,
    paddingVertical: normalizeVertical(Spacing.xs),
    paddingHorizontal: normalize(Spacing.sm),
    alignItems: 'center',
  },
  oldPriceWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: normalize(Spacing.xs),
  },
  dealOldPrice: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.secondary,
  },
  oldPriceStrike: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    height: 1.5,
    marginTop: -0.75,
    backgroundColor: Colors.onPrimary,
  },
  dealNewPrice: {
    ...responsiveText(Typography.buttonSm),
    ...Typography.tabularNumbers,
    color: Colors.onPrimary,
  },
  rightGrid: {
    flex: 2,
    gap: gridGap,
  },
  gridRow: {
    flex: 1,
    flexDirection: 'row',
    gap: gridGap,
  },
  smallCard: {
    flex: 1,
    minHeight: normalizeVertical(108),
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    overflow: 'hidden',
    justifyContent: 'space-between',
    ...Shadows.card,
  },
  smallCardTop: {
    padding: normalize(Spacing.sm),
    alignItems: 'center',
    gap: normalizeVertical(Spacing.xs),
  },
  smallCardTitle: {
    ...responsiveText(Typography.cardTitleCompact),
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  smallIconBox: {
    width: gridIconBoxSize,
    height: gridIconBoxSize,
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.surfaceMint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallCardFooter: {
    backgroundColor: Colors.primary,
    paddingVertical: normalizeVertical(Spacing.xs),
    paddingHorizontal: normalize(Spacing.xs),
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallCardTag: {
    ...responsiveText(Typography.label),
    ...Typography.tabularNumbers,
    color: Colors.onPrimary,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.78,
  },
});
