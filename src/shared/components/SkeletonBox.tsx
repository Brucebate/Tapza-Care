import { useEffect } from 'react';
import type { DimensionValue, StyleProp, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Motion, Radii } from '../../theme';

interface SkeletonBoxProps {
  width: DimensionValue;
  height: number;
  borderRadius?: number;
  tone?: 'surface' | 'hero';
  style?: StyleProp<ViewStyle>;
}

const MIN_OPACITY = 0.45;
const MAX_OPACITY = 0.9;

/**
 * Reanimated pulsing placeholder block used to compose shape-matched skeletons.
 */
export function SkeletonBox({
  width,
  height,
  borderRadius = Radii.sm,
  tone = 'surface',
  style,
}: SkeletonBoxProps) {
  const opacity = useSharedValue(MIN_OPACITY);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(MAX_OPACITY, {
        duration: Motion.duration.skeletonPulse,
      }),
      -1,
      true,
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const backgroundColor =
    tone === 'hero' ? Colors.overlayWhite15 : Colors.border;

  return (
    <Animated.View
      style={[
        { width, height, borderRadius, backgroundColor },
        animatedStyle,
        style,
      ]}
    />
  );
}
