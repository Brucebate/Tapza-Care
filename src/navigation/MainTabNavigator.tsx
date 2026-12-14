import {
  type BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { BookingsScreen } from '../features/bookings';
import { HomeScreen } from '../features/home';
import { PrescriptionsScreen } from '../features/prescriptions';
import { ProfileScreen } from '../features/profile';
import type { MainTabParamList } from '../shared/types/navigation';
import { FloatingTabBar } from './components/FloatingTabBar';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_SCREEN_OPTIONS = {
  headerShown: false,
} as const;

function renderFloatingTabBar(props: BottomTabBarProps) {
  return <FloatingTabBar {...props} />;
}

/**
 * Main 4-tab navigator (Home, Bookings, Prescriptions, Profile) with floating pill tab bar.
 */
export function MainTabNavigator() {
  return (
    <Tab.Navigator
      tabBar={renderFloatingTabBar}
      screenOptions={TAB_SCREEN_OPTIONS}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Bookings" component={BookingsScreen} />
      <Tab.Screen name="Prescriptions" component={PrescriptionsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
