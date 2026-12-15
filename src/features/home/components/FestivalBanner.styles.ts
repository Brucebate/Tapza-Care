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
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
    backgroundColor: Colors.surface,
    borderRadius: Radii.md,
    ...Shadows.card,
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.md),
  },
  iconBadge: {
    width: normalize(40),
    height: normalize(40),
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
    color: Colors.textSecondary,
  },
});
