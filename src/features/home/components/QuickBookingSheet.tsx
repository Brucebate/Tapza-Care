import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import {
  CalendarOff,
  Check,
  CheckCircle2,
  Clock,
  RefreshCw,
} from 'lucide-react-native';
import LottieView from 'lottie-react-native';
import {
  type RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
} from 'react-native';
import { ScrollView as GestureScrollView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { SkeletonBox } from '../../../shared/components/SkeletonBox';
import { subscribeMockNetworkConfig } from '../../../shared/services/mockNetworkConfig';
import {
  calculateDiscountedFee,
  type CareBooking,
  PROMO_CODE,
  subscribeBookings,
} from '../../../shared/storage/careData';
import type { AppLanguage } from '../../../shared/types/navigation';
import { triggerDoubleBuzzSuccess } from '../../../shared/utils/haptics';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Radii, Spacing } from '../../../theme';
import { useBookings } from '../../bookings/hooks/useBookings';
import {
  type BookingDateOption,
  fetchAvailableSlots,
  getUpcomingBookingDates,
  retryBookingSync,
  type SlotOption,
  submitBookingOptimistic,
} from '../../bookings/services/bookingApi';
import {
  DOCTORS,
  type DoctorProfile,
  getDoctorField,
} from '../../doctors/data/doctors';
import { fetchDoctors } from '../../doctors/services/doctorsApi';
import type { ServiceSelectionPayload } from './CategoryServicesSection';
import {
  sheetBackgroundStyle,
  sheetHandleIndicatorStyle,
  styles,
} from './HomeSheets.styles';

const SUCCESS_LOTTIE = require('../../../assets/lottie/successpayment.json');
const FAILED_LOTTIE = require('../../../assets/lottie/Failed.json');

const BOOKING_SNAP_POINTS = ['90%'];

type SlotLoadStatus = 'loading' | 'loaded' | 'empty' | 'error';
type DoctorListStatus = 'loading' | 'loaded' | 'empty' | 'error';
type SheetPhase = 'select' | 'success';
type CareOptionKind = 'consult' | 'lab' | 'vaccine';

interface QuickBookingSheetProps {
  sheetRef: RefObject<BottomSheetModal | null>;
  initialService: ServiceSelectionPayload | null;
  patientName: string;
  promoApplied: boolean;
  onConfirmed: () => void;
}

function renderBackdrop(props: BottomSheetBackdropProps) {
  return (
    <BottomSheetBackdrop
      {...props}
      appearsOnIndex={0}
      disappearsOnIndex={-1}
    />
  );
}

/**
 * Gesture-driven bottom sheet for booking a doctor or service:
 * care option + 10-doctor carousel (when opened via Book a visit), per-doctor
 * date picker & async slot states, instant optimistic confirmation, and Lottie animations.
 */
export function QuickBookingSheet({
  sheetRef,
  initialService,
  patientName,
  promoApplied,
  onConfirmed,
}: QuickBookingSheetProps) {
  const { t, i18n } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const { findDoctorBooking } = useBookings();
  const lang: AppLanguage = i18n.language === 'hi' ? 'hi' : 'en';
  const displayName = patientName.trim() || t('home.defaultPatientName');

  const defaultDoctor = DOCTORS[0];

  const nonConsultOptions: readonly {
    kind: Exclude<CareOptionKind, 'consult'>;
    payload: ServiceSelectionPayload;
  }[] = useMemo(
    () => [
      {
        kind: 'lab',
        payload: {
          title: t('home.categorySpotlight.cbcTitle'),
          subtitle: t('home.categorySpotlight.cbcSubtitle'),
          category: 'labTests',
          fee: 299,
        },
      },
      {
        kind: 'vaccine',
        payload: {
          title: t('home.categorySpotlight.fluTitle'),
          subtitle: t('home.categorySpotlight.fluSubtitle'),
          category: 'vaccine',
          fee: 799,
        },
      },
    ],
    [t],
  );

  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [phase, setPhase] = useState<SheetPhase>('select');
  const [careOptionKind, setCareOptionKind] =
    useState<CareOptionKind>('consult');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(
    defaultDoctor.id,
  );
  const [selectedService, setSelectedService] =
    useState<ServiceSelectionPayload>(
      initialService ?? {
        doctorId: defaultDoctor.id,
        title: getDoctorField(defaultDoctor.name, lang),
        subtitle: getDoctorField(defaultDoctor.specialty, lang),
        category: 'consult',
        fee: defaultDoctor.fee,
      },
    );
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [doctorListStatus, setDoctorListStatus] =
    useState<DoctorListStatus>('loading');
  const [availableDoctors, setAvailableDoctors] = useState<
    readonly DoctorProfile[]
  >([]);
  const [slotStatus, setSlotStatus] = useState<SlotLoadStatus>('loading');
  const [slots, setSlots] = useState<SlotOption[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] =
    useState<CareBooking | null>(null);
  const [retryingSync, setRetryingSync] = useState(false);

  const latestRequestId = useRef(0);
  const latestDoctorsRequestId = useRef(0);
  const confirmedBookingIdRef = useRef<string | null>(null);
  const buzzedBookingIdRef = useRef<string | null>(null);

  useEffect(() => {
    const requestRef = latestRequestId;
    const doctorsRequestRef = latestDoctorsRequestId;
    return () => {
      requestRef.current += 1;
      doctorsRequestRef.current += 1;
    };
  }, []);

  const dates: BookingDateOption[] = useMemo(
    () =>
      getUpcomingBookingDates(
        lang,
        7,
        new Date(),
        selectedService.doctorId,
      ),
    [lang, selectedService.doctorId],
  );

  const activeDate = dates[selectedDateIndex] ?? dates[0];

  const loadDoctors = useCallback(async () => {
    const requestId = ++latestDoctorsRequestId.current;
    setDoctorListStatus('loading');

    try {
      const list = await fetchDoctors();
      if (requestId !== latestDoctorsRequestId.current) {
        return;
      }
      setAvailableDoctors(list);
      setDoctorListStatus(list.length === 0 ? 'empty' : 'loaded');
    } catch {
      if (requestId !== latestDoctorsRequestId.current) {
        return;
      }
      setAvailableDoctors([]);
      setDoctorListStatus('error');
    }
  }, []);

  const loadSlots = useCallback(
    async (
      doctorId: string | undefined,
      serviceTitle: string,
      dateOption: BookingDateOption,
    ) => {
      const requestId = ++latestRequestId.current;
      setSlotStatus('loading');
      setSelectedSlot(null);
      setSelectedSlotId(null);

      try {
        const available = await fetchAvailableSlots({
          doctorId,
          serviceTitle,
          dateISO: dateOption.iso,
          offsetDays: dateOption.offsetDays,
        });
        if (requestId !== latestRequestId.current) {
          return;
        }
        setSlots(available);
        if (available.length === 0) {
          setSlotStatus('empty');
          setSelectedSlot(null);
          setSelectedSlotId(null);
        } else {
          setSlotStatus('loaded');
          setSelectedSlot(available[0].label);
          setSelectedSlotId(available[0].serverSlotId);
        }
      } catch {
        if (requestId !== latestRequestId.current) {
          return;
        }
        setSlots([]);
        setSlotStatus('error');
      }
    },
    [],
  );

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
      setCareOptionKind(
        initialService.category === 'labTests'
          ? 'lab'
          : initialService.category === 'vaccine'
            ? 'vaccine'
            : 'consult',
      );
      if (initialService.doctorId) {
        setSelectedDoctorId(initialService.doctorId);
      }
    } else {
      const doc =
        DOCTORS.find(item => item.id === defaultDoctor.id) ?? defaultDoctor;
      setCareOptionKind('consult');
      setSelectedDoctorId(doc.id);
      setSelectedService({
        doctorId: doc.id,
        title: getDoctorField(doc.name, lang),
        subtitle: getDoctorField(doc.specialty, lang),
        category: 'consult',
        fee: doc.fee,
      });
    }
    setPhase('select');
    setSelectedDateIndex(0);
    setConfirmedBooking(null);
    confirmedBookingIdRef.current = null;
    buzzedBookingIdRef.current = null;
  }, [initialService, defaultDoctor, lang]);

  useEffect(() => {
    if (!isSheetOpen || phase !== 'select') {
      return;
    }
    if (!initialService && careOptionKind === 'consult') {
      loadDoctors();
    }
    return subscribeMockNetworkConfig(() => {
      if (!initialService && careOptionKind === 'consult') {
        loadDoctors();
      }
    });
  }, [isSheetOpen, phase, initialService, careOptionKind, loadDoctors]);

  useEffect(() => {
    if (isSheetOpen && phase === 'select' && activeDate) {
      loadSlots(
        selectedService.doctorId,
        selectedService.title,
        activeDate,
      );
    }
  }, [
    isSheetOpen,
    phase,
    selectedService.doctorId,
    selectedService.title,
    activeDate,
    loadSlots,
  ]);

  useEffect(() => {
    const unsubscribe = subscribeBookings(allBookings => {
      const targetId = confirmedBookingIdRef.current;
      if (!targetId) {
        return;
      }
      const updated = allBookings.find(item => item.id === targetId);
      if (updated) {
        setConfirmedBooking(updated);
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (
      confirmedBooking?.status === 'confirmed' &&
      buzzedBookingIdRef.current !== confirmedBooking.id
    ) {
      buzzedBookingIdRef.current = confirmedBooking.id;
      triggerDoubleBuzzSuccess();
    }
  }, [confirmedBooking?.id, confirmedBooking?.status]);

  const finalFee = calculateDiscountedFee(
    selectedService.fee,
    selectedService.category,
    promoApplied,
  );
  const promoWasUsed = finalFee < selectedService.fee;

  const handleSelectCareOption = (kind: CareOptionKind) => {
    setCareOptionKind(kind);
    setSelectedDateIndex(0);
    if (kind === 'consult') {
      const doc =
        DOCTORS.find(item => item.id === selectedDoctorId) ?? defaultDoctor;
      setSelectedService({
        doctorId: doc.id,
        title: getDoctorField(doc.name, lang),
        subtitle: getDoctorField(doc.specialty, lang),
        category: 'consult',
        fee: doc.fee,
      });
      return;
    }
    const found = nonConsultOptions.find(opt => opt.kind === kind);
    if (found) {
      setSelectedService(found.payload);
    }
  };

  const handleSelectDoctor = (doctorId: string) => {
    const doc = DOCTORS.find(item => item.id === doctorId);
    if (!doc) {
      return;
    }
    setCareOptionKind('consult');
    setSelectedDoctorId(doc.id);
    setSelectedService({
      doctorId: doc.id,
      title: getDoctorField(doc.name, lang),
      subtitle: getDoctorField(doc.specialty, lang),
      category: 'consult',
      fee: doc.fee,
    });
    const doctorDates = getUpcomingBookingDates(
      lang,
      7,
      new Date(),
      doc.id,
    );
    const firstAvailableIndex = doctorDates.findIndex(d => d.hasAvailability);
    setSelectedDateIndex(firstAvailableIndex >= 0 ? firstAvailableIndex : 0);
  };

  const handleJumpNextOpenDay = () => {
    for (let step = 1; step <= dates.length; step += 1) {
      const idx = (selectedDateIndex + step) % dates.length;
      if (dates[idx]?.hasAvailability) {
        setSelectedDateIndex(idx);
        return;
      }
    }
    setSelectedDateIndex((selectedDateIndex + 1) % dates.length);
  };

  const handleConfirm = () => {
    if (slotStatus !== 'loaded' || !selectedSlot || !activeDate) {
      return;
    }

    const { optimisticBooking } = submitBookingOptimistic({
      doctorId: selectedService.doctorId,
      slotId: selectedSlotId ?? undefined,
      title: selectedService.title,
      subtitle: selectedService.subtitle,
      category: selectedService.category,
      patientName: displayName,
      dateISO: activeDate.iso,
      dateLabel: activeDate.fullLabel,
      slot: selectedSlot,
      originalFee: selectedService.fee,
      finalFee,
      promoCodeApplied: promoWasUsed ? PROMO_CODE : undefined,
    });

    confirmedBookingIdRef.current = optimisticBooking.id;
    setConfirmedBooking(optimisticBooking);
    setPhase('success');
  };

  const handlePickAnotherSlot = () => {
    setPhase('select');
    setConfirmedBooking(null);
    confirmedBookingIdRef.current = null;
    buzzedBookingIdRef.current = null;
    if (activeDate) {
      loadSlots(selectedService.doctorId, selectedService.title, activeDate);
    }
  };

  const handleRetrySync = async () => {
    if (!confirmedBooking) {
      return;
    }
    setRetryingSync(true);
    await retryBookingSync(confirmedBooking.id);
    setRetryingSync(false);
  };

  const handleSheetChange = (index: number) => {
    setIsSheetOpen(index >= 0);
  };

  const handleDismiss = () => {
    setIsSheetOpen(false);
    setPhase('select');
    setConfirmedBooking(null);
    confirmedBookingIdRef.current = null;
    buzzedBookingIdRef.current = null;
  };

  const handleViewBookings = () => {
    sheetRef.current?.dismiss();
    onConfirmed();
  };

  const handleDone = () => {
    sheetRef.current?.dismiss();
  };

  const renderSlotSection = () => {
    if (slotStatus === 'loading') {
      return (
        <View testID="booking-slots-loading" style={styles.slotStateBox}>
          <View style={styles.slotLoadingHeader}>
            <ActivityIndicator size="small" color={Colors.primary} />
            <Text style={styles.slotStateTitle}>
              {t('home.sheets.loadingSlots')}
            </Text>
          </View>
          <View style={styles.skeletonGrid}>
            {[1, 2, 3, 4].map(idx => (
              <SkeletonBox
                key={idx}
                width={normalize(96)}
                height={Math.max(44, normalizeVertical(44))}
                borderRadius={Radii.full}
              />
            ))}
          </View>
        </View>
      );
    }

    if (slotStatus === 'empty') {
      return (
        <View testID="booking-slots-empty" style={styles.slotCenterBox}>
          <CalendarOff size={normalize(28)} color={Colors.textSecondary} />
          <Text style={styles.slotStateTitleCentered}>
            {t('home.sheets.emptySlotsTitle')}
          </Text>
          <Text style={styles.slotStateSubtitleCentered}>
            {t('home.sheets.emptySlotsSubtitle')}
          </Text>
          <Pressable
            testID="booking-next-day-btn"
            accessibilityRole="button"
            onPress={handleJumpNextOpenDay}
            style={({ pressed }) => [
              styles.stateActionBtn,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.stateActionBtnText}>
              {t('home.sheets.nextOpenDayCta')}
            </Text>
          </Pressable>
        </View>
      );
    }

    if (slotStatus === 'error') {
      return (
        <View testID="booking-slots-error" style={styles.slotErrorBox}>
          <LottieView
            source={FAILED_LOTTIE}
            autoPlay
            loop={false}
            style={styles.lottieSmall}
          />
          <Text style={styles.slotStateTitleCentered}>
            {t('home.sheets.errorSlotsTitle')}
          </Text>
          <Text style={styles.slotStateSubtitleCentered}>
            {t('home.sheets.errorSlotsSubtitle')}
          </Text>
          <Pressable
            testID="booking-slots-retry-btn"
            accessibilityRole="button"
            onPress={() =>
              loadSlots(
                selectedService.doctorId,
                selectedService.title,
                activeDate,
              )
            }
            style={({ pressed }) => [
              styles.errorRetryBtn,
              pressed && styles.pressed,
            ]}
          >
            <RefreshCw size={normalize(16)} color={Colors.onError} />
            <Text style={styles.errorRetryBtnText}>
              {t('home.sheets.retryCta')}
            </Text>
          </Pressable>
        </View>
      );
    }

    return (
      <View testID="booking-slots-grid" style={styles.pillsRow}>
        {slots.map(slot => {
          const isActive = selectedSlot === slot.label;
          return (
            <Pressable
              key={slot.id}
              testID={`booking-slot-${slot.id}`}
              accessibilityRole="button"
              onPress={() => {
                setSelectedSlot(slot.label);
                setSelectedSlotId(slot.serverSlotId);
              }}
              style={[styles.pill, isActive && styles.pillActive]}
            >
              <Text
                style={[styles.pillText, isActive && styles.pillTextActive]}
              >
                {slot.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );
  };

  const renderSyncStatus = () => {
    if (!confirmedBooking) {
      return null;
    }

    if (confirmedBooking.status === 'sync_failed') {
      const isSlotConflict =
        confirmedBooking.syncError === 'SLOT_ALREADY_TAKEN';
      return (
        <View testID="booking-sync-failed" style={styles.syncFailedCard}>
          <Text style={styles.syncFailedText}>
            {isSlotConflict
              ? t('home.sheets.slotTakenError')
              : t('home.sheets.syncFailed')}
          </Text>
          {isSlotConflict ? (
            <Pressable
              testID="booking-pick-another-slot-btn"
              accessibilityRole="button"
              onPress={handlePickAnotherSlot}
              style={({ pressed }) => [
                styles.errorRetryBtn,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.errorRetryBtnText}>
                {t('home.sheets.pickAnotherSlotCta')}
              </Text>
            </Pressable>
          ) : (
            <Pressable
              testID="booking-retry-sync-btn"
              accessibilityRole="button"
              disabled={retryingSync}
              onPress={handleRetrySync}
              style={({ pressed }) => [
                styles.errorRetryBtn,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.errorRetryBtnText}>
                {t('home.sheets.retrySyncCta')}
              </Text>
            </Pressable>
          )}
        </View>
      );
    }

    if (confirmedBooking.status === 'confirmed') {
      return (
        <View testID="booking-sync-confirmed" style={styles.syncPillConfirmed}>
          <CheckCircle2 size={normalize(16)} color={Colors.success} />
          <Text style={styles.syncTextConfirmed}>
            {t('home.sheets.syncConfirmed', {
              ref: confirmedBooking.serverRef ?? 'TC-OK',
            })}
          </Text>
        </View>
      );
    }

    return (
      <View testID="booking-sync-pending" style={styles.syncPillPending}>
        <ActivityIndicator size="small" color={Colors.warning} />
        <Text style={styles.syncTextPending}>
          {t('home.sheets.syncPending')}
        </Text>
      </View>
    );
  };

  return (
    <BottomSheetModal
      ref={sheetRef}
      snapPoints={BOOKING_SNAP_POINTS}
      enableOverDrag={false}
      enablePanDownToClose
      onChange={handleSheetChange}
      onDismiss={handleDismiss}
      backdropComponent={renderBackdrop}
      backgroundStyle={sheetBackgroundStyle}
      handleIndicatorStyle={sheetHandleIndicatorStyle}
    >
      <BottomSheetScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: safeAreaInsets.bottom + normalizeVertical(Spacing.xl) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {phase === 'success' && confirmedBooking ? (
          <>
            {confirmedBooking.status === 'sync_failed' ? (
              <View testID="booking-failed-view" style={styles.successHero}>
                <LottieView
                  source={FAILED_LOTTIE}
                  autoPlay
                  loop={false}
                  style={styles.lottieSuccess}
                />
                <Text style={styles.failedTitle}>
                  {t('home.sheets.failedTitle')}
                </Text>
                <Text style={styles.successSubtitle}>
                  {t('home.sheets.failedSubtitle', {
                    name: confirmedBooking.patientName,
                    date: confirmedBooking.dateLabel ?? '',
                    slot: confirmedBooking.slot,
                  })}
                </Text>
              </View>
            ) : confirmedBooking.status === 'confirmed' ? (
              <View testID="booking-success-view" style={styles.successHero}>
                <LottieView
                  source={SUCCESS_LOTTIE}
                  autoPlay
                  loop={false}
                  style={styles.lottieSuccess}
                />
                <Text style={styles.successTitle}>
                  {t('home.sheets.successTitle')}
                </Text>
                <Text style={styles.successSubtitle}>
                  {t('home.sheets.successSubtitle', {
                    name: confirmedBooking.patientName,
                    date: confirmedBooking.dateLabel ?? '',
                    slot: confirmedBooking.slot,
                  })}
                </Text>
              </View>
            ) : (
              <View testID="booking-pending-view" style={styles.successHero}>
                <View style={styles.pendingLoaderBox}>
                  <ActivityIndicator size="large" color={Colors.primary} />
                </View>
                <Text style={styles.successTitle}>
                  {t('home.sheets.confirmingTitle')}
                </Text>
                <Text style={styles.successSubtitle}>
                  {t('home.sheets.confirmingSubtitle', {
                    name: confirmedBooking.patientName,
                    date: confirmedBooking.dateLabel ?? '',
                    slot: confirmedBooking.slot,
                  })}
                </Text>
              </View>
            )}

            {renderSyncStatus()}

            <View style={styles.summaryBox}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{confirmedBooking.title}</Text>
                <Text style={styles.summaryValue}>
                  {`₹${confirmedBooking.finalFee}`}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  {confirmedBooking.dateLabel ?? ''}
                </Text>
                <Text style={styles.summaryValue}>
                  {confirmedBooking.slot}
                </Text>
              </View>
            </View>

            {confirmedBooking.status === 'sync_failed' ? (
              <View style={styles.successActions}>
                <Pressable
                  testID="booking-failed-back-btn"
                  accessibilityRole="button"
                  onPress={handlePickAnotherSlot}
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.secondaryButtonText}>
                    {t('common.goBack')}
                  </Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.successActions}>
                <PrimaryButton
                  testID="booking-view-bookings-btn"
                  label={t('home.sheets.viewBookingsCta')}
                  onPress={handleViewBookings}
                />
                <Pressable
                  testID="booking-done-btn"
                  accessibilityRole="button"
                  onPress={handleDone}
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.secondaryButtonText}>
                    {t('home.sheets.doneCta')}
                  </Text>
                </Pressable>
              </View>
            )}
          </>
        ) : (
          <>
            <View style={styles.header}>
              <Text style={styles.title}>{t('home.sheets.bookingTitle')}</Text>
              <Text style={styles.subtitle}>
                {t('home.sheets.bookingSubtitle', { name: displayName })}
              </Text>
            </View>

            {!initialService ? (
              <>
                <Text style={styles.fieldLabel}>
                  {t('home.sheets.serviceTypeLabel')}
                </Text>
                <View style={styles.pillsRow}>
                  <Pressable
                    testID="booking-care-consult"
                    accessibilityRole="button"
                    onPress={() => handleSelectCareOption('consult')}
                    style={[
                      styles.pill,
                      careOptionKind === 'consult' && styles.pillActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.pillText,
                        careOptionKind === 'consult' && styles.pillTextActive,
                      ]}
                    >
                      {t('home.bentoDoctorVisitTitle')}
                    </Text>
                  </Pressable>
                  {nonConsultOptions.map(option => {
                    const isActive = careOptionKind === option.kind;
                    return (
                      <Pressable
                        key={option.kind}
                        testID={`booking-care-${option.kind}`}
                        accessibilityRole="button"
                        onPress={() => handleSelectCareOption(option.kind)}
                        style={[styles.pill, isActive && styles.pillActive]}
                      >
                        <Text
                          style={[
                            styles.pillText,
                            isActive && styles.pillTextActive,
                          ]}
                        >
                          {option.payload.title}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                {careOptionKind === 'consult' ? (
                  <>
                    <Text style={styles.fieldLabel}>
                      {t('home.sheets.chooseDoctorLabel', {
                        count: availableDoctors.length,
                      })}
                    </Text>
                    {doctorListStatus === 'loading' ? (
                      <GestureScrollView
                        horizontal
                        nestedScrollEnabled
                        testID="booking-doctors-skeleton"
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.doctorsScrollContent}
                      >
                        {[1, 2, 3].map(item => (
                          <View key={item} style={styles.doctorChipCard}>
                            <SkeletonBox
                              width="85%"
                              height={normalizeVertical(14)}
                            />
                            <SkeletonBox
                              width="65%"
                              height={normalizeVertical(12)}
                            />
                            <SkeletonBox
                              width="75%"
                              height={normalizeVertical(12)}
                            />
                          </View>
                        ))}
                      </GestureScrollView>
                    ) : doctorListStatus === 'error' ? (
                      <View
                        testID="booking-doctors-error"
                        style={styles.slotErrorBox}
                      >
                        <LottieView
                          source={FAILED_LOTTIE}
                          autoPlay
                          loop={false}
                          style={styles.lottieSmall}
                        />
                        <Text style={styles.slotStateTitleCentered}>
                          {t('resilience.doctorsErrorTitle')}
                        </Text>
                        <Text style={styles.slotStateSubtitleCentered}>
                          {t('resilience.doctorsErrorSubtitle')}
                        </Text>
                        <Pressable
                          testID="booking-doctors-retry-btn"
                          accessibilityRole="button"
                          onPress={loadDoctors}
                          style={({ pressed }) => [
                            styles.errorRetryBtn,
                            pressed && styles.pressed,
                          ]}
                        >
                          <RefreshCw
                            size={normalize(16)}
                            color={Colors.onError}
                          />
                          <Text style={styles.errorRetryBtnText}>
                            {t('resilience.retryCta')}
                          </Text>
                        </Pressable>
                      </View>
                    ) : doctorListStatus === 'empty' ? (
                      <View
                        testID="booking-doctors-empty"
                        style={styles.slotCenterBox}
                      >
                        <Text style={styles.slotStateTitleCentered}>
                          {t('resilience.doctorsEmptyTitle')}
                        </Text>
                        <Text style={styles.slotStateSubtitleCentered}>
                          {t('resilience.doctorsEmptySubtitle')}
                        </Text>
                        <Pressable
                          testID="booking-doctors-reload-btn"
                          accessibilityRole="button"
                          onPress={loadDoctors}
                          style={({ pressed }) => [
                            styles.stateActionBtn,
                            pressed && styles.pressed,
                          ]}
                        >
                          <Text style={styles.stateActionBtnText}>
                            {t('resilience.reloadDoctorsCta')}
                          </Text>
                        </Pressable>
                      </View>
                    ) : (
                      <GestureScrollView
                        horizontal
                        nestedScrollEnabled
                        testID="booking-doctors-carousel"
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.doctorsScrollContent}
                      >
                        {availableDoctors.map(doc => {
                          const isSelected = selectedDoctorId === doc.id;
                          const docName = getDoctorField(doc.name, lang);
                          const docSpecialty = getDoctorField(
                            doc.specialty,
                            lang,
                          );
                          const docBooking = findDoctorBooking(doc.id, [
                            doc.name.en,
                            doc.name.hi,
                          ]);
                          const docPending =
                            docBooking?.status === 'pending_sync';

                          return (
                            <Pressable
                              key={doc.id}
                              testID={`booking-doctor-chip-${doc.id}`}
                              accessibilityRole="button"
                              onPress={() => handleSelectDoctor(doc.id)}
                              style={[
                                styles.doctorChipCard,
                                isSelected && styles.doctorChipCardActive,
                              ]}
                            >
                              <View>
                                <Text
                                  numberOfLines={1}
                                  style={[
                                    styles.doctorChipName,
                                    isSelected && styles.doctorChipTextActive,
                                  ]}
                                >
                                  {docName}
                                </Text>
                                <Text
                                  numberOfLines={1}
                                  style={[
                                    styles.doctorChipSpecialty,
                                    isSelected && styles.doctorChipSubtextActive,
                                  ]}
                                >
                                  {docSpecialty}
                                </Text>
                              </View>

                              <Text
                                numberOfLines={1}
                                style={[
                                  styles.doctorChipMeta,
                                  isSelected && styles.doctorChipSubtextActive,
                                ]}
                              >
                                {`${t('doctorsScreen.experienceLabel', {
                                  years: doc.experienceYears,
                                })} · ₹${doc.fee}`}
                              </Text>

                              {docBooking ? (
                                <View
                                  testID={`booking-doctor-chip-booked-${doc.id}`}
                                  style={[
                                    styles.doctorChipStatusPill,
                                    docPending &&
                                      styles.doctorChipStatusPending,
                                  ]}
                                >
                                  {docPending ? (
                                    <Clock
                                      size={normalize(12)}
                                      color={Colors.warning}
                                    />
                                  ) : (
                                    <CheckCircle2
                                      size={normalize(12)}
                                      color={Colors.success}
                                    />
                                  )}
                                  <Text
                                    style={[
                                      styles.doctorChipStatusText,
                                      docPending &&
                                        styles.doctorChipStatusTextPending,
                                    ]}
                                  >
                                    {docPending
                                      ? t('home.confirmingCta')
                                      : t('home.bookedCta')}
                                  </Text>
                                </View>
                              ) : null}
                            </Pressable>
                          );
                        })}
                      </GestureScrollView>
                    )}
                  </>
                ) : null}
              </>
            ) : null}

            <Text style={styles.fieldLabel}>{t('home.sheets.dateLabel')}</Text>
            <GestureScrollView
              horizontal
              nestedScrollEnabled
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.datesScrollContent}
            >
              {dates.map((dateOption, index) => {
                const isActive = selectedDateIndex === index;
                return (
                  <Pressable
                    key={dateOption.iso}
                    testID={`booking-date-${index}`}
                    accessibilityRole="button"
                    onPress={() => setSelectedDateIndex(index)}
                    style={[
                      styles.dateCard,
                      !dateOption.hasAvailability &&
                        !isActive &&
                        styles.dateCardMuted,
                      isActive && styles.dateCardActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dateDayText,
                        isActive && styles.dateTextActive,
                      ]}
                    >
                      {dateOption.dayShort}
                    </Text>
                    <Text
                      style={[
                        styles.dateNumText,
                        isActive && styles.dateTextActive,
                      ]}
                    >
                      {dateOption.dateNum}
                    </Text>
                  </Pressable>
                );
              })}
            </GestureScrollView>

            <Text style={styles.fieldLabel}>{t('home.sheets.slotLabel')}</Text>
            {renderSlotSection()}

            <View style={styles.summaryBox}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{selectedService.title}</Text>
                <Text style={styles.summaryValue}>{`₹${finalFee}`}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  {t('home.sheets.patientLabel')}
                </Text>
                <Text style={styles.summaryValue}>{displayName}</Text>
              </View>
              {promoWasUsed ? (
                <View style={styles.promoBadge}>
                  <Text style={styles.promoBadgeText}>
                    {t('home.sheets.promoAppliedNote')}
                  </Text>
                </View>
              ) : null}
            </View>

            <PrimaryButton
              testID="confirm-booking-btn"
              label={t('home.sheets.confirmBookingCta')}
              disabled={
                slotStatus !== 'loaded' ||
                !selectedSlot ||
                (!initialService &&
                  careOptionKind === 'consult' &&
                  doctorListStatus !== 'loaded')
              }
              onPress={handleConfirm}
              rightIcon={<Check size={normalize(18)} color={Colors.onPrimary} />}
            />
          </>
        )}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}
