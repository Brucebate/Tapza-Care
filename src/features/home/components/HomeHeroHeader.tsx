import { ArrowRight, MapPin, Sun } from 'lucide-react-native';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Gradients, Spacing } from '../../../theme';
import { styles } from './HomeHeroHeader.styles';

interface HomeHeroHeaderProps {
  topInset: number;
  collapseDistance: number;
  patientName: string;
  onPressProfile: () => void;
  onPressBookVisit: () => void;
  scrollY: SharedValue<number>;
}

const GRADIENT_START = { x: 0, y: 0 };
const GRADIENT_END = { x: 0, y: 1 };

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return 'TC';
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getGreetingKey():
  | 'home.greetingMorning'
  | 'home.greetingAfternoon'
  | 'home.greetingEvening' {
  const hour = new Date().getHours();
  if (hour < 12) {
    return 'home.greetingMorning';
  }
  if (hour < 17) {
    return 'home.greetingAfternoon';
  }
  return 'home.greetingEvening';
}

/**
 * Full-width parallax teal hero header with greeting, profile avatar,
 * reserved slot for the synchronized sticky Searchbar, hero copy, and CTA.
 */
export function HomeHeroHeader({
  topInset,
  collapseDistance,
  patientName,
  onPressProfile,
  onPressBookVisit,
  scrollY,
}: HomeHeroHeaderProps) {
  const { t } = useTranslation();
  const displayName = patientName.trim() || t('home.defaultPatientName');
  const initials = getInitials(displayName);
  const collapseDistanceValue = useSharedValue(collapseDistance);

  useEffect(() => {
    collapseDistanceValue.value = collapseDistance;
  }, [collapseDistance, collapseDistanceValue]);

  const parallaxBgStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollY.value,
          [-120, 0, 340],
          [-44, 0, 140],
          Extrapolation.CLAMP,
        ),
      },
      {
        scale: interpolate(
          scrollY.value,
          [-120, 0],
          [1.12, 1],
          Extrapolation.CLAMP,
        ),
      },
    ],
  }));

  const topBarAnimatedStyle = useAnimatedStyle(() => {
    const distance = Math.max(1, collapseDistanceValue.value);
    return {
      opacity: interpolate(
        scrollY.value,
        [0, Math.max(1, distance * 0.75)],
        [1, 0],
        Extrapolation.CLAMP,
      ),
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [0, distance],
            [0, -16],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  const heroCopyAnimatedStyle = useAnimatedStyle(() => {
    const distance = Math.max(1, collapseDistanceValue.value);
    return {
      opacity: interpolate(
        scrollY.value,
        [0, Math.max(1, distance * 2.2)],
        [1, 0.25],
        Extrapolation.CLAMP,
      ),
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [0, 300],
            [0, 36],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  return (
    <View style={styles.wrapper}>
      <Animated.View style={[styles.parallaxLayer, parallaxBgStyle]}>
        <LinearGradient
          colors={Gradients.heroHeader}
          start={GRADIENT_START}
          end={GRADIENT_END}
          style={styles.gradientFill}
        />
        <View style={styles.ambientCircleLarge} />
        <View style={styles.ambientCircleSmall} />
      </Animated.View>

      <View
        style={[
          styles.content,
          { paddingTop: topInset + normalizeVertical(Spacing.lg) },
        ]}
      >
        <Animated.View style={[styles.topBar, topBarAnimatedStyle]}>
          <View style={styles.greetingBlock}>
            <View style={styles.greetingRow}>
              <Sun size={normalize(20)} color={Colors.accent} />
              <Text numberOfLines={1} style={styles.greetingText}>
                {t(getGreetingKey())}
                <Text style={styles.greetingName}>{displayName}</Text>
              </Text>
            </View>
            <View style={styles.addressRow}>
              <MapPin size={normalize(13)} color={Colors.secondary} />
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={styles.addressText}
              >
                {t('home.dummyAddress')}
              </Text>
            </View>
          </View>

          <Pressable
            testID="home-profile-avatar-btn"
            accessibilityRole="button"
            accessibilityLabel={t('home.profileA11y')}
            onPress={onPressProfile}
            style={({ pressed }) => [
              styles.avatarButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.avatarInitials}>{initials}</Text>
          </Pressable>
        </Animated.View>

        <View style={styles.searchSlotSpacer} />

        <Animated.View style={[styles.heroCopyBlock, heroCopyAnimatedStyle]}>
          <View style={styles.heroCopyInner}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>{t('home.heroBadge')}</Text>
            </View>
            <Text style={styles.heroTitle}>{t('home.heroTitle')}</Text>
            <Text style={styles.heroSubtitle}>{t('home.heroSubtitle')}</Text>
          </View>

          <Pressable
            testID="home-hero-cta-btn"
            accessibilityRole="button"
            onPress={onPressBookVisit}
            style={({ pressed }) => [styles.heroCta, pressed && styles.pressed]}
          >
            <Text style={styles.heroCtaText}>{t('home.heroCta')}</Text>
            <ArrowRight size={normalize(18)} color={Colors.primaryDark} />
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}
