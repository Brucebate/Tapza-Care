import { CalendarClock } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import { styles } from './BookingsScreen.styles';

/**
 * Bookings tab screen showing upcoming clinic consultations and lab visits.
 */
export function BookingsScreen() {
  const { t } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.lg),
          paddingBottom: safeAreaInsets.bottom + normalizeVertical(96),
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.badge}>
          <CalendarClock size={normalize(16)} color={Colors.primary} />
          <Text style={styles.badgeText}>{t('bookings.badge')}</Text>
        </View>
        <Text style={styles.title}>{t('bookings.title')}</Text>
        <Text style={styles.subtitle}>{t('bookings.subtitle')}</Text>
      </View>

      <View style={styles.emptyCard}>
        <View style={styles.iconCircle}>
          <CalendarClock size={normalize(24)} color={Colors.primary} />
        </View>
        <Text style={styles.emptyTitle}>{t('bookings.emptyTitle')}</Text>
        <Text style={styles.emptyDescription}>
          {t('bookings.emptyDescription')}
        </Text>
      </View>
    </View>
  );
}
