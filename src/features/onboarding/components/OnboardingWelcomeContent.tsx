import { BellRing, Clock, HeartPulse } from 'lucide-react-native';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { normalize } from '../../../shared/utils/responsive';
import { Colors, Gradients, Motion } from '../../../theme';
import { styles } from './OnboardingWelcomeContent.styles';

interface FeatureItem {
  key: string;
  titleKey:
    | 'onboardingWelcome.features.remindersTitle'
    | 'onboardingWelcome.features.routineTitle'
    | 'onboardingWelcome.features.familyTitle';
  descriptionKey:
    | 'onboardingWelcome.features.remindersDescription'
    | 'onboardingWelcome.features.routineDescription'
    | 'onboardingWelcome.features.familyDescription';
  Icon: ComponentType<{ size?: number; color?: string }>;
  iconBg: string;
  iconColor: string;
}

const FEATURES: readonly FeatureItem[] = [
  {
    key: 'reminders',
    titleKey: 'onboardingWelcome.features.remindersTitle',
    descriptionKey: 'onboardingWelcome.features.remindersDescription',
    Icon: BellRing,
    iconBg: Colors.surfaceAqua,
    iconColor: Colors.primary,
  },
  {
    key: 'routine',
    titleKey: 'onboardingWelcome.features.routineTitle',
    descriptionKey: 'onboardingWelcome.features.routineDescription',
    Icon: Clock,
    iconBg: Colors.surfaceMint,
    iconColor: Colors.success,
  },
  {
    key: 'family',
    titleKey: 'onboardingWelcome.features.familyTitle',
    descriptionKey: 'onboardingWelcome.features.familyDescription',
    Icon: HeartPulse,
    iconBg: Colors.accentSoft,
    iconColor: Colors.warning,
  },
];

const HERO_AURA_START = { x: 0, y: 0 };
const HERO_AURA_END = { x: 1, y: 1 };
const TAPZA_LOGO = require('../../../assets/icons/tapza.png');

/**
 * Step 1 content for the unified Onboarding screen:
 * presents Tapza Care's core capabilities and keeps card positions stable
 * across English and Hindi toggles.
 */
export function OnboardingWelcomeContent() {
  const { t } = useTranslation();

  return (
    <View>
      <View style={styles.heroSection}>
        <LinearGradient
          colors={Gradients.heroAura}
          start={HERO_AURA_START}
          end={HERO_AURA_END}
          style={styles.heroHalo}
        >
          <View style={styles.heroLogoCard}>
            <Image
              source={TAPZA_LOGO}
              style={styles.heroLogo}
              resizeMode="contain"
              accessibilityLabel={t('common.brandName', { lng: 'en' })}
            />
          </View>
        </LinearGradient>

        <View style={styles.badge}>
          <HeartPulse size={normalize(16)} color={Colors.primary} />
          <Text style={styles.badgeText}>
            {t('onboardingWelcome.badge', { lng: 'en' })}
          </Text>
        </View>

        <View style={styles.heroTextBlock}>
          <Text style={styles.headline}>
            {t('onboardingWelcome.titleStart', { lng: 'en' })}
            <Text style={styles.headlineItalic}>
              {t('onboardingWelcome.titleItalic', { lng: 'en' })}
            </Text>
          </Text>

          <Text style={styles.subtitle}>
            {t('onboardingWelcome.subtitle', { lng: 'en' })}
          </Text>
        </View>
      </View>

      <View style={styles.featuresList}>
        {FEATURES.map((item, index) => {
          const IconComponent = item.Icon;
          return (
            <Animated.View
              key={item.key}
              entering={FadeInDown.duration(Motion.duration.sheetExpand).delay(
                index * Motion.delay.staggerStep,
              )}
              style={styles.featureCard}
            >
              <View
                style={[styles.featureIconBox, { backgroundColor: item.iconBg }]}
              >
                <IconComponent
                  size={normalize(22)}
                  color={item.iconColor}
                />
              </View>

              <View style={styles.featureTextGroup}>
                <Text style={styles.featureTitle}>
                  {t(item.titleKey, { lng: 'en' })}
                </Text>
                <Text style={styles.featureDescription}>
                  {t(item.descriptionKey, { lng: 'en' })}
                </Text>
              </View>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
}
