import { StyleSheet } from 'react-native';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';

export const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  root: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: normalize(Spacing.pageMargin),
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  footer: {
    paddingTop: normalizeVertical(Spacing.sm),
  },
});
