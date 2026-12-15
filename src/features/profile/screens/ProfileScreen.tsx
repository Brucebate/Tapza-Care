import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  CircleUserRound,
  Gauge,
  Globe,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  UserX,
  WifiOff,
} from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnimatedToggleSwitch } from '../../../shared/components/AnimatedToggleSwitch';
import { changeAppLanguage } from '../../../shared/i18n';
import {
  getMockNetworkConfig,
  type MockNetworkConfig,
  resetMockNetworkConfig,
  setEmptyDoctors,
  setFailFetch,
  setFestivalMode,
  setLatencyMode,
  subscribeMockNetworkConfig,
} from '../../../shared/services/mockNetworkConfig';
import { getPatientName, resetOnboarding } from '../../../shared/storage/mmkv';
import type {
  AppLanguage,
  MainTabParamList,
} from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import { clearCachedHomeConfig } from '../../home/services/configService';
import { styles } from './ProfileScreen.styles';

type Props = BottomTabScreenProps<MainTabParamList, 'Profile'>;

/**
 * Profile tab screen managing patient name, app language, onboarding reset,
 * and Mock Network & Resilience switches (latency, failure, empty list, cache).
 */
export function ProfileScreen({ navigation }: Props) {
  const { t, i18n } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const savedName = getPatientName() || t('home.defaultPatientName');
  const currentLanguage: AppLanguage = i18n.language === 'hi' ? 'hi' : 'en';

  const [simConfig, setSimConfig] = useState<MockNetworkConfig>(() =>
    getMockNetworkConfig(),
  );
  const [cacheNotice, setCacheNotice] = useState(false);

  useEffect(() => {
    return subscribeMockNetworkConfig(next => {
      setSimConfig(next);
    });
  }, []);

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

  const handleClearCache = () => {
    clearCachedHomeConfig();
    setCacheNotice(true);
  };

  const handleResetSwitches = () => {
    setCacheNotice(false);
    setSimConfig(resetMockNetworkConfig());
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.lg),
        paddingBottom: safeAreaInsets.bottom + normalizeVertical(104),
      }}
      showsVerticalScrollIndicator={false}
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

      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <SlidersHorizontal size={normalize(18)} color={Colors.primary} />
          <Text style={styles.sectionTitle}>
            {t('resilience.simSectionTitle')}
          </Text>
        </View>
        <Text style={styles.sectionSubtitle}>
          {t('resilience.simSectionSubtitle')}
        </Text>

        <View
          style={[
            styles.switchRow,
            simConfig.latencyMode === 'slow' && styles.switchRowActive,
          ]}
        >
          <View
            style={[
              styles.switchIconBox,
              simConfig.latencyMode === 'slow' && styles.switchIconBoxActive,
            ]}
          >
            <Gauge
              size={normalize(16)}
              color={
                simConfig.latencyMode === 'slow'
                  ? Colors.primary
                  : Colors.textSecondary
              }
            />
          </View>
          <Text style={styles.switchLabel}>
            {t('resilience.simSlowLabel')}
          </Text>
          <AnimatedToggleSwitch
            testID="sim-slow-switch"
            accessibilityLabel={t('resilience.simSlowLabel')}
            value={simConfig.latencyMode === 'slow'}
            onValueChange={val => setLatencyMode(val ? 'slow' : 'normal')}
          />
        </View>

        <View
          style={[
            styles.switchRow,
            simConfig.failFetch && styles.switchRowDanger,
          ]}
        >
          <View
            style={[
              styles.switchIconBox,
              simConfig.failFetch && styles.switchIconBoxDanger,
            ]}
          >
            <WifiOff
              size={normalize(16)}
              color={simConfig.failFetch ? Colors.error : Colors.textSecondary}
            />
          </View>
          <Text style={styles.switchLabel}>
            {t('resilience.simFailLabel')}
          </Text>
          <AnimatedToggleSwitch
            testID="sim-fail-switch"
            accessibilityLabel={t('resilience.simFailLabel')}
            activeColor={Colors.error}
            value={simConfig.failFetch}
            onValueChange={val => setFailFetch(val)}
          />
        </View>

        <View
          style={[
            styles.switchRow,
            simConfig.emptyDoctors && styles.switchRowActive,
          ]}
        >
          <View
            style={[
              styles.switchIconBox,
              simConfig.emptyDoctors && styles.switchIconBoxActive,
            ]}
          >
            <UserX
              size={normalize(16)}
              color={
                simConfig.emptyDoctors ? Colors.primary : Colors.textSecondary
              }
            />
          </View>
          <Text style={styles.switchLabel}>
            {t('resilience.simEmptyDoctorsLabel')}
          </Text>
          <AnimatedToggleSwitch
            testID="sim-empty-switch"
            accessibilityLabel={t('resilience.simEmptyDoctorsLabel')}
            value={simConfig.emptyDoctors}
            onValueChange={val => setEmptyDoctors(val)}
          />
        </View>

        <View
          style={[
            styles.switchRow,
            simConfig.festivalMode && styles.switchRowActive,
          ]}
        >
          <View
            style={[
              styles.switchIconBox,
              simConfig.festivalMode && styles.switchIconBoxActive,
            ]}
          >
            <Sparkles
              size={normalize(16)}
              color={
                simConfig.festivalMode ? Colors.accent : Colors.textSecondary
              }
            />
          </View>
          <Text style={styles.switchLabel}>
            {t('resilience.simFestivalLabel')}
          </Text>
          <AnimatedToggleSwitch
            testID="sim-festival-switch"
            accessibilityLabel={t('resilience.simFestivalLabel')}
            activeColor={Colors.accent}
            value={simConfig.festivalMode}
            onValueChange={val => setFestivalMode(val)}
          />
        </View>

        {cacheNotice ? (
          <Text style={styles.noticeText}>
            {t('resilience.simCacheCleared')}
          </Text>
        ) : null}

        <View style={styles.actionsRow}>
          <Pressable
            testID="sim-clear-cache-btn"
            accessibilityRole="button"
            onPress={handleClearCache}
            style={({ pressed }) => [
              styles.actionButton,
              pressed && styles.pressedControl,
            ]}
          >
            <Trash2 size={normalize(16)} color={Colors.primary} />
            <Text style={styles.actionButtonText}>
              {t('resilience.simClearCacheCta')}
            </Text>
          </Pressable>

          <Pressable
            testID="sim-reset-btn"
            accessibilityRole="button"
            onPress={handleResetSwitches}
            style={({ pressed }) => [
              styles.actionButton,
              pressed && styles.pressedControl,
            ]}
          >
            <RotateCcw size={normalize(16)} color={Colors.primary} />
            <Text style={styles.actionButtonText}>
              {t('resilience.simResetCta')}
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
