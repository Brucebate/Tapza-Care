import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Motion } from '../../theme';
import { SWITCH_TRAVEL, styles } from './AnimatedToggleSwitch.styles';

interface AnimatedToggleSwitchProps {
  value: boolean;
  onValueChange: (nextValue: boolean) => void;
  activeColor?: string;
  accessibilityLabel?: string;
  testID?: string;
}

const TOGGLE_EASING = Easing.bezier(
  Motion.bezier.standard[0],
  Motion.bezier.standard[1],
  Motion.bezier.standard[2],
  Motion.bezier.standard[3],
);

/**
 * Custom Reanimated pill toggle switch animating only `translateX` and `opacity`
 * on the UI thread for instant response without frame stalls.
 */
export function AnimatedToggleSwitch({
  value,
  onValueChange,
  activeColor = Colors.primary,
  accessibilityLabel,
}: AnimatedToggleSwitchProps) {
  const progress = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(value ? 1 : 0, {
      duration: Motion.duration.stateChange,
      easing: TOGGLE_EASING,
    });
  }, [value, progress]);

  const fillStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * SWITCH_TRAVEL }],
  }));

  const handlePress = () => {
    const nextValue = !value;
    progress.value = withTiming(nextValue ? 1 : 0, {
      duration: Motion.duration.stateChange,
      easing: TOGGLE_EASING,
    });
    onValueChange(nextValue);
  };

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value }}
      onPress={handlePress}
      style={({ pressed }) => [styles.touchTarget, pressed && styles.pressed]}
    >
      <View
        style={[
          styles.track,
          value ? { borderColor: activeColor } : undefined,
        ]}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            styles.trackFill,
            { backgroundColor: activeColor },
            fillStyle,
          ]}
        />
        <Animated.View style={[styles.thumb, thumbStyle]} />
      </View>
    </Pressable>
  );
}
