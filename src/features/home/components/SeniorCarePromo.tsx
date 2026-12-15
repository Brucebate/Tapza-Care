import { ArrowRight } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import {
  FestiveLanternSvg,
  RangoliMandalaSvg,
} from '../../../assets/svg';
import { normalize } from '../../../shared/utils/responsive';
import { useAppTheme } from '../../../theme';
import { styles } from './SeniorCarePromo.styles';

interface SeniorCarePromoProps {
  onPressExplore: () => void;
}

/**
 * Senior Care Promo card highlighting monthly parent care plans, themed for
 * Normal Day teal or Diwali Festival deep bronze with subtle lantern/rangoli motifs.
 */
export function SeniorCarePromo({ onPressExplore }: SeniorCarePromoProps) {
  const { t } = useTranslation();
  const { isFestival, themeColors } = useAppTheme();

  return (
    <View
      style={[styles.section, { backgroundColor: themeColors.background }]}
    >
      <View
        style={[
          styles.banner,
          { backgroundColor: themeColors.primaryDark },
        ]}
      >
        {isFestival ? (
          <>
            <View pointerEvents="none" style={styles.festiveRangoli}>
              <RangoliMandalaSvg size={normalize(120)} />
            </View>
            <View pointerEvents="box-none" style={styles.festiveLantern}>
              <FestiveLanternSvg size={normalize(28)} movable />
            </View>
          </>
        ) : null}

        <View style={styles.copyColumn}>
          <Text style={[styles.eyebrow, { color: themeColors.secondary }]}>
            {t('home.promoEyebrow')}
          </Text>
          <Text style={styles.title}>{t('home.promoTitle')}</Text>
          <Text style={[styles.description, { color: themeColors.secondary }]}>
            {t('home.promoDescription')}
          </Text>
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
          <Text style={[styles.ctaText, { color: themeColors.primaryDark }]}>
            {t('home.promoCta')}
          </Text>
          <ArrowRight size={normalize(16)} color={themeColors.primaryDark} />
        </Pressable>
      </View>
    </View>
  );
}
