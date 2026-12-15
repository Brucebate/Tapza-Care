import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  DiyaSvgIcon,
  RangoliMandalaSvg,
  ToranGarlandSvg,
} from '../../../assets/svg';
import type { FestivalConfig } from '../../../shared/types/api';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Gradients, useAppTheme } from '../../../theme';
import { styles } from './FestivalBanner.styles';

interface FestivalBannerProps {
  festival: FestivalConfig;
}

const GRADIENT_START = { x: 0, y: 0 };
const GRADIENT_END = { x: 1, y: 1 };

/**
 * Displays the Diwali greeting banner pushed via `GET /config`'s `theme.festival`
 * adorned with custom Toran, Rangoli Mandala, and Diya SVGs.
 */
export function FestivalBanner({ festival }: FestivalBannerProps) {
  const { themeColors } = useAppTheme();

  return (
    <View testID="home-festival-banner" style={styles.wrapper}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: themeColors.surface,
            borderColor: themeColors.accent,
          },
        ]}
      >
        <LinearGradient
          colors={Gradients.festivalBanner}
          start={GRADIENT_START}
          end={GRADIENT_END}
          style={styles.cardGradient}
        >
          <View pointerEvents="none" style={styles.toranTop}>
            <ToranGarlandSvg height={normalizeVertical(18)} />
          </View>
          <View pointerEvents="none" style={styles.rangoliCorner}>
            <RangoliMandalaSvg size={normalize(88)} />
          </View>

          <View style={styles.row}>
            <View
              style={[
                styles.iconBadge,
                { backgroundColor: themeColors.surface },
              ]}
            >
              <DiyaSvgIcon size={normalize(28)} />
            </View>
            <View style={styles.copy}>
              <Text style={[styles.title, { color: themeColors.primaryDark }]}>
                {festival.name}
              </Text>
              <Text style={styles.greeting}>{festival.greeting}</Text>
            </View>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
}
