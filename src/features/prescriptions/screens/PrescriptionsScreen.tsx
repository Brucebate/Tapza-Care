import { ClipboardPlus } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import { styles } from './PrescriptionsScreen.styles';

/**
 * Prescriptions tab screen displaying digital records and dosage schedules.
 */
export function PrescriptionsScreen() {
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
          <ClipboardPlus size={normalize(16)} color={Colors.primary} />
          <Text style={styles.badgeText}>{t('prescriptions.badge')}</Text>
        </View>
        <Text style={styles.title}>{t('prescriptions.title')}</Text>
        <Text style={styles.subtitle}>{t('prescriptions.subtitle')}</Text>
      </View>

      <View style={styles.emptyCard}>
        <View style={styles.iconCircle}>
          <ClipboardPlus size={normalize(24)} color={Colors.success} />
        </View>
        <Text style={styles.emptyTitle}>{t('prescriptions.emptyTitle')}</Text>
        <Text style={styles.emptyDescription}>
          {t('prescriptions.emptyDescription')}
        </Text>
      </View>
    </View>
  );
}
