import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

const iconSize = Math.max(44, normalize(48));

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: normalize(Spacing.xl),
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: Colors.overlayDark50,
  },
  card: {
    width: '100%',
    maxWidth: normalize(360),
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.xl),
    padding: normalize(Spacing.xl),
    gap: normalizeVertical(Spacing.md),
    alignItems: 'center',
    ...Shadows.card,
  },
  iconCircle: {
    width: iconSize,
    height: iconSize,
    borderRadius: Radii.full,
    backgroundColor: Colors.errorSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...responsiveText(Typography.sectionHeading),
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...responsiveText(Typography.body),
    ...Typography.tabularNumbers,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    gap: normalize(Spacing.sm),
    marginTop: normalizeVertical(Spacing.xs),
  },
  keepButton: {
    flex: 1,
    minHeight: Math.max(44, normalizeVertical(46)),
    borderRadius: normalize(Radii.default),
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: normalize(Spacing.md),
  },
  keepButtonText: {
    ...responsiveText(Typography.buttonSm),
    color: Colors.textPrimary,
  },
  confirmButton: {
    flex: 1,
    minHeight: Math.max(44, normalizeVertical(46)),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.error,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: normalize(Spacing.md),
  },
  confirmButtonText: {
    ...responsiveText(Typography.buttonSm),
    color: Colors.onError,
  },
  pressed: {
    opacity: 0.78,
  },
});
