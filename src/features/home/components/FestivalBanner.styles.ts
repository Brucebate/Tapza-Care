import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

export const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingTop: normalizeVertical(Spacing.sm),
    paddingBottom: normalizeVertical(Spacing.xs),
  },
  card: {
    borderRadius: Radii.md,
    ...Shadows.card,
    overflow: 'hidden',
  },
  cardGradient: {
    position: 'relative',
    paddingTop: normalizeVertical(Spacing.lg),
    paddingBottom: normalizeVertical(Spacing.md),
    paddingHorizontal: normalize(Spacing.md),
  },
  toranTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  rangoliCorner: {
    position: 'absolute',
    right: -normalize(18),
    bottom: -normalizeVertical(18),
    opacity: 0.24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
  },
  iconBadge: {
    width: normalize(44),
    height: normalize(44),
    borderRadius: Radii.full,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flex: 1,
    gap: normalizeVertical(Spacing.xs),
  },
  title: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.primaryDark,
  },
  greeting: {
    ...responsiveText(Typography.caption),
    color: Colors.textPrimary,
  },
});
