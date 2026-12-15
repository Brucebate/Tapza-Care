import { Sparkles } from 'lucide-react-native';
import { Text, View } from 'react-native';
import type { FestivalConfig } from '../../../shared/types/api';
import { normalize } from '../../../shared/utils/responsive';
import { useAppTheme } from '../../../theme';
import { styles } from './FestivalBanner.styles';

interface FestivalBannerProps {
  festival: FestivalConfig;
}

/**
 * Displays the festival greeting banner pushed via `GET /config`'s `theme.festival`.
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
        <View
          style={[
            styles.iconBadge,
            { backgroundColor: themeColors.secondary },
          ]}
        >
          <Sparkles size={normalize(20)} color={themeColors.primary} />
        </View>
        <View style={styles.copy}>
          <Text style={[styles.title, { color: themeColors.primary }]}>
            {festival.name}
          </Text>
          <Text style={styles.greeting}>{festival.greeting}</Text>
        </View>
      </View>
    </View>
  );
}
