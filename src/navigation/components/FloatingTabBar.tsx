import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import {
  CalendarClock,
  CircleUserRound,
  ClipboardPlus,
  HouseHeart,
} from 'lucide-react-native';
import { type ComponentType, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { type LayoutChangeEvent, Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { MainTabParamList } from '../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../shared/utils/responsive';
import { Colors, Motion, Spacing } from '../../theme';
import { BAR_PADDING, styles } from './FloatingTabBar.styles';

type TabRouteName = keyof MainTabParamList;

interface TabMeta {
  labelKey:
    | 'tabs.home'
    | 'tabs.bookings'
    | 'tabs.prescriptions'
    | 'tabs.profile';
  Icon: ComponentType<{
    size?: number;
    color?: string;
    strokeWidth?: number;
  }>;
}

const TAB_META: Record<TabRouteName, TabMeta> = {
  Home: {
    labelKey: 'tabs.home',
    Icon: HouseHeart,
  },
  Bookings: {
    labelKey: 'tabs.bookings',
    Icon: CalendarClock,
  },
  Prescriptions: {
    labelKey: 'tabs.prescriptions',
    Icon: ClipboardPlus,
  },
  Profile: {
    labelKey: 'tabs.profile',
    Icon: CircleUserRound,
  },
};

const ACTIVE_STROKE_WIDTH = 2.2;
const INACTIVE_STROKE_WIDTH = 1.75;
const INDICATOR_EASING = Easing.bezier(...Motion.bezier.standard);

/**
 * Floating pill bottom tab bar (`borderRadius: 45`) with a smoothly sliding
 * Reanimated active background indicator and healthcare Lucide icons.
 */
export function FloatingTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const { t } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const [barWidth, setBarWidth] = useState(0);
  const hasInitializedRef = useRef(false);
  const translateX = useSharedValue(0);

  const bottomOffset =
    Math.max(safeAreaInsets.bottom, normalizeVertical(Spacing.sm)) +
    normalizeVertical(Spacing.xs);

  const tabCount = state.routes.length;
  const slotWidth =
    barWidth > 0 && tabCount > 0 ? (barWidth - BAR_PADDING * 2) / tabCount : 0;

  useEffect(() => {
    if (slotWidth <= 0) {
      return;
    }

    const targetX = state.index * slotWidth;

    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      translateX.value = targetX;
      return;
    }

    translateX.value = withTiming(targetX, {
      duration: Motion.duration.headerCollapse,
      easing: INDICATOR_EASING,
    });
  }, [slotWidth, state.index, translateX]);

  const indicatorAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const handleBarLayout = (event: LayoutChangeEvent) => {
    const nextWidth = event.nativeEvent.layout.width;
    if (nextWidth > 0 && nextWidth !== barWidth) {
      setBarWidth(nextWidth);
    }
  };

  return (
    <View style={[styles.wrapper, { bottom: bottomOffset }]}>
      <View
        style={styles.bar}
        accessibilityRole="tablist"
        onLayout={handleBarLayout}
      >
        {slotWidth > 0 ? (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.activeIndicator,
              { width: slotWidth },
              indicatorAnimatedStyle,
            ]}
          />
        ) : null}

        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const routeName = route.name as TabRouteName;
          const meta = TAB_META[routeName];
          const IconComponent = meta.Icon;
          const label = t(meta.labelKey);
          const { options } = descriptors[route.key];

          const handlePress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const handleLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              testID={`tab-${routeName.toLowerCase()}`}
              accessibilityRole="tab"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
              onPress={handlePress}
              onLongPress={handleLongPress}
              style={({ pressed }) => [
                styles.tabItem,
                pressed && styles.tabItemPressed,
              ]}
            >
              <IconComponent
                size={normalize(21)}
                color={isFocused ? Colors.primary : Colors.textSecondary}
                strokeWidth={
                  isFocused ? ACTIVE_STROKE_WIDTH : INACTIVE_STROKE_WIDTH
                }
              />
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.8}
                style={[styles.tabLabel, isFocused && styles.tabLabelActive]}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
