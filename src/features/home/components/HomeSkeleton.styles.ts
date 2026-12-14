import { StyleSheet } from 'react-native';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing } from '../../../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  heroBlock: {
    backgroundColor: Colors.primaryDark,
    paddingHorizontal: normalize(Spacing.pageMargin),
    paddingBottom: normalizeVertical(Spacing.xxxl),
    gap: normalizeVertical(Spacing.md),
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
  },
  heroGreetingGroup: {
    flex: 1,
    gap: normalizeVertical(Spacing.xs),
  },
  heroCopyGroup: {
    gap: normalizeVertical(Spacing.sm),
    paddingTop: normalizeVertical(Spacing.xs),
  },
  wellnessWrapper: {
    marginTop: -normalizeVertical(Spacing.lg),
    borderTopLeftRadius: normalize(Radii.xl),
    borderTopRightRadius: normalize(Radii.xl),
    backgroundColor: Colors.surfaceAqua,
    paddingTop: normalizeVertical(Spacing.lg),
    paddingBottom: normalizeVertical(Spacing.lg),
    paddingHorizontal: normalize(Spacing.pageMargin),
    gap: normalizeVertical(Spacing.md),
  },
  wellnessHeaderCenter: {
    alignItems: 'center',
  },
  bentoRow: {
    flexDirection: 'row',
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
  tallHeader: {
    alignItems: 'center',
    gap: normalizeVertical(Spacing.xs),
  },
  rightGrid: {
    flex: 2,
    gap: normalize(Spacing.sm),
  },
  gridRow: {
    flex: 1,
    flexDirection: 'row',
    gap: normalize(Spacing.sm),
  },
  smallCard: {
    flex: 1,
    minHeight: normalizeVertical(108),
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.sm),
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Shadows.card,
  },
  categoriesBand: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingVertical: normalizeVertical(Spacing.md),
    paddingHorizontal: normalize(Spacing.pageMargin),
    flexDirection: 'row',
    gap: normalize(Spacing.sm),
  },
  doctorsBand: {
    backgroundColor: Colors.surface,
    paddingVertical: normalizeVertical(Spacing.xl),
    paddingHorizontal: normalize(Spacing.pageMargin),
    gap: normalizeVertical(Spacing.md),
  },
  doctorsRow: {
    flexDirection: 'row',
    gap: normalize(Spacing.md),
  },
  doctorCard: {
    width: normalize(272),
    backgroundColor: Colors.surfaceMint,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.md),
    ...Shadows.card,
  },
  doctorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
  },
  doctorLines: {
    flex: 1,
    gap: normalizeVertical(Spacing.xs),
  },
  doctorMeta: {
    gap: normalizeVertical(Spacing.xs),
  },
});
