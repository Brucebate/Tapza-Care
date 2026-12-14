import { StyleSheet } from 'react-native';
import {
  normalize,
  normalizeVertical,
  responsiveText,
} from '../../../shared/utils/responsive';
import { Colors, Radii, Spacing, Typography } from '../../../theme';

const NOTCH_SIZE = normalize(12);
const NOTCH_RADIUS = NOTCH_SIZE / 2;
export const BANK_TILE_SIZE = normalize(38);

export const styles = StyleSheet.create({
  section: {
    paddingTop: normalizeVertical(Spacing.md),
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: normalize(Spacing.pageMargin),
    gap: normalize(Spacing.sm),
  },
  ticketCard: {
    width: normalize(288),
    minHeight: normalizeVertical(58),
    backgroundColor: Colors.surfaceOffer,
    borderRadius: normalize(Radii.default),
    paddingHorizontal: normalize(Spacing.lg),
    paddingVertical: normalizeVertical(Spacing.sm),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Spacing.md),
    overflow: 'hidden',
  },
  ticketCardApplied: {
    backgroundColor: Colors.surfaceOfferApplied,
  },
  notchLeft: {
    position: 'absolute',
    left: -NOTCH_RADIUS,
    top: '50%',
    marginTop: -NOTCH_RADIUS,
    width: NOTCH_SIZE,
    height: NOTCH_SIZE,
    borderRadius: NOTCH_RADIUS,
    backgroundColor: Colors.background,
  },
  notchRight: {
    position: 'absolute',
    right: -NOTCH_RADIUS,
    top: '50%',
    marginTop: -NOTCH_RADIUS,
    width: NOTCH_SIZE,
    height: NOTCH_SIZE,
    borderRadius: NOTCH_RADIUS,
    backgroundColor: Colors.background,
  },
  iconTile: {
    width: BANK_TILE_SIZE,
    height: BANK_TILE_SIZE,
    borderRadius: normalize(Radii.sm),
    backgroundColor: Colors.surface,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyBlock: {
    flex: 1,
    gap: normalizeVertical(2),
  },
  title: {
    ...responsiveText(Typography.ticketTitle),
    ...Typography.tabularNumbers,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...responsiveText(Typography.ticketSubtitle),
    ...Typography.tabularNumbers,
    color: Colors.textMuted,
  },
  subtitleApplied: {
    color: Colors.success,
  },
  pressed: {
    opacity: 0.78,
  },
});
