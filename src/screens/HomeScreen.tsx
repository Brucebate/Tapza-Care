import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography } from '../theme';

/**
 * Initial Home screen showcasing the configured Instrument Serif and
 * Plus Jakarta Sans custom font families using design system tokens.
 */
export function HomeScreen() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top + Spacing.xxl,
          paddingBottom: safeAreaInsets.bottom + Spacing.xxl,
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
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxl,
  },
  headline: {
    ...Typography.editorialHero,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  headlineItalic: {
    ...Typography.editorialHeroItalic,
  },
  subtitle: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
