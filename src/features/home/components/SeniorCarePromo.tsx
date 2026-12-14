import { ArrowRight } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { normalize } from '../../../shared/utils/responsive';
import { Colors } from '../../../theme';
import { styles } from './SeniorCarePromo.styles';

interface SeniorCarePromoProps {
  onPressExplore: () => void;
}

/**
 * Senior Care Promo dark-teal card highlighting monthly parent care plans.
 */
export function SeniorCarePromo({ onPressExplore }: SeniorCarePromoProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.section}>
      <View style={styles.banner}>
        <View style={styles.copyColumn}>
          <Text style={styles.eyebrow}>{t('home.promoEyebrow')}</Text>
          <Text style={styles.title}>{t('home.promoTitle')}</Text>
          <Text style={styles.description}>{t('home.promoDescription')}</Text>
        </View>

        <Pressable
          testID="home-senior-promo-btn"
          accessibilityRole="button"
          onPress={onPressExplore}
          style={({ pressed }) => [
            styles.ctaButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.ctaText}>{t('home.promoCta')}</Text>
          <ArrowRight size={normalize(16)} color={Colors.primaryDark} />
        </Pressable>
      </View>
    </View>
  );
}
