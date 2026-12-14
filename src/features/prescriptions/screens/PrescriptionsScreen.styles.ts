import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

const iconBoxSize = Math.max(44, normalize(52));

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: normalize(Spacing.pageMargin),
  },
  header: {
    marginBottom: normalizeVertical(Spacing.lg),
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.xs),
    borderRadius: Radii.full,
    marginBottom: normalizeVertical(Spacing.md),
  },
  badgeText: {
    ...responsiveText(Typography.label),
    color: Colors.primary,
  },
  title: {
    ...responsiveText(Typography.editorialTitle),
    color: Colors.textPrimary,
    marginBottom: normalizeVertical(Spacing.xs),
  },
  subtitle: {
    ...responsiveText(Typography.body),
    color: Colors.textSecondary,
  },
  addWrapper: {
    marginBottom: normalizeVertical(Spacing.lg),
  },
  listContent: {
    gap: normalizeVertical(Spacing.md),
  },
  rxCard: {
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.xs),
    ...Shadows.card,
  },
  rxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: normalize(Spacing.sm),
  },
  rxTitle: {
    flex: 1,
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
  },
  rxDoctor: {
    ...responsiveText(Typography.caption),
    color: Colors.primaryDark,
  },
  rxSchedule: {
    ...responsiveText(Typography.body),
    color: Colors.textSecondary,
  },
  removeButton: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.md),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.surfaceSubtle,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    marginTop: normalizeVertical(Spacing.xs),
  },
  removeButtonText: {
    ...responsiveText(Typography.label),
    color: Colors.textSecondary,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.xl),
    alignItems: 'center',
    gap: normalizeVertical(Spacing.md),
    ...Shadows.card,
  },
  iconCircle: {
    width: iconBoxSize,
    height: iconBoxSize,
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceMint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  emptyDescription: {
    ...responsiveText(Typography.body),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.78,
  },
});
