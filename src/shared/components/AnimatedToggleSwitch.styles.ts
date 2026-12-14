import { StyleSheet } from 'react-native';
import { normalize, normalizeVertical } from '../utils/responsive';
import { Colors, Radii, Shadows } from '../../theme';

export const SWITCH_TRACK_WIDTH = normalize(52);
export const SWITCH_TRACK_HEIGHT = normalizeVertical(30);
export const SWITCH_THUMB_SIZE = normalize(24);
export const SWITCH_PADDING = normalize(3);
export const SWITCH_TRAVEL =
  SWITCH_TRACK_WIDTH - SWITCH_THUMB_SIZE - SWITCH_PADDING * 2;

export const styles = StyleSheet.create({
  touchTarget: {
    minWidth: Math.max(44, SWITCH_TRACK_WIDTH),
    minHeight: Math.max(44, normalizeVertical(44)),
    alignItems: 'center',
    justifyContent: 'center',
  },
  track: {
    width: SWITCH_TRACK_WIDTH,
    height: SWITCH_TRACK_HEIGHT,
    borderRadius: Radii.full,
    padding: SWITCH_PADDING,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    backgroundColor: Colors.surfaceSubtle,
    overflow: 'hidden',
  },
  trackFill: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: Radii.full,
  },
  thumb: {
    width: SWITCH_THUMB_SIZE,
    height: SWITCH_THUMB_SIZE,
    borderRadius: Radii.full,
    backgroundColor: Colors.surface,
    ...Shadows.card,
  },
  pressed: {
    opacity: 0.85,
  },
});
