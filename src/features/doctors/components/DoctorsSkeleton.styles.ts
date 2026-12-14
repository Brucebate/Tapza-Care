import { StyleSheet } from 'react-native';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing } from '../../../theme';

export const styles = StyleSheet.create({
  list: {
    gap: normalizeVertical(Spacing.md),
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.md),
    ...Shadows.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
  },
  identity: {
    flex: 1,
    gap: normalizeVertical(Spacing.xs),
  },
  metaBlock: {
    gap: normalizeVertical(Spacing.xs),
    paddingTop: normalizeVertical(Spacing.xs),
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});
