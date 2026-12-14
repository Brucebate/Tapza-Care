import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../shared/utils/responsive';
import { Colors, Radii, Spacing, Typography } from '../../theme';

export const BAR_PADDING = normalize(Spacing.xs);

export const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: normalize(Spacing.pageMargin),
    right: normalize(Spacing.pageMargin),
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.floatingTab),
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    padding: BAR_PADDING,
  },
  activeIndicator: {
    position: 'absolute',
    top: BAR_PADDING,
    bottom: BAR_PADDING,
    left: BAR_PADDING,
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  tabItem: {
    flex: 1,
    minHeight: Math.max(44, normalizeVertical(54)),
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: normalize(Spacing.xs),
    paddingVertical: normalizeVertical(Spacing.xs),
    gap: normalizeVertical(Spacing.xs),
  },
  tabItemPressed: {
    opacity: 0.7,
  },
  tabLabel: {
    ...responsiveText(Typography.tabLabel),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  tabLabelActive: {
    color: Colors.primary,
  },
});
