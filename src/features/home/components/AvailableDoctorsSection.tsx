import { AlertCircle, CheckCircle2, Clock, RefreshCw } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SkeletonBox } from '../../../shared/components/SkeletonBox';
import type { AppLanguage } from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Radii, useAppTheme } from '../../../theme';
import { useBookings } from '../../bookings/hooks/useBookings';
import { DOCTORS, type DoctorProfile, getDoctorField } from '../../doctors';
import { styles } from './AvailableDoctorsSection.styles';
import type { ServiceSelectionPayload } from './CategoryServicesSection';

interface AvailableDoctorsSectionProps {
  doctors?: readonly DoctorProfile[];
  loading?: boolean;
  error?: boolean;
  searchQuery: string;
  onPressSeeAll: () => void;
  onPressBookDoctor: (doctor: ServiceSelectionPayload) => void;
  onRetryDoctors?: () => void;
}

/**
 * Horizontal carousel of up to 3 available doctors with portraits, fees, next slot,
 * Book/Booked CTA, and resilient loading/error/empty states.
 */
export function AvailableDoctorsSection({
  doctors = DOCTORS,
  loading = false,
  error = false,
  searchQuery,
  onPressSeeAll,
  onPressBookDoctor,
  onRetryDoctors,
}: AvailableDoctorsSectionProps) {
  const { t, i18n } = useTranslation();
  const { themeColors } = useAppTheme();
  const { findDoctorBooking } = useBookings();
  const lang: AppLanguage = i18n.language === 'hi' ? 'hi' : 'en';
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const carouselDoctors = doctors.slice(0, 3);

  const visibleDoctors = carouselDoctors.filter(doc => {
    if (!normalizedQuery) {
      return true;
    }
    const name = getDoctorField(doc.name, lang).toLowerCase();
    const specialty = getDoctorField(doc.specialty, lang).toLowerCase();
    return name.includes(normalizedQuery) || specialty.includes(normalizedQuery);
  });

  const doctorsToRender =
    visibleDoctors.length > 0 ? visibleDoctors : carouselDoctors;

  const renderContent = () => {
    if (loading) {
      return (
        <ScrollView
          horizontal
          testID="home-doctors-skeleton"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {[1, 2].map(item => (
            <View key={item} style={styles.doctorCard}>
              <View style={styles.cardHeader}>
                <SkeletonBox
                  width={normalize(56)}
                  height={normalize(56)}
                  borderRadius={Radii.full}
                />
                <View style={styles.doctorIdentity}>
                  <SkeletonBox width="80%" height={normalizeVertical(18)} />
                  <SkeletonBox width="55%" height={normalizeVertical(14)} />
                </View>
              </View>
              <View style={styles.metaGroup}>
                <SkeletonBox width="88%" height={normalizeVertical(14)} />
                <SkeletonBox width="62%" height={normalizeVertical(14)} />
              </View>
              <SkeletonBox
                width="100%"
                height={Math.max(44, normalizeVertical(44))}
                borderRadius={normalize(Radii.default)}
              />
            </View>
          ))}
        </ScrollView>
      );
    }

    if (error) {
      return (
        <View
          testID="home-doctors-error"
          style={[styles.stateCard, styles.errorStateCard]}
        >
          <AlertCircle size={normalize(20)} color={Colors.error} />
          <Text style={styles.stateTitle}>
            {t('resilience.doctorsErrorTitle')}
          </Text>
          <Text style={styles.stateSubtitle}>
            {t('resilience.doctorsErrorSubtitle')}
          </Text>
          {onRetryDoctors ? (
            <Pressable
              testID="home-doctors-retry-btn"
              accessibilityRole="button"
              onPress={onRetryDoctors}
              style={({ pressed }) => [
                styles.stateRetryBtn,
                pressed && styles.pressed,
              ]}
            >
              <RefreshCw size={normalize(14)} color={Colors.onPrimary} />
              <Text style={styles.stateRetryText}>
                {t('resilience.retryCta')}
              </Text>
            </Pressable>
          ) : null}
        </View>
      );
    }

    if (doctorsToRender.length === 0) {
      return (
        <View testID="home-doctors-empty" style={styles.stateCard}>
          <Text style={styles.stateTitle}>
            {t('resilience.doctorsEmptyTitle')}
          </Text>
          <Text style={styles.stateSubtitle}>
            {t('resilience.doctorsEmptySubtitle')}
          </Text>
          {onRetryDoctors ? (
            <Pressable
              testID="home-doctors-reload-btn"
              accessibilityRole="button"
              onPress={onRetryDoctors}
              style={({ pressed }) => [
                styles.stateRetryBtn,
                { backgroundColor: themeColors.primary },
                pressed && styles.pressed,
              ]}
            >
              <RefreshCw size={normalize(14)} color={Colors.onPrimary} />
              <Text style={styles.stateRetryText}>
                {t('resilience.reloadDoctorsCta')}
              </Text>
            </Pressable>
          ) : null}
        </View>
      );
    }

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {doctorsToRender.map(doctor => {
          const name = getDoctorField(doctor.name, lang);
          const specialty = getDoctorField(doctor.specialty, lang);
          const slot = getDoctorField(doctor.slot, lang);
          const languages = getDoctorField(doctor.languages, lang);
          const activeBooking = findDoctorBooking(doctor.id, [
            doctor.name.en,
            doctor.name.hi,
          ]);
          const isPending = activeBooking?.status === 'pending_sync';
          const isBooked = Boolean(activeBooking);
          const bookedSlotLabel = activeBooking
            ? activeBooking.dateLabel
              ? `${activeBooking.dateLabel} · ${activeBooking.slot}`
              : activeBooking.slot
            : '';

          return (
            <View
              key={doctor.id}
              testID={`doctor-card-${doctor.id}`}
              style={[
                styles.doctorCard,
                !isBooked && {
                  backgroundColor: themeColors.surfaceMint,
                  borderColor: themeColors.border,
                },
                isBooked && !isPending && styles.doctorCardBooked,
                isPending && styles.doctorCardPending,
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={styles.doctorAvatar}>
                  <Image
                    source={doctor.avatar}
                    style={styles.doctorAvatarImage}
                    resizeMode="cover"
                    accessibilityLabel={name}
                  />
                </View>
                <View style={styles.doctorIdentity}>
                  <Text numberOfLines={1} style={styles.doctorName}>
                    {name}
                  </Text>
                  <Text numberOfLines={1} style={styles.doctorSpecialty}>
                    {specialty}
                  </Text>
                </View>
              </View>

              <View style={styles.metaGroup}>
                <Text numberOfLines={1} style={styles.metaFee}>
                  {t('doctorsScreen.feeSlot', { fee: doctor.fee, slot })}
                </Text>
                <Text numberOfLines={1} style={styles.metaLanguages}>
                  {languages}
                </Text>
                {activeBooking ? (
                  <View
                    testID={`doctor-booked-badge-${doctor.id}`}
                    style={[
                      styles.bookedBadge,
                      isPending && styles.bookedBadgePending,
                    ]}
                  >
                    {isPending ? (
                      <Clock size={normalize(12)} color={Colors.warning} />
                    ) : (
                      <CheckCircle2
                        size={normalize(12)}
                        color={Colors.success}
                      />
                    )}
                    <Text
                      numberOfLines={1}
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
                testID={`book-doctor-${doctor.id}`}
                accessibilityRole="button"
                onPress={() =>
                  onPressBookDoctor({
                    doctorId: doctor.id,
                    title: name,
                    subtitle: specialty,
                    category: 'consult',
                    fee: doctor.fee,
                  })
                }
                style={({ pressed }) => [
                  styles.bookButton,
                  !isBooked && { backgroundColor: themeColors.primary },
                  isBooked && !isPending && styles.bookButtonBooked,
                  isPending && styles.bookButtonPending,
                  pressed && styles.pressed,
                ]}
              >
                {isBooked ? (
                  isPending ? (
                    <Clock size={normalize(16)} color={Colors.warning} />
                  ) : (
                    <CheckCircle2
                      size={normalize(16)}
                      color={Colors.success}
                    />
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
        })}
      </ScrollView>
    );
  };

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>{t('home.doctorsTitle')}</Text>
        <Pressable
          testID="doctors-see-all-btn"
          accessibilityRole="button"
          onPress={onPressSeeAll}
          style={({ pressed }) => [
            styles.seeAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.seeAllText, { color: themeColors.primaryDark }]}>
            {t('home.seeAll')}
          </Text>
        </Pressable>
      </View>

      {renderContent()}
    </View>
  );
}
