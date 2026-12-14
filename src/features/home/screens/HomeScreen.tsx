import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { useCallback, useRef, useState } from 'react';
import { StatusBar, View } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ViewportReveal } from '../../../shared/components/ViewportReveal';
import {
  isPromoApplied,
  setPromoApplied,
} from '../../../shared/storage/careData';
import { getPatientName } from '../../../shared/storage/mmkv';
import type { MainTabParamList } from '../../../shared/types/navigation';
import {
  normalizeVertical,
  useResponsive,
} from '../../../shared/utils/responsive';
import { Spacing } from '../../../theme';
import { AvailableDoctorsSection } from '../components/AvailableDoctorsSection';
import {
  CategoryServicesSection,
  type ServiceSelectionPayload,
} from '../components/CategoryServicesSection';
import { FamilyWellnessSection } from '../components/FamilyWellnessSection';
import {
  type HealthcareCategoryId,
  HomeCategoriesStrip,
} from '../components/HomeCategoriesStrip';
import { HomeHeroHeader } from '../components/HomeHeroHeader';
import {
  SEARCH_BAR_HEIGHT,
  TOP_BAR_HEIGHT,
} from '../components/HomeHeroHeader.styles';
import { OfferStripBanner } from '../components/OfferStripBanner';
import {
  type QuickActionId,
  QuickActionsSection,
} from '../components/QuickActionsSection';
import { QuickBookingSheet } from '../components/QuickBookingSheet';
import { RemindersSheet } from '../components/RemindersSheet';
import { SeniorCarePromo } from '../components/SeniorCarePromo';
import { StickySearchHeader } from '../components/StickySearchHeader';
import { styles } from './HomeScreen.styles';

type Props = BottomTabScreenProps<MainTabParamList, 'Home'>;

const SCROLL_THROTTLE_MS = 16;

/**
 * Tapza Care Home screen featuring a parallax hero, sticky top search bar,
 * Family Wellness bento grid, category spotlight, Senior Care promo + offer strip,
 * Quick Actions, Available Doctors carousel, and interactive booking/reminder sheets.
 */
export function HomeScreen({ navigation }: Props) {
  const safeAreaInsets = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const { screenHeight } = useResponsive();
  const scrollY = useSharedValue(0);
  const viewportHeight = useSharedValue(screenHeight);

  const bookingSheetRef = useRef<BottomSheetModal>(null);
  const remindersSheetRef = useRef<BottomSheetModal>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<HealthcareCategoryId>('consult');
  const [patientName, setPatientName] = useState(() => getPatientName());
  const [promoApplied, setPromoAppliedState] = useState(() =>
    isPromoApplied(),
  );
  const [bookingDraft, setBookingDraft] =
    useState<ServiceSelectionPayload | null>(null);

  useFocusEffect(
    useCallback(() => {
      setPatientName(getPatientName());
      setPromoAppliedState(isPromoApplied());
    }, []),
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

  return (
    <View style={styles.container}>
      {isFocused ? <StatusBar barStyle="light-content" /> : null}

      <Animated.ScrollView
        style={styles.container}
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

        <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
          <FamilyWellnessSection onPressDoctorVisit={handleSeeAllDoctors} />
        </ViewportReveal>

        <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
          <HomeCategoriesStrip
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </ViewportReveal>

        <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
          <CategoryServicesSection
            selectedCategory={selectedCategory}
            promoApplied={promoApplied}
            onBookService={service => openBookingSheet(service)}
            onOpenPrescriptions={() => navigation.navigate('Prescriptions')}
          />
        </ViewportReveal>

        <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
          <SeniorCarePromo onPressExplore={() => openBookingSheet(null)} />
        </ViewportReveal>

        <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
          <OfferStripBanner
            applied={promoApplied}
            onToggleApply={handleToggleOffer}
          />
        </ViewportReveal>

        <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
          <QuickActionsSection onPressAction={handleQuickAction} />
        </ViewportReveal>

        <ViewportReveal scrollY={scrollY} viewportHeight={viewportHeight}>
          <AvailableDoctorsSection
            searchQuery={searchQuery}
            onPressSeeAll={handleSeeAllDoctors}
            onPressBookDoctor={doctor => openBookingSheet(doctor)}
          />
        </ViewportReveal>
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
    </View>
  );
}
