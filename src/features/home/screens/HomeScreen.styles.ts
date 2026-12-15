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

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  configBannerWrapper: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingTop: normalizeVertical(Spacing.sm),
    backgroundColor: Colors.background,
  },
  configBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
    backgroundColor: Colors.warningSoft,
    borderWidth: 1,
    borderColor: Colors.warning,
    borderRadius: normalize(Radii.default),
    paddingVertical: normalizeVertical(Spacing.xs),
    paddingLeft: normalize(Spacing.md),
    paddingRight: normalize(Spacing.xs),
  },
  configBannerInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  configBannerText: {
    flex: 1,
    ...responsiveText(Typography.label),
    color: Colors.textPrimary,
  },
  configRetryBtn: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.md),
    borderRadius: normalize(Radii.sm),
    justifyContent: 'center',
    alignItems: 'center',
  },
  configRetryText: {
    ...responsiveText(Typography.label),
    color: Colors.primaryDark,
  },
  exitSnackbar: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.sm),
    backgroundColor: Colors.primaryDark,
    borderRadius: Radii.full,
    paddingHorizontal: normalize(Spacing.lg),
    paddingVertical: normalizeVertical(Spacing.sm),
    zIndex: 30,
    ...Shadows.card,
  },
  exitSnackbarText: {
    ...responsiveText(Typography.buttonSm),
    color: Colors.onPrimary,
  },
  pressed: {
    opacity: 0.78,
  },
});
