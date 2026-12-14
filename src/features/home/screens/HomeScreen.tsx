import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Globe, HeartPulse, RotateCcw } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { changeAppLanguage } from '../../../shared/i18n';
import { getPatientName, resetOnboarding } from '../../../shared/storage/mmkv';
import type {
  AppLanguage,
  RootStackParamList,
} from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import { styles } from './HomeScreen.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

/**
 * Localized Home screen greeting the onboarded patient using Instrument Serif
 * and Plus Jakarta Sans theme tokens.
 */
export function HomeScreen({ navigation }: Props) {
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
    navigation.reset({
      index: 0,
      routes: [{ name: 'Onboarding' }],
    });
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.xxl),
          paddingBottom: safeAreaInsets.bottom + normalizeVertical(Spacing.xxl),
        },
      ]}
    >
      <View style={styles.badge}>
        <HeartPulse size={normalize(16)} color={Colors.primary} />
        <Text style={styles.badgeText}>{t('home.badge')}</Text>
      </View>

      <Text style={styles.headline}>
        {t('home.greetingPrefix')}
        <Text style={styles.headlineItalic}>{savedName}</Text>
      </Text>

      <Text style={styles.subtitle}>{t('home.subtitle')}</Text>

      <View style={styles.profileCard}>
        <Text style={styles.profileCardTitle}>{t('home.profileCardTitle')}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>{t('home.languageRowLabel')}</Text>
          <Text style={styles.infoValue}>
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
              styles.secondaryButton,
              pressed && styles.pressedControl,
            ]}
          >
            <Globe size={normalize(16)} color={Colors.primary} />
            <Text style={styles.secondaryButtonText}>
              {t('home.switchLanguageButton')}
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={handleEditOnboarding}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.pressedControl,
            ]}
          >
            <RotateCcw size={normalize(16)} color={Colors.primary} />
            <Text style={styles.secondaryButtonText}>
              {t('home.editProfileButton')}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
