import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  RefreshCw,
  Search,
  X,
} from 'lucide-react-native';
import LottieView from 'lottie-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  Image,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { subscribeMockNetworkConfig } from '../../../shared/services/mockNetworkConfig';
import { isPromoApplied } from '../../../shared/storage/careData';
import { getPatientName } from '../../../shared/storage/mmkv';
import type {
  AppLanguage,
  RootStackParamList,
} from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import { useBookings } from '../../bookings/hooks/useBookings';
import type { ServiceSelectionPayload } from '../../home/components/CategoryServicesSection';
import { QuickBookingSheet } from '../../home/components/QuickBookingSheet';
import { DoctorsSkeleton } from '../components/DoctorsSkeleton';
import { type DoctorProfile, getDoctorField } from '../data/doctors';
import { fetchDoctors } from '../services/doctorsApi';
import { styles } from './DoctorsScreen.styles';

const FAILED_LOTTIE = require('../../../assets/lottie/Failed.json');

type Props = NativeStackScreenProps<RootStackParamList, 'Doctors'>;

/**
 * Full 10-doctor directory screen with live search by name, specialty, or clinic
 * and direct booking sheet integration.
 */
export function DoctorsScreen({ navigation }: Props) {
  const { t, i18n } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const bookingSheetRef = useRef<BottomSheetModal>(null);
  const isMountedRef = useRef(true);
  const { findDoctorBooking } = useBookings();

  const [doctors, setDoctors] = useState<readonly DoctorProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingDraft, setBookingDraft] =
    useState<ServiceSelectionPayload | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const loadDoctors = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const list = await fetchDoctors();
      if (!isMountedRef.current) {
        return;
      }
      setDoctors(list);
      setLoading(false);
    } catch {
      if (!isMountedRef.current) {
        return;
      }
      setDoctors([]);
      setError(true);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDoctors();
    return subscribeMockNetworkConfig(() => {
      loadDoctors();
    });
  }, [loadDoctors]);

  const lang: AppLanguage = i18n.language === 'hi' ? 'hi' : 'en';
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDoctors = doctors.filter(doc => {
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      getDoctorField(doc.name, lang),
      getDoctorField(doc.specialty, lang),
      getDoctorField(doc.clinic, lang),
      getDoctorField(doc.languages, lang),
      doc.name.en,
      doc.specialty.en,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const handleBookDoctor = (doctor: DoctorProfile) => {
    setBookingDraft({
      doctorId: doctor.id,
      title: getDoctorField(doctor.name, lang),
      subtitle: getDoctorField(doctor.specialty, lang),
      category: 'consult',
      fee: doctor.fee,
    });
    bookingSheetRef.current?.present();
  };

  const handleBookingConfirmed = () => {
    navigation.navigate('MainTabs', { screen: 'Bookings' });
  };

  const renderDoctor = ({ item }: { item: DoctorProfile }) => {
    const name = getDoctorField(item.name, lang);
    const specialty = getDoctorField(item.specialty, lang);
    const clinic = getDoctorField(item.clinic, lang);
    const slot = getDoctorField(item.slot, lang);
    const languages = getDoctorField(item.languages, lang);
    const activeBooking = findDoctorBooking(item.id, [
      item.name.en,
      item.name.hi,
    ]);
    const isPending = activeBooking?.status === 'pending_sync';
    const isBooked = Boolean(activeBooking);
    const bookedSlotLabel = activeBooking
      ? activeBooking.dateLabel
        ? `${activeBooking.dateLabel} · ${activeBooking.slot}`
        : activeBooking.slot
      : '';

    return (
      <View style={styles.doctorCard}>
        <View style={styles.cardHeader}>
          <Image
            source={item.avatar}
            style={styles.avatar}
            resizeMode="cover"
            accessibilityLabel={name}
          />
          <View style={styles.identityGroup}>
            <Text numberOfLines={1} style={styles.doctorName}>
              {name}
            </Text>
            <Text numberOfLines={1} style={styles.doctorSpecialty}>
              {specialty}
            </Text>
            <Text numberOfLines={1} style={styles.doctorClinic}>
              {clinic}
            </Text>
          </View>
          <View style={styles.expPill}>
            <Text style={styles.expText}>
              {t('doctorsScreen.experienceLabel', {
                years: item.experienceYears,
              })}
            </Text>
          </View>
        </View>

        <View style={styles.metaBlock}>
          <Text style={styles.metaFee}>
            {t('doctorsScreen.feeSlot', { fee: item.fee, slot })}
          </Text>
          <Text style={styles.metaLanguages}>{languages}</Text>
          {activeBooking ? (
            <View
              testID={`doctors-list-booked-badge-${item.id}`}
              style={[
                styles.bookedBadge,
                isPending && styles.bookedBadgePending,
              ]}
            >
              {isPending ? (
                <Clock size={normalize(12)} color={Colors.warning} />
              ) : (
                <CheckCircle2 size={normalize(12)} color={Colors.success} />
              )}
              <Text
                style={[
                  styles.bookedBadgeText,
                  isPending && styles.bookedBadgeTextPending,
                ]}
              >
                {t(
                  isPending
                    ? 'home.confirmingSlotBadge'
                    : 'home.bookedSlotBadge',
                  { slot: bookedSlotLabel },
                )}
              </Text>
            </View>
          ) : null}
        </View>

        <Pressable
          testID={`doctors-list-book-${item.id}`}
          accessibilityRole="button"
          onPress={() => handleBookDoctor(item)}
          style={({ pressed }) => [
            styles.bookButton,
            isBooked && !isPending && styles.bookButtonBooked,
            isPending && styles.bookButtonPending,
            pressed && styles.pressed,
          ]}
        >
          {isBooked ? (
            isPending ? (
              <Clock size={normalize(16)} color={Colors.warning} />
            ) : (
              <CheckCircle2 size={normalize(16)} color={Colors.success} />
            )
          ) : null}
          <Text
            style={[
              styles.bookButtonText,
              isBooked && !isPending && styles.bookButtonTextBooked,
              isPending && styles.bookButtonTextPending,
            ]}
          >
            {isPending
              ? t('home.confirmingCta')
              : isBooked
                ? t('home.bookedCta')
                : t('home.bookCta')}
          </Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View
        style={[
          styles.topBar,
          { paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.md) },
        ]}
      >
        <View style={styles.headerRow}>
          <Pressable
            testID="doctors-back-btn"
            accessibilityRole="button"
            accessibilityLabel={t('common.goBack')}
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressed,
            ]}
          >
            <ArrowLeft size={normalize(20)} color={Colors.textPrimary} />
          </Pressable>

          <View style={styles.titleGroup}>
            <Text style={styles.title}>{t('doctorsScreen.title')}</Text>
            <Text style={styles.subtitle}>
              {t('doctorsScreen.subtitle', { count: filteredDoctors.length })}
            </Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Search size={normalize(20)} color={Colors.textMuted} />
          <TextInput
            testID="doctors-search-input"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={t('doctorsScreen.searchPlaceholder')}
            placeholderTextColor={Colors.textMuted}
            returnKeyType="search"
            style={styles.searchInput}
          />
          {searchQuery.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('doctorsScreen.clearSearchA11y')}
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <X size={normalize(18)} color={Colors.textMuted} />
            </Pressable>
          ) : null}
        </View>
      </View>

      <FlatList
        data={loading || error ? [] : filteredDoctors}
        keyExtractor={item => item.id}
        renderItem={renderDoctor}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: safeAreaInsets.bottom + normalizeVertical(Spacing.xxl) },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          loading ? (
            <DoctorsSkeleton />
          ) : error ? (
            <View testID="doctors-error-state" style={styles.errorCard}>
              <LottieView
                source={FAILED_LOTTIE}
                autoPlay
                loop={false}
                style={styles.errorLottie}
              />
              <Text style={styles.emptyTitle}>
                {t('resilience.doctorsErrorTitle')}
              </Text>
              <Text style={styles.emptySubtitle}>
                {t('resilience.doctorsErrorSubtitle')}
              </Text>
              <Pressable
                testID="doctors-retry-btn"
                accessibilityRole="button"
                onPress={loadDoctors}
                style={({ pressed }) => [
                  styles.actionBtn,
                  pressed && styles.pressed,
                ]}
              >
                <RefreshCw size={normalize(16)} color={Colors.onPrimary} />
                <Text style={styles.actionBtnText}>
                  {t('resilience.retryCta')}
                </Text>
              </Pressable>
            </View>
          ) : (
            <View testID="doctors-empty-state" style={styles.emptyState}>
              <Text style={styles.emptyTitle}>
                {normalizedQuery
                  ? t('doctorsScreen.emptyTitle')
                  : t('resilience.doctorsEmptyTitle')}
              </Text>
              <Text style={styles.emptySubtitle}>
                {normalizedQuery
                  ? t('doctorsScreen.emptySubtitle')
                  : t('resilience.doctorsEmptySubtitle')}
              </Text>
              {!normalizedQuery ? (
                <Pressable
                  testID="doctors-reload-btn"
                  accessibilityRole="button"
                  onPress={loadDoctors}
                  style={({ pressed }) => [
                    styles.actionBtn,
                    pressed && styles.pressed,
                  ]}
                >
                  <RefreshCw size={normalize(16)} color={Colors.onPrimary} />
                  <Text style={styles.actionBtnText}>
                    {t('resilience.reloadDoctorsCta')}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          )
        }
      />

      <QuickBookingSheet
        sheetRef={bookingSheetRef}
        initialService={bookingDraft}
        patientName={getPatientName()}
        promoApplied={isPromoApplied()}
        onConfirmed={handleBookingConfirmed}
      />
    </View>
  );
}
