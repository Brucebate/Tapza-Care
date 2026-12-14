import type { ReactNode } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { normalizeVertical } from '../utils/responsive';
import { Motion } from '../../theme';

interface ViewportRevealProps {
  scrollY: SharedValue<number>;
  viewportHeight: SharedValue<number>;
  children: ReactNode;
}

const STANDARD_EASING = Easing.bezier(
  Motion.bezier.standard[0],
  Motion.bezier.standard[1],
  Motion.bezier.standard[2],
  Motion.bezier.standard[3],
);

const INITIAL_OFFSET_Y = normalizeVertical(Motion.reveal.offsetY);
const VIEWPORT_THRESHOLD = normalizeVertical(Motion.reveal.viewportThreshold);

/**
 * Animates a scrollable section smoothly into view on the UI thread once its
 * top edge crosses into the visible viewport.
 */
export function ViewportReveal({
  scrollY,
  viewportHeight,
  children,
}: ViewportRevealProps) {
  const sectionY = useSharedValue(0);
  const isMeasured = useSharedValue(false);
  const hasRevealed = useSharedValue(false);
  const progress = useSharedValue(0);

  useAnimatedReaction(
    () => {
      if (!isMeasured.value || hasRevealed.value) {
        return false;
      }
      return (
        sectionY.value <=
        scrollY.value + viewportHeight.value - VIEWPORT_THRESHOLD
      );
    },
    (shouldReveal, prevShouldReveal) => {
      if (shouldReveal && !prevShouldReveal && !hasRevealed.value) {
        hasRevealed.value = true;
        progress.value = withTiming(1, {
          duration: Motion.duration.sectionReveal,
          easing: STANDARD_EASING,
        });
      }
    },
  );

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [
      {
        translateY: interpolate(
          progress.value,
          [0, 1],
          [INITIAL_OFFSET_Y, 0],
          Extrapolation.CLAMP,
        ),
      },
      {
        scale: interpolate(
          progress.value,
          [0, 1],
          [Motion.reveal.initialScale, 1],
          Extrapolation.CLAMP,
        ),
      },
    ],
  }));

  const handleLayout = (event: LayoutChangeEvent) => {
    sectionY.value = event.nativeEvent.layout.y;
    isMeasured.value = true;
  };

  return (
    <Animated.View onLayout={handleLayout} style={animatedStyle}>
      {children}
    </Animated.View>
  );
}
