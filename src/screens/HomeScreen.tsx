import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontFamily } from '../theme/fonts';

/**
 * Initial Home screen showcasing the configured Instrument Serif and
 * Plus Jakarta Sans custom font families.
 */
export function HomeScreen() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top + 24,
          paddingBottom: safeAreaInsets.bottom + 24,
        },
      ]}
    >
      <Text style={styles.headline}>
        Tapza <Text style={styles.headlineItalic}>Care</Text>
      </Text>
      <Text style={styles.subtitle}>
        Your daily health and medication companion.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFDFD',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  headline: {
    fontFamily: FontFamily.instrumentSerifRegular,
    fontSize: 44,
    lineHeight: 50,
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 8,
  },
  headlineItalic: {
    fontFamily: FontFamily.instrumentSerifItalic,
  },
  subtitle: {
    fontFamily: FontFamily.plusJakartaMedium,
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
    textAlign: 'center',
  },
});
