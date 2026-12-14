import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CircleUserRound, Globe, RotateCcw } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { changeAppLanguage } from '../../../shared/i18n';
import { getPatientName, resetOnboarding } from '../../../shared/storage/mmkv';
import type {
  AppLanguage,
  MainTabParamList,
} from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import { styles } from './ProfileScreen.styles';

type Props = BottomTabScreenProps<MainTabParamList, 'Profile'>;

/**
 * Profile tab screen managing patient name, app language, and onboarding reset.
 */
export function ProfileScreen({ navigation }: Props) {
  const { t, i18n } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const savedName = getPatientName() || t('home.defaultPatientName');
  const currentLanguage: AppLanguage = i18n.language === 'hi' ? 'hi' : 'en';

  const handleToggleLanguage = () => {
    const nextLanguage: AppLanguage = currentLanguage === 'en' ? 'hi' : 'en';
    changeAppLanguage(nextLanguage);
  };

  const handleEditOnboarding = () => {
    resetOnboarding();
    navigation.getParent()?.reset({
      index: 0,
      routes: [{ name: 'Onboarding' }],
    });
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.lg),
          paddingBottom: safeAreaInsets.bottom + normalizeVertical(96),
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.badge}>
          <CircleUserRound size={normalize(16)} color={Colors.primary} />
          <Text style={styles.badgeText}>{t('profile.badge')}</Text>
        </View>
        <Text style={styles.title}>{t('profile.title')}</Text>
        <Text style={styles.subtitle}>{t('profile.subtitle')}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>{t('profile.patientNameLabel')}</Text>
          <Text style={styles.rowValue}>{savedName}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.rowLabel}>{t('profile.languageLabel')}</Text>
          <Text style={styles.rowValue}>
            {currentLanguage === 'hi'
              ? t('home.languageValueHi')
              : t('home.languageValueEn')}
          </Text>
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            accessibilityRole="button"
            onPress={handleToggleLanguage}
            style={({ pressed }) => [
              styles.actionButton,
              pressed && styles.pressedControl,
            ]}
          >
            <Globe size={normalize(16)} color={Colors.primary} />
            <Text style={styles.actionButtonText}>
              {t('profile.switchLanguageButton')}
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={handleEditOnboarding}
            style={({ pressed }) => [
              styles.actionButton,
              pressed && styles.pressedControl,
            ]}
          >
            <RotateCcw size={normalize(16)} color={Colors.primary} />
            <Text style={styles.actionButtonText}>
              {t('profile.editOnboardingButton')}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
