import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Spacing, Typography } from '../../../theme';
import { SEARCH_BAR_HEIGHT } from './HomeHeroHeader.styles';

const clearTouchSize = Math.max(44, normalize(44));

export const styles = StyleSheet.create({
  stickyBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: Colors.primaryDark,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary,
  },
  searchBarAnimatedWrapper: {
    position: 'absolute',
    left: normalize(Spacing.pageMargin),
    right: normalize(Spacing.pageMargin),
    zIndex: 20,
  },
  searchBar: {
    minHeight: SEARCH_BAR_HEIGHT,
    backgroundColor: Colors.surface,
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
    width: clearTouchSize,
    height: clearTouchSize,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
