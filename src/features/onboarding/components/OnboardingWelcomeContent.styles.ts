import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

const heroHaloSize = normalize(92);
const heroLogoSize = normalize(55);
const heroLogoCardSize = normalize(68);
const featureIconSize = Math.max(44, normalize(44));

export const styles = StyleSheet.create({
  heroSection: {
    alignItems: 'center',
    marginBottom: normalizeVertical(Spacing.md),
  },
  heroHalo: {
    width: heroHaloSize,
    height: heroHaloSize,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: normalizeVertical(Spacing.sm),
  },
  heroLogoCard: {
    width: heroLogoCardSize,
    height: heroLogoCardSize,
    borderRadius: normalize(Radii.lg),
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalizeVertical(Spacing.sm),
    // ...Shadows.card,
  },
  heroLogo: {
    width: heroLogoSize,
    height: heroLogoSize,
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
    marginBottom: normalizeVertical(Spacing.sm),
  },
  badgeText: {
    ...responsiveText(Typography.label),
    color: Colors.primary,
  },
  heroTextBlock: {
    width: '100%',
    minHeight: normalizeVertical(126),
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  headline: {
    ...responsiveText(Typography.editorialCompact),
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: normalizeVertical(Spacing.xs),
  },
  headlineItalic: {
    ...Typography.editorialHeroItalic,
    color: Colors.primary,
  },
  subtitle: {
    ...responsiveText(Typography.body),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  featuresList: {
    gap: normalizeVertical(Spacing.sm),
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.md),
    ...Shadows.card,
  },
  featureIconBox: {
    width: featureIconSize,
    height: featureIconSize,
    borderRadius: normalize(Radii.default),
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTextGroup: {
    flex: 1,
    gap: normalizeVertical(Spacing.xs),
  },
  featureTitle: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
  },
  featureDescription: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
});
