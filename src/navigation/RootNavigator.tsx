import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BootSplash from 'react-native-bootsplash';
import { DoctorsScreen } from '../features/doctors';
import { OnboardingScreen } from '../features/onboarding';
import { PrescriptionDetailScreen } from '../features/prescriptions';
import { hasCompletedOnboarding } from '../shared/storage/mmkv';
import type { RootStackParamList } from '../shared/types/navigation';
import { Colors } from '../theme';
import { MainTabNavigator } from './MainTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

const SCREEN_OPTIONS = {
  headerShown: false,
  contentStyle: { backgroundColor: Colors.background },
} as const;

/**
 * Root navigation stack. Hides BootSplash in `onReady` once the initial
 * onboarding or main tab navigator has mounted.
 */
export function RootNavigator() {
  const initialRouteName: keyof RootStackParamList = hasCompletedOnboarding()
    ? 'MainTabs'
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
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />
        <Stack.Screen name="Doctors" component={DoctorsScreen} />
        <Stack.Screen
          name="PrescriptionDetail"
          component={PrescriptionDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
