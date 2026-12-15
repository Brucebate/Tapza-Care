import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useFocusEffect } from '@react-navigation/native';
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  RefreshCw,
  X,
} from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DiyaSvgIcon } from '../../../assets/svg';
import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { SkeletonBox } from '../../../shared/components/SkeletonBox';
import { releaseServerSlot } from '../../../shared/services/mockBackend';
import { getSimulatedDelayMs } from '../../../shared/services/mockNetworkConfig';
import {
  type CareBooking,
  removeBooking,
} from '../../../shared/storage/careData';
import type { MainTabParamList } from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Motion, Radii, Spacing, useAppTheme } from '../../../theme';
import { CancelBookingModal } from '../components/CancelBookingModal';
import { useBookings } from '../hooks/useBookings';
import { retryBookingSync } from '../services/bookingApi';
import { styles } from './BookingsScreen.styles';

type Props = BottomTabScreenProps<MainTabParamList, 'Bookings'>;

const SNACKBAR_DURATION_MS = 4500;

/**
 * Bookings tab screen showing live MMKV + optimistic bookings, animated cancel
 * confirmation popup, refund snackbar, and sync retry controls.
 */
export function BookingsScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { isFestival, themeColors } = useAppTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const { bookings, refreshBookings } = useBookings();
  const [refreshing, setRefreshing] = useState(false);
  const [pendingCancelBooking, setPendingCancelBooking] =
    useState<CareBooking | null>(null);
  const [refundSnackbarAmount, setRefundSnackbarAmount] = useState<
    number | null
  >(null);

  useFocusEffect(
    useCallback(() => {
      refreshBookings();
    }, [refreshBookings]),
  );

  useEffect(() => {
    if (refundSnackbarAmount === null) {
      return;
    }
    const timer = setTimeout(() => {
      setRefundSnackbarAmount(null);
    }, SNACKBAR_DURATION_MS);
    return () => clearTimeout(timer);
  }, [refundSnackbarAmount]);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      refreshBookings();
      setRefreshing(false);
    }, getSimulatedDelayMs('list'));
  };

  const handleRetrySync = async (id: string) => {
    await retryBookingSync(id);
  };

  const handleConfirmCancel = (booking: CareBooking) => {
    const serverSlotId =
      booking.slotId ??
      `${booking.doctorId ?? 'service'}_${booking.dateISO ?? ''}_${booking.slot}`;
    releaseServerSlot(booking.doctorId ?? 'service', serverSlotId);
    removeBooking(booking.id);
    setPendingCancelBooking(null);
    setRefundSnackbarAmount(booking.finalFee);
  };

  const handleDeleteFailedBooking = (booking: CareBooking) => {
    const serverSlotId =
      booking.slotId ??
      `${booking.doctorId ?? 'service'}_${booking.dateISO ?? ''}_${booking.slot}`;
    releaseServerSlot(booking.doctorId ?? 'service', serverSlotId);
    removeBooking(booking.id);
  };

  const renderStatusPill = (booking: CareBooking) => {
    if (booking.status === 'pending_sync') {
      return (
        <View style={styles.statusPendingBadge}>
          <ActivityIndicator size="small" color={Colors.warning} />
          <Text style={styles.statusPendingText}>
            {t('bookings.statusPending')}
          </Text>
        </View>
      );
    }

    if (booking.status === 'sync_failed') {
      return (
        <View style={styles.statusFailedBadge}>
          <AlertCircle size={normalize(14)} color={Colors.error} />
          <Text style={styles.statusFailedText}>
            {t('bookings.statusFailed')}
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.statusConfirmedBadge}>
        <CheckCircle2 size={normalize(14)} color={Colors.success} />
        <Text style={styles.statusConfirmedText}>
          {booking.serverRef
            ? t('bookings.statusConfirmed', { ref: booking.serverRef })
            : t('bookings.statusConfirmedNoRef')}
        </Text>
      </View>
    );
  };

  return (
    <View
      testID="bookings-screen"
      style={[
        styles.screenWrapper,
        { backgroundColor: themeColors.background },
      ]}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: themeColors.background }]}
        contentContainerStyle={{
          paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.lg),
          paddingBottom: safeAreaInsets.bottom + normalizeVertical(104),
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={themeColors.primary}
            colors={[themeColors.primary]}
          />
        }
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
              <DiyaSvgIcon size={normalize(16)} testID="bookings-diya-icon" />
            ) : (
              <CalendarClock size={normalize(16)} color={themeColors.primary} />
            )}
            <Text style={[styles.badgeText, { color: themeColors.primary }]}>
              {t('bookings.badge')}
            </Text>
          </View>
          <Text style={styles.title}>{t('bookings.title')}</Text>
          <Text style={styles.subtitle}>{t('bookings.subtitle')}</Text>
        </View>

        {refreshing ? (
          <View testID="bookings-skeleton" style={styles.listContent}>
            {[1, 2].map(idx => (
              <View
                key={idx}
                style={[styles.bookingCard, { borderColor: themeColors.border }]}
              >
                <View style={styles.bookingHeader}>
                  <View style={styles.bookingTitleGroup}>
                    <SkeletonBox width="68%" height={normalizeVertical(20)} />
                    <SkeletonBox width="85%" height={normalizeVertical(14)} />
                  </View>
                  <SkeletonBox width={normalize(54)} height={normalizeVertical(20)} />
                </View>
                <View style={styles.metaRow}>
                  <SkeletonBox width="52%" height={normalizeVertical(14)} />
                  <SkeletonBox
                    width={normalize(88)}
                    height={normalizeVertical(22)}
                    borderRadius={Radii.full}
                  />
                </View>
                <SkeletonBox
                  width={normalize(86)}
                  height={Math.max(44, normalizeVertical(44))}
                  borderRadius={normalize(Radii.default)}
                />
              </View>
            ))}
          </View>
        ) : bookings.length === 0 ? (
          <View
            style={[styles.emptyCard, { borderColor: themeColors.border }]}
          >
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: themeColors.surfaceMint },
              ]}
            >
              <CalendarClock size={normalize(24)} color={themeColors.primary} />
            </View>
            <Text style={styles.emptyTitle}>{t('bookings.emptyTitle')}</Text>
            <Text style={styles.emptyDescription}>
              {t('bookings.emptyDescription')}
            </Text>
            <View style={styles.emptyCtaWrapper}>
              <PrimaryButton
                label={t('bookings.bookVisitCta')}
                onPress={() => navigation.navigate('Home')}
              />
            </View>
          </View>
        ) : (
          <View style={styles.listContent}>
            {bookings.map(booking => {
              const slotDisplay = booking.dateLabel
                ? `${booking.dateLabel} · ${booking.slot}`
                : booking.slot;

              return (
                <View
                  key={booking.id}
                  style={[
                    styles.bookingCard,
                    { borderColor: themeColors.border },
                  ]}
                >
                  <View style={styles.bookingHeader}>
                    <View style={styles.bookingTitleGroup}>
                      <Text style={styles.bookingTitle}>{booking.title}</Text>
                      <Text style={styles.bookingSubtitle}>
                        {`${booking.subtitle} · ${t('bookings.forPatient', {
                          name: booking.patientName,
                        })}`}
                      </Text>
                    </View>
                    <Text style={styles.feeText}>{`₹${booking.finalFee}`}</Text>
                  </View>

                  <View style={styles.metaRow}>
                    <Text style={styles.slotText}>{slotDisplay}</Text>
                    {renderStatusPill(booking)}
                  </View>

                  {booking.promoCodeApplied ? (
                    <View style={styles.promoBadge}>
                      <Text style={styles.promoBadgeText}>
                        {t('bookings.promoTag')}
                      </Text>
                    </View>
                  ) : null}

                  {booking.status === 'sync_failed' ? (
                    <Text style={styles.syncErrorHint}>
                      {t('bookings.syncErrorHint')}
                    </Text>
                  ) : null}

                  <View style={styles.cardActionsRow}>
                    {booking.status === 'sync_failed' ? (
                      <>
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => handleRetrySync(booking.id)}
                          style={({ pressed }) => [
                            styles.retryButton,
                            { backgroundColor: themeColors.primary },
                            pressed && styles.pressed,
                          ]}
                        >
                          <RefreshCw
                            size={normalize(14)}
                            color={Colors.onPrimary}
                          />
                          <Text style={styles.retryButtonText}>
                            {t('bookings.retrySyncCta')}
                          </Text>
                        </Pressable>
                        <Pressable
                          testID={`delete-failed-booking-${booking.id}`}
                          accessibilityRole="button"
                          onPress={() => handleDeleteFailedBooking(booking)}
                          style={({ pressed }) => [
                            styles.cancelButton,
                            pressed && styles.pressed,
                          ]}
                        >
                          <Text style={styles.cancelButtonText}>
                            {t('bookings.deleteFailedCta')}
                          </Text>
                        </Pressable>
                      </>
                    ) : (
                      <Pressable
                        testID={`cancel-booking-${booking.id}`}
                        accessibilityRole="button"
                        onPress={() => setPendingCancelBooking(booking)}
                        style={({ pressed }) => [
                          styles.cancelButton,
                          pressed && styles.pressed,
                        ]}
                      >
                        <Text style={styles.cancelButtonText}>
                          {t('bookings.cancelCta')}
                        </Text>
                      </Pressable>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      {refundSnackbarAmount !== null ? (
        <Animated.View
          testID="refund-snackbar"
          entering={FadeInDown.duration(Motion.duration.toastEnter)}
          style={[
            styles.snackbarContainer,
            {
              bottom: safeAreaInsets.bottom + normalizeVertical(96),
              backgroundColor: themeColors.primaryDark,
            },
          ]}
        >
          <CheckCircle2 size={normalize(18)} color={themeColors.secondary} />
          <Text style={styles.snackbarText}>
            {t('bookings.refundSnackbar', { amount: refundSnackbarAmount })}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('bookings.dismissSnackbarA11y')}
            onPress={() => setRefundSnackbarAmount(null)}
            style={({ pressed }) => [
              styles.snackbarCloseBtn,
              pressed && styles.pressed,
            ]}
          >
            <X size={normalize(16)} color={Colors.onPrimary} />
          </Pressable>
        </Animated.View>
      ) : null}

      <CancelBookingModal
        booking={pendingCancelBooking}
        onKeep={() => setPendingCancelBooking(null)}
        onConfirmCancel={handleConfirmCancel}
      />
    </View>
  );
}
