import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Gradients, Motion, useAppTheme } from '../../theme';
import { styles } from './PrimaryButton.styles';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const GRADIENT_START = { x: 0, y: 0 };
const GRADIENT_END = { x: 1, y: 0 };
const REST_SCALE = 1;
const PRESSED_SCALE = 0.98;

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  rightIcon?: ReactNode;
  testID?: string;
}

/**
 * Primary action button with Tapza teal gradient and 100ms press-state scale feedback.
 */
export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  rightIcon,
  testID,
}: PrimaryButtonProps) {
  const { isFestival } = useAppTheme();
  const scale = useSharedValue(REST_SCALE);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (!disabled) {
      scale.value = withTiming(PRESSED_SCALE, {
        duration: Motion.duration.stateChange,
      });
    }
  };

  const handlePressOut = () => {
    scale.value = withTiming(REST_SCALE, {
      duration: Motion.duration.stateChange,
    });
  };

  return (
    <AnimatedPressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.wrapper,
        disabled && styles.disabledWrapper,
        animatedStyle,
      ]}
    >
      <LinearGradient
        colors={
          disabled
            ? Gradients.disabledAction
            : isFestival
              ? Gradients.festivalPrimaryAction
              : Gradients.primaryAction
        }
        start={GRADIENT_START}
        end={GRADIENT_END}
        style={styles.gradient}
      >
        <Text style={styles.label}>{label}</Text>
        {rightIcon ? <View style={styles.iconSlot}>{rightIcon}</View> : null}
      </LinearGradient>
    </AnimatedPressable>
  );
}
