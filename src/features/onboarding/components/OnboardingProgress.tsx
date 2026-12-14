import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { normalize } from '../../../shared/utils/responsive';
import { Motion } from '../../../theme';
import { styles } from './OnboardingProgress.styles';

interface OnboardingProgressProps {
  currentStep: 1 | 2;
  totalSteps?: number;
}

const DEFAULT_TOTAL_STEPS = 2;

function ProgressPill({ active }: { active: boolean }) {
  const activeWidth = normalize(28);
  const inactiveWidth = normalize(12);
  const width = useSharedValue(active ? activeWidth : inactiveWidth);

  useEffect(() => {
    width.value = withTiming(active ? activeWidth : inactiveWidth, {
      duration: Motion.duration.headerCollapse,
    });
  }, [active, activeWidth, inactiveWidth, width]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: width.value,
  }));

  return (
    <Animated.View
      style={[
        styles.pill,
        active ? styles.pillActive : styles.pillInactive,
        animatedStyle,
      ]}
    />
  );
}

/**
 * Top header for the 2-step onboarding flow with animated step pills.
 * Step 1 always renders in English; Step 2 follows the selected app language.
 */
export function OnboardingProgress({
  currentStep,
  totalSteps = DEFAULT_TOTAL_STEPS,
}: OnboardingProgressProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.stepCluster}>
        <View style={styles.pillsRow}>
          <ProgressPill active={currentStep === 1} />
          <ProgressPill active={currentStep === 2} />
        </View>
        <Text style={styles.stepText}>
          {t('common.stepIndicator', {
            current: currentStep,
            total: totalSteps,
            ...(currentStep === 1 ? { lng: 'en' } : {}),
          })}
        </Text>
      </View>
    </View>
  );
}
