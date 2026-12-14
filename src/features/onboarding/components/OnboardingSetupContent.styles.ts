import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Shadows, Spacing, Typography } from '../../../theme';

const glyphBoxSize = Math.max(44, normalize(44));
const touchTargetSize = Math.max(44, normalize(44));

export const styles = StyleSheet.create({
  header: {
    marginBottom: normalizeVertical(Spacing.lg),
  },
  headline: {
    ...responsiveText(Typography.editorialCompact),
    color: Colors.textPrimary,
    marginBottom: normalizeVertical(Spacing.xs),
  },
  headlineItalic: {
    ...Typography.editorialHeroItalic,
    color: Colors.primary,
  },
  subtitle: {
    ...responsiveText(Typography.body),
    color: Colors.textSecondary,
  },
  section: {
    marginBottom: normalizeVertical(Spacing.lg),
  },
  sectionLabel: {
    ...responsiveText(Typography.label),
    color: Colors.textPrimary,
    marginBottom: normalizeVertical(Spacing.sm),
  },
  languageGrid: {
    flexDirection: 'row',
    gap: normalize(Spacing.md),
  },
  languageCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.md),
    padding: normalize(Spacing.md),
    ...Shadows.card,
  },
  languageCardSelected: {
    backgroundColor: Colors.surfaceMint,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  pressedCard: {
    opacity: 0.6,
  },
  languageTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: normalizeVertical(Spacing.md),
  },
  glyphBox: {
    width: glyphBoxSize,
    height: glyphBoxSize,
    borderRadius: normalize(Radii.default),
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyphBoxDefault: {
    backgroundColor: Colors.surfaceSubtle,
  },
  glyphBoxSelected: {
    backgroundColor: Colors.secondary,
  },
  glyphText: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textSecondary,
  },
  glyphTextSelected: {
    color: Colors.primary,
  },
  languageTitle: {
    ...responsiveText(Typography.cardTitle),
    color: Colors.textPrimary,
    marginBottom: normalizeVertical(Spacing.xs),
  },
  languageSubtitle: {
    ...responsiveText(Typography.caption),
    color: Colors.textSecondary,
  },
  inputCard: {
    minHeight: Math.max(44, normalizeVertical(56)),
    backgroundColor: Colors.surface,
    borderRadius: normalize(Radii.default),
    borderWidth: 1,
    borderColor: Colors.border,
    paddingLeft: normalize(Spacing.lg),
    paddingRight: normalize(Spacing.xs),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
  },
  inputCardFocused: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  inputCardError: {
    borderWidth: 1.5,
    borderColor: Colors.error,
  },
  textInput: {
    flex: 1,
    ...responsiveText(Typography.bodyLg),
    color: Colors.textPrimary,
    paddingVertical: normalizeVertical(Spacing.md),
  },
  clearButton: {
    width: touchTargetSize,
    height: touchTargetSize,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.xs),
    marginTop: normalizeVertical(Spacing.sm),
  },
  errorText: {
    ...responsiveText(Typography.caption),
    color: Colors.error,
    flex: 1,
  },
  previewChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.sm),
    backgroundColor: Colors.surfaceMint,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: normalize(Radii.default),
    paddingHorizontal: normalize(Spacing.md),
    paddingVertical: normalizeVertical(Spacing.sm),
    marginTop: normalizeVertical(Spacing.md),
  },
  previewText: {
    ...responsiveText(Typography.caption),
    color: Colors.primaryDark,
    flex: 1,
  },
  helperText: {
    ...responsiveText(Typography.caption),
    color: Colors.textMuted,
    marginTop: normalizeVertical(Spacing.sm),
  },
});
