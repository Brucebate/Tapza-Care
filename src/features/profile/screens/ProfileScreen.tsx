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
import { DiyaSvgIcon } from '../../../assets/svg';
import { AnimatedToggleSwitch } from '../../../shared/components/AnimatedToggleSwitch';
import { changeAppLanguage } from '../../../shared/i18n';
import { clearServerReservedSlots } from '../../../shared/services/mockBackend';
import {
  getMockNetworkConfig,
  type MockNetworkConfig,
  resetMockNetworkConfig,
  setEmptyDoctors,
  setFailBookingSync,
  setFailFetch,
  setFestivalMode,
  setLatencyMode,
  subscribeMockNetworkConfig,
} from '../../../shared/services/mockNetworkConfig';
import {
  clearAllBookings,
  resetPrescriptionsToDefault,
} from '../../../shared/storage/careData';
import { getPatientName, resetOnboarding } from '../../../shared/storage/mmkv';
import type {
  AppLanguage,
  MainTabParamList,
} from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing, useAppTheme } from '../../../theme';
import { clearCachedHomeConfig } from '../../home/services/configService';
import { styles } from './ProfileScreen.styles';

type Props = BottomTabScreenProps<MainTabParamList, 'Profile'>;

/**
 * Profile tab screen managing patient name, app language, onboarding reset,
 * and Mock Network & Resilience switches (latency, failure, empty list, cache).
 */
export function ProfileScreen({ navigation }: Props) {
  const { t, i18n } = useTranslation();
  const { isFestival, themeColors } = useAppTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const savedName = getPatientName() || t('home.defaultPatientName');
  const currentLanguage: AppLanguage = i18n.language === 'hi' ? 'hi' : 'en';

  const [simConfig, setSimConfig] = useState<MockNetworkConfig>(() =>
    getMockNetworkConfig(),
  );
  const [simNotice, setSimNotice] = useState<string | null>(null);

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
    setSimNotice(t('resilience.simCacheCleared'));
  };

  const handleResetSwitches = () => {
    setSimNotice(null);
    setSimConfig(resetMockNetworkConfig());
  };

  const handleClearBookings = () => {
    clearAllBookings();
    clearServerReservedSlots();
    setSimNotice(t('resilience.simBookingsCleared'));
  };

  const handleResetPrescriptions = () => {
    resetPrescriptionsToDefault();
    setSimNotice(t('resilience.simPrescriptionsReset'));
  };

  return (
    <ScrollView
      testID="profile-screen"
      style={[styles.container, { backgroundColor: themeColors.background }]}
      contentContainerStyle={{
        paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.lg),
        paddingBottom: safeAreaInsets.bottom + normalizeVertical(104),
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.badge,
            {
              backgroundColor: themeColors.surfaceMint,
              borderColor: themeColors.border,
            },
          ]}
        >
          {isFestival ? (
            <DiyaSvgIcon size={normalize(16)} testID="profile-diya-icon" />
          ) : (
            <CircleUserRound size={normalize(16)} color={themeColors.primary} />
          )}
          <Text style={[styles.badgeText, { color: themeColors.primary }]}>
            {t('profile.badge')}
          </Text>
        </View>
        <Text style={styles.title}>{t('profile.title')}</Text>
        <Text style={styles.subtitle}>{t('profile.subtitle')}</Text>
      </View>

      <View style={[styles.card, { borderColor: themeColors.border }]}>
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
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.border,
              },
              pressed && styles.pressedControl,
            ]}
          >
            <Globe size={normalize(16)} color={themeColors.primary} />
            <Text
              style={[styles.actionButtonText, { color: themeColors.primary }]}
            >
              {t('profile.switchLanguageButton')}
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={handleEditOnboarding}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.border,
              },
              pressed && styles.pressedControl,
            ]}
          >
            <RotateCcw size={normalize(16)} color={themeColors.primary} />
            <Text
              style={[styles.actionButtonText, { color: themeColors.primary }]}
            >
              {t('profile.editOnboardingButton')}
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={[styles.card, { borderColor: themeColors.border }]}>
        <View style={styles.sectionHeader}>
          <SlidersHorizontal size={normalize(18)} color={themeColors.primary} />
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
            simConfig.latencyMode === 'slow' && [
              styles.switchRowActive,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.primary,
              },
            ],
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
                  ? themeColors.primary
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
            activeColor={themeColors.primary}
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
            simConfig.failBookingSync && styles.switchRowDanger,
          ]}
        >
          <View
            style={[
              styles.switchIconBox,
              simConfig.failBookingSync && styles.switchIconBoxDanger,
            ]}
          >
            <WifiOff
              size={normalize(16)}
              color={
                simConfig.failBookingSync ? Colors.error : Colors.textSecondary
              }
            />
          </View>
          <Text style={styles.switchLabel}>
            {t('resilience.simFailBookingLabel')}
          </Text>
          <AnimatedToggleSwitch
            testID="sim-fail-booking-switch"
            accessibilityLabel={t('resilience.simFailBookingLabel')}
            activeColor={Colors.error}
            value={simConfig.failBookingSync}
            onValueChange={val => setFailBookingSync(val)}
          />
        </View>

        <View
          style={[
            styles.switchRow,
            simConfig.emptyDoctors && [
              styles.switchRowActive,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.primary,
              },
            ],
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
                simConfig.emptyDoctors
                  ? themeColors.primary
                  : Colors.textSecondary
              }
            />
          </View>
          <Text style={styles.switchLabel}>
            {t('resilience.simEmptyDoctorsLabel')}
          </Text>
          <AnimatedToggleSwitch
            testID="sim-empty-switch"
            accessibilityLabel={t('resilience.simEmptyDoctorsLabel')}
            activeColor={themeColors.primary}
            value={simConfig.emptyDoctors}
            onValueChange={val => setEmptyDoctors(val)}
          />
        </View>

        <View
          style={[
            styles.switchRow,
            simConfig.festivalMode && [
              styles.switchRowActive,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.primary,
              },
            ],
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

        {simNotice ? (
          <Text testID="sim-status-notice" style={styles.noticeText}>
            {simNotice}
          </Text>
        ) : null}

        <View style={styles.actionsRow}>
          <Pressable
            testID="sim-clear-cache-btn"
            accessibilityRole="button"
            onPress={handleClearCache}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.border,
              },
              pressed && styles.pressedControl,
            ]}
          >
            <Trash2 size={normalize(16)} color={themeColors.primary} />
            <Text
              style={[styles.actionButtonText, { color: themeColors.primary }]}
            >
              {t('resilience.simClearCacheCta')}
            </Text>
          </Pressable>

          <Pressable
            testID="sim-reset-btn"
            accessibilityRole="button"
            onPress={handleResetSwitches}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.border,
              },
              pressed && styles.pressedControl,
            ]}
          >
            <RotateCcw size={normalize(16)} color={themeColors.primary} />
            <Text
              style={[styles.actionButtonText, { color: themeColors.primary }]}
            >
              {t('resilience.simResetCta')}
            </Text>
          </Pressable>
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            testID="sim-clear-bookings-btn"
            accessibilityRole="button"
            onPress={handleClearBookings}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.border,
              },
              pressed && styles.pressedControl,
            ]}
          >
            <Trash2 size={normalize(16)} color={themeColors.primary} />
            <Text
              style={[styles.actionButtonText, { color: themeColors.primary }]}
            >
              {t('resilience.simClearBookingsCta')}
            </Text>
          </Pressable>

          <Pressable
            testID="sim-reset-rx-btn"
            accessibilityRole="button"
            onPress={handleResetPrescriptions}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.border,
              },
              pressed && styles.pressedControl,
            ]}
          >
            <RotateCcw size={normalize(16)} color={themeColors.primary} />
            <Text
              style={[styles.actionButtonText, { color: themeColors.primary }]}
            >
              {t('resilience.simResetRxCta')}
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
