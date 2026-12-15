import type { ReactNode } from 'react';
import { ImageBackground, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import type { LayoutSectionConfig } from '../../../shared/types/api';
import { Colors } from '../../../theme';
import { styles } from './SectionBand.styles';

interface SectionBandProps {
  background: LayoutSectionConfig['background'];
  children: ReactNode;
}

const LOCAL_SECTION_IMAGES: Record<string, number> = {
  'local://tapza_brand': require('../../../assets/icons/tapza.png'),
};

function parseGradientStops(raw: string): string[] {
  const stops = raw
    .split(',')
    .map(part => part.trim())
    .filter(Boolean);
  if (stops.length >= 2) {
    return stops;
  }
  const fallback = stops[0] ?? Colors.background;
  return [fallback, fallback];
}

/**
 * Renders a server-configured section band background (`color`, `gradient`, or
 * `image`) derived directly from `LayoutConfig.sections[].background`.
 */
export function SectionBand({ background, children }: SectionBandProps) {
  if (background.kind === 'gradient') {
    const colors = parseGradientStops(background.value);
    return (
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.band}
      >
        {children}
      </LinearGradient>
    );
  }

  if (background.kind === 'image') {
    const localAsset = LOCAL_SECTION_IMAGES[background.value];
    const source = localAsset ?? { uri: background.value };
    return (
      <ImageBackground source={source} resizeMode="cover" style={styles.band}>
        {children}
      </ImageBackground>
    );
  }

  return (
    <View style={[styles.band, { backgroundColor: background.value || Colors.background }]}>
      {children}
    </View>
  );
}
