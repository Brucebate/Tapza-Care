import { CalendarX2 } from 'lucide-react-native';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import type { CareBooking } from '../../../shared/storage/careData';
import { normalize } from '../../../shared/utils/responsive';
import { Colors, Motion } from '../../../theme';
import { styles } from './CancelBookingModal.styles';

interface CancelBookingModalProps {
  booking: CareBooking | null;
  onKeep: () => void;
  onConfirmCancel: (booking: CareBooking) => void;
}

const MODAL_EASING = Easing.bezier(
  Motion.bezier.standard[0],
  Motion.bezier.standard[1],
  Motion.bezier.standard[2],
  Motion.bezier.standard[3],
);

/**
 * Animated confirmation dialog before cancelling a booking, explaining the
 * 3–4 business day refund timeline.
 */
export function CancelBookingModal({
  booking,
  onKeep,
  onConfirmCancel,
}: CancelBookingModalProps) {
  const { t } = useTranslation();
  const visible = Boolean(booking);
  const progress = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      progress.value = 0;
      progress.value = withTiming(1, {
        duration: Motion.duration.toastEnter,
        easing: MODAL_EASING,
      });
    } else {
      progress.value = 0;
    }
  }, [visible, progress]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.92 + 0.08 * progress.value }],
  }));

  if (!booking) {
    return null;
  }

  const slotLabel = booking.dateLabel
    ? `${booking.dateLabel} · ${booking.slot}`
    : booking.slot;

  return (
    <Modal
      visible={visible}
      transparent
      statusBarTranslucent
      animationType="none"
      onRequestClose={onKeep}
    >
      <View testID="cancel-booking-modal" style={styles.root}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('bookings.keepBookingCta')}
            onPress={onKeep}
            style={styles.backdrop}
          />
        </Animated.View>

        <Animated.View style={[styles.card, cardStyle]}>
          <View style={styles.iconCircle}>
            <CalendarX2 size={normalize(22)} color={Colors.error} />
          </View>

          <Text style={styles.title}>{t('bookings.cancelModalTitle')}</Text>
          <Text style={styles.subtitle}>
            {t('bookings.cancelModalSubtitle', {
              title: booking.title,
              slot: slotLabel,
              amount: booking.finalFee,
            })}
          </Text>

          <View style={styles.actionsRow}>
            <Pressable
              testID="cancel-modal-keep-btn"
              accessibilityRole="button"
              onPress={onKeep}
              style={({ pressed }) => [
                styles.keepButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.keepButtonText}>
                {t('bookings.keepBookingCta')}
              </Text>
            </Pressable>

            <Pressable
              testID="cancel-modal-confirm-btn"
              accessibilityRole="button"
              onPress={() => onConfirmCancel(booking)}
              style={({ pressed }) => [
                styles.confirmButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.confirmButtonText}>
                {t('bookings.confirmCancelCta')}
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
