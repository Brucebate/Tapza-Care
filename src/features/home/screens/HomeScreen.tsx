import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { LogOut, WifiOff } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StatusBar, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ViewportReveal } from '../../../shared/components/ViewportReveal';
import { subscribeMockNetworkConfig } from '../../../shared/services/mockNetworkConfig';
import {
  isPromoApplied,
  setPromoApplied,
} from '../../../shared/storage/careData';
import { getPatientName } from '../../../shared/storage/mmkv';
import type { LayoutSectionConfig } from '../../../shared/types/api';
import type { MainTabParamList } from '../../../shared/types/navigation';
import {
  normalize,
  normalizeVertical,
  useResponsive,
} from '../../../shared/utils/responsive';
import { Colors, Motion, Spacing, useAppTheme } from '../../../theme';
import { type DoctorProfile, DOCTORS } from '../../doctors';
import { fetchDoctors } from '../../doctors/services/doctorsApi';
import { AvailableDoctorsSection } from '../components/AvailableDoctorsSection';
import {
  CategoryServicesSection,
  type ServiceSelectionPayload,
} from '../components/CategoryServicesSection';
import { FamilyWellnessSection } from '../components/FamilyWellnessSection';
import { FestivalBanner } from '../components/FestivalBanner';
import {
  type HealthcareCategoryId,
  HomeCategoriesStrip,
} from '../components/HomeCategoriesStrip';
import { HomeHeroHeader } from '../components/HomeHeroHeader';
import {
  SEARCH_BAR_HEIGHT,
  TOP_BAR_HEIGHT,
} from '../components/HomeHeroHeader.styles';
import { HomeSkeleton } from '../components/HomeSkeleton';
import { OfferStripBanner } from '../components/OfferStripBanner';
import {
  type QuickActionId,
  QuickActionsSection,
} from '../components/QuickActionsSection';
import { QuickBookingSheet } from '../components/QuickBookingSheet';
import { RemindersSheet } from '../components/RemindersSheet';
import { SectionBand } from '../components/SectionBand';
import { SeniorCarePromo } from '../components/SeniorCarePromo';
import { StickySearchHeader } from '../components/StickySearchHeader';
import { useDoubleBackExit } from '../hooks/useDoubleBackExit';
import {
  DEFAULT_HOME_CONFIG,
  fetchHomeConfig,
  getCachedHomeConfig,
  type HomeConfig,
} from '../services/configService';
import { styles } from './HomeScreen.styles';

type Props = BottomTabScreenProps<MainTabParamList, 'Home'>;

const SCROLL_THROTTLE_MS = 16;

/**
 * Tapza Care Home screen featuring `/config` caching & fallback resilience,
 * shape-matched HomeSkeleton on cold slow start, parallax hero, sticky search bar,
 * viewport reveal animations, and interactive booking/reminder sheets.
 */
export function HomeScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { themeColors, applyHomeConfig } = useAppTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const { showExitSnackbar } = useDoubleBackExit(isFocused);
  const { screenHeight } = useResponsive();
  const scrollY = useSharedValue(0);
  const viewportHeight = useSharedValue(screenHeight);

  const bookingSheetRef = useRef<BottomSheetModal>(null);
  const remindersSheetRef = useRef<BottomSheetModal>(null);
  const isMountedRef = useRef(true);

  const initialCachedConfig = getCachedHomeConfig();

  const [homeConfig, setHomeConfig] = useState<HomeConfig | null>(
    initialCachedConfig,
  );
  const [configLoading, setConfigLoading] = useState<boolean>(
    initialCachedConfig === null,
  );
  const [configFailed, setConfigFailed] = useState(false);

  const [doctors, setDoctors] = useState<readonly DoctorProfile[]>(DOCTORS);
  const [doctorsLoading, setDoctorsLoading] = useState(false);
  const [doctorsError, setDoctorsError] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<HealthcareCategoryId>('consult');
  const [patientName, setPatientName] = useState(() => getPatientName());
  const [promoApplied, setPromoAppliedState] = useState(() =>
    isPromoApplied(),
  );
  const [bookingDraft, setBookingDraft] =
    useState<ServiceSelectionPayload | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const loadConfig = useCallback(async () => {
    const cached = getCachedHomeConfig();
    if (!cached) {
      setConfigLoading(true);
    }

    try {
      const fresh = await fetchHomeConfig();
      if (!isMountedRef.current) {
        return;
      }
      setHomeConfig(fresh);
      applyHomeConfig(fresh);
      setConfigFailed(false);
      setConfigLoading(false);
    } catch {
      if (!isMountedRef.current) {
        return;
      }
      setHomeConfig(cached ?? DEFAULT_HOME_CONFIG);
      setConfigFailed(true);
      setConfigLoading(false);
    }
  }, [applyHomeConfig]);

  const loadDoctors = useCallback(async () => {
    setDoctorsLoading(true);
    setDoctorsError(false);

    try {
      const list = await fetchDoctors();
      if (!isMountedRef.current) {
        return;
      }
      setDoctors(list);
      setDoctorsLoading(false);
    } catch {
      if (!isMountedRef.current) {
        return;
      }
      setDoctorsError(true);
      setDoctorsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConfig();
    loadDoctors();
  }, [loadConfig, loadDoctors]);

  useEffect(() => {
    return subscribeMockNetworkConfig(() => {
      if (isFocused) {
        loadConfig();
        loadDoctors();
      }
    });
  }, [isFocused, loadConfig, loadDoctors]);

  useFocusEffect(
    useCallback(() => {
      setPatientName(getPatientName());
      setPromoAppliedState(isPromoApplied());
      loadConfig();
      loadDoctors();
    }, [loadConfig, loadDoctors]),
  );

  const searchInitialTop =
    safeAreaInsets.top +
    normalizeVertical(Spacing.lg) +
    TOP_BAR_HEIGHT +
    normalizeVertical(Spacing.md);
  const searchDockedTop = safeAreaInsets.top + normalizeVertical(Spacing.sm);
  const collapseDistance = Math.max(1, searchInitialTop - searchDockedTop);
  const stickyBackdropHeight =
    searchDockedTop + SEARCH_BAR_HEIGHT + normalizeVertical(Spacing.sm);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const openBookingSheet = (service: ServiceSelectionPayload | null) => {
    setBookingDraft(service);
    bookingSheetRef.current?.present();
  };

  const handleQuickAction = (action: QuickActionId) => {
    switch (action) {
      case 'book':
        openBookingSheet(null);
        break;
      case 'prescriptions':
        navigation.navigate('Prescriptions');
        break;
      case 'reminders':
        remindersSheetRef.current?.present();
        break;
      case 'family':
        break;
    }
  };

  const handleToggleOffer = () => {
    const next = setPromoApplied(!promoApplied);
    setPromoAppliedState(next);
  };

  const handleSeeAllDoctors = () => {
    navigation.getParent()?.navigate('Doctors');
  };

  if (homeConfig === null && configLoading) {
    return (
      <View style={styles.container}>
        {isFocused ? <StatusBar barStyle="light-content" /> : null}
        <HomeSkeleton />
      </View>
    );
  }

  const activeConfig = homeConfig ?? DEFAULT_HOME_CONFIG;

  const renderSection = (section: LayoutSectionConfig) => {
    switch (section.type) {
      case 'wellness_bento':
        return (
          <View key={section.id}>
            <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
              <FamilyWellnessSection
                onPressDoctorVisit={handleSeeAllDoctors}
              />
            </ViewportReveal>
            {configFailed ? (
              <View
                testID="home-config-status-banner"
                style={styles.configBannerWrapper}
              >
                <View style={styles.configBanner}>
                  <View style={styles.configBannerInfo}>
                    <WifiOff size={normalize(16)} color={Colors.warning} />
                    <Text style={styles.configBannerText}>
                      {activeConfig.source === 'cache'
                        ? t('resilience.cachedBanner')
                        : t('resilience.fallbackBanner')}
                    </Text>
                  </View>
                  <Pressable
                    testID="home-config-retry-btn"
                    accessibilityRole="button"
                    onPress={loadConfig}
                    style={({ pressed }) => [
                      styles.configRetryBtn,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.configRetryText}>
                      {t('resilience.retryCta')}
                    </Text>
                  </Pressable>
                </View>
              </View>
            ) : null}
          </View>
        );
      case 'festival_banner':
        return activeConfig.theme.festival ? (
          <SectionBand key={section.id} background={section.background}>
            <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
              <FestivalBanner festival={activeConfig.theme.festival} />
            </ViewportReveal>
          </SectionBand>
        ) : null;
      case 'categories':
        return (
          <SectionBand key={section.id} background={section.background}>
            <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
              <HomeCategoriesStrip
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </ViewportReveal>
          </SectionBand>
        );
      case 'service_spotlight':
        return (
          <SectionBand key={section.id} background={section.background}>
            <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
              <CategoryServicesSection
                selectedCategory={selectedCategory}
                promoApplied={promoApplied}
                onBookService={service => openBookingSheet(service)}
                onOpenPrescriptions={() => navigation.navigate('Prescriptions')}
              />
            </ViewportReveal>
          </SectionBand>
        );
      case 'promo_banner':
        return (
          <SectionBand key={section.id} background={section.background}>
            <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
              <SeniorCarePromo onPressExplore={() => openBookingSheet(null)} />
            </ViewportReveal>
          </SectionBand>
        );
      case 'bank_offers':
        return (
          <SectionBand key={section.id} background={section.background}>
            <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
              <OfferStripBanner
                applied={promoApplied}
                onToggleApply={handleToggleOffer}
              />
            </ViewportReveal>
          </SectionBand>
        );
      case 'quick_actions':
        return (
          <SectionBand key={section.id} background={section.background}>
            <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
              <QuickActionsSection onPressAction={handleQuickAction} />
            </ViewportReveal>
          </SectionBand>
        );
      case 'doctors_carousel':
        return (
          <SectionBand key={section.id} background={section.background}>
            <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
              <AvailableDoctorsSection
                doctors={doctors}
                loading={doctorsLoading}
                error={doctorsError}
                searchQuery={searchQuery}
                onPressSeeAll={handleSeeAllDoctors}
                onPressBookDoctor={doctor => openBookingSheet(doctor)}
                onRetryDoctors={loadDoctors}
              />
            </ViewportReveal>
          </SectionBand>
        );
      default:
        // Unknown remote section types are skipped cleanly without crashing.
        return null;
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      {isFocused ? <StatusBar barStyle="light-content" /> : null}

      <Animated.ScrollView
        style={[styles.container, { backgroundColor: themeColors.background }]}
        contentContainerStyle={{
          paddingBottom: safeAreaInsets.bottom + normalizeVertical(104),
        }}
        onLayout={event => {
          viewportHeight.value = event.nativeEvent.layout.height;
        }}
        onScroll={scrollHandler}
        scrollEventThrottle={SCROLL_THROTTLE_MS}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <HomeHeroHeader
          topInset={safeAreaInsets.top}
          collapseDistance={collapseDistance}
          patientName={patientName}
          onPressProfile={() => navigation.navigate('Profile')}
          onPressBookVisit={() => openBookingSheet(null)}
          scrollY={scrollY}
        />

        {activeConfig.sections.map(renderSection)}
      </Animated.ScrollView>

      <StickySearchHeader
        dockedTop={searchDockedTop}
        backdropHeight={stickyBackdropHeight}
        collapseDistance={collapseDistance}
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
        scrollY={scrollY}
      />

      <QuickBookingSheet
        sheetRef={bookingSheetRef}
        initialService={bookingDraft}
        patientName={patientName}
        promoApplied={promoApplied}
        onConfirmed={() => navigation.navigate('Bookings')}
      />

      <RemindersSheet sheetRef={remindersSheetRef} />

      {showExitSnackbar ? (
        <Animated.View
          testID="home-exit-snackbar"
          accessibilityLiveRegion="polite"
          entering={FadeInDown.duration(Motion.duration.toastEnter)}
          style={[
            styles.exitSnackbar,
            {
              bottom: safeAreaInsets.bottom + normalizeVertical(96),
              backgroundColor: themeColors.primaryDark,
            },
          ]}
        >
          <LogOut size={normalize(16)} color={themeColors.secondary} />
          <Text style={styles.exitSnackbarText}>{t('home.exitPrompt')}</Text>
        </Animated.View>
      ) : null}
    </View>
  );
}
