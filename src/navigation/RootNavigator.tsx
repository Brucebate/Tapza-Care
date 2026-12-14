import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BootSplash from 'react-native-bootsplash';
import { HomeScreen } from '../features/home';
import { OnboardingScreen } from '../features/onboarding';
import { hasCompletedOnboarding } from '../shared/storage/mmkv';
import type { RootStackParamList } from '../shared/types/navigation';
import { Colors } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

const SCREEN_OPTIONS = {
  headerShown: false,
  contentStyle: { backgroundColor: Colors.background },
} as const;

/**
 * Root navigation stack. Hides BootSplash in `onReady` once the initial
 * onboarding or Home screen has mounted.
 */
export function RootNavigator() {
  const initialRouteName: keyof RootStackParamList = hasCompletedOnboarding()
    ? 'Home'
    : 'Onboarding';

  return (
    <NavigationContainer
      onReady={() => {
        BootSplash.hide({ fade: true });
      }}
    >
      <Stack.Navigator
        initialRouteName={initialRouteName}
        screenOptions={SCREEN_OPTIONS}
      >
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
