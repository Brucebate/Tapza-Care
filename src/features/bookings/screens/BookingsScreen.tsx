import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useFocusEffect } from '@react-navigation/native';
import { CalendarClock } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import {
  type CareBooking,
  getBookings,
  removeBooking,
} from '../../../shared/storage/careData';
import type { MainTabParamList } from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import { styles } from './BookingsScreen.styles';

type Props = BottomTabScreenProps<MainTabParamList, 'Bookings'>;

/**
 * Bookings tab screen showing MMKV-persisted appointments and cancellation control.
 */
export function BookingsScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const [bookings, setBookings] = useState<CareBooking[]>(() => getBookings());

  useFocusEffect(
    useCallback(() => {
      setBookings(getBookings());
    }, []),
  );

  const handleCancel = (id: string) => {
    setBookings(removeBooking(id));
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
          <CalendarClock size={normalize(16)} color={Colors.primary} />
          <Text style={styles.badgeText}>{t('bookings.badge')}</Text>
        </View>
        <Text style={styles.title}>{t('bookings.title')}</Text>
        <Text style={styles.subtitle}>{t('bookings.subtitle')}</Text>
      </View>

      {bookings.length === 0 ? (
        <View style={styles.emptyCard}>
          <View style={styles.iconCircle}>
            <CalendarClock size={normalize(24)} color={Colors.primary} />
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
          {bookings.map(booking => (
            <View key={booking.id} style={styles.bookingCard}>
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
                <Text style={styles.slotText}>{booking.slot}</Text>
                {booking.promoCodeApplied ? (
                  <View style={styles.promoBadge}>
                    <Text style={styles.promoBadgeText}>
                      {t('bookings.promoTag')}
                    </Text>
                  </View>
                ) : null}
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => handleCancel(booking.id)}
                style={({ pressed }) => [
                  styles.cancelButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.cancelButtonText}>
                  {t('bookings.cancelCta')}
                </Text>
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
