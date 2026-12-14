import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: normalize(Spacing.xxl),
  },
  badge: {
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
  headline: {
    ...responsiveText(Typography.editorialHero),
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: normalizeVertical(Spacing.sm),
  },
  headlineItalic: {
    ...Typography.editorialHeroItalic,
    color: Colors.primary,
  },
  subtitle: {
    ...responsiveText(Typography.bodyMedium),
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: normalizeVertical(Spacing.section),
  },
  profileCard: {
    width: '100%',
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.lg),
    gap: normalizeVertical(Spacing.md),
    ...Shadows.card,
  },
  profileCardTitle: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: normalizeVertical(Spacing.sm),
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  infoLabel: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  infoValue: {
    ...responsiveText(Typography.label),
    color: Colors.textPrimary,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: normalize(Spacing.sm),
  },
  secondaryButton: {
    minHeight: Math.max(44, normalizeVertical(44)),
    paddingHorizontal: normalize(Spacing.md),
    borderRadius: normalize(Radii.default),
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
  },
  secondaryButtonText: {
    ...responsiveText(Typography.label),
    color: Colors.primary,
  },
  pressedControl: {
    opacity: 0.6,
  },
});
