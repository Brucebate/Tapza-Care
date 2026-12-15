import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import {
  CalendarClock,
  CircleUserRound,
  ClipboardPlus,
  HouseHeart,
} from 'lucide-react-native';
import { type ComponentType, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { type LayoutChangeEvent, Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ConfigTabScreen, LayoutTabConfig } from '../../shared/types/api';
import type { MainTabParamList } from '../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../shared/utils/responsive';
import { Motion, Spacing, useAppTheme } from '../../theme';
import { BAR_PADDING, styles } from './FloatingTabBar.styles';

type TabRouteName = keyof MainTabParamList;

type TabIconComponent = ComponentType<{
  size?: number;
  color?: string;
  strokeWidth?: number;
}>;

interface TabMeta {
  screen: ConfigTabScreen;
  labelKey:
    | 'tabs.home'
    | 'tabs.bookings'
    | 'tabs.prescriptions'
    | 'tabs.profile';
  Icon: TabIconComponent;
}

const TAB_META: Record<TabRouteName, TabMeta> = {
  Home: {
    screen: 'home',
    labelKey: 'tabs.home',
    Icon: HouseHeart,
  },
  Bookings: {
    screen: 'bookings',
    labelKey: 'tabs.bookings',
    Icon: CalendarClock,
  },
  Prescriptions: {
    screen: 'prescriptions',
    labelKey: 'tabs.prescriptions',
    Icon: ClipboardPlus,
  },
  Profile: {
    screen: 'profile',
    labelKey: 'tabs.profile',
    Icon: CircleUserRound,
  },
};

const ICON_BY_NAME: Record<string, TabIconComponent> = {
  home: HouseHeart,
  calendar: CalendarClock,
  clipboard: ClipboardPlus,
  user: CircleUserRound,
};

const ACTIVE_STROKE_WIDTH = 2.2;
const INACTIVE_STROKE_WIDTH = 1.75;
const INDICATOR_EASING = Easing.bezier(...Motion.bezier.standard);

/**
 * Floating pill bottom tab bar (`borderRadius: 45`) driven by `LayoutConfig.tabs`
 * (ordering, labels, icons, and active theme colors) with a sliding Reanimated pill.
 */
export function FloatingTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const { t, i18n } = useTranslation();
  const { layoutConfig, themeColors } = useAppTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const [barWidth, setBarWidth] = useState(0);
  const hasInitializedRef = useRef(false);
  const translateX = useSharedValue(0);

  const bottomOffset =
    Math.max(safeAreaInsets.bottom, normalizeVertical(Spacing.sm)) +
    normalizeVertical(Spacing.xs);

  const orderedEntries = useMemo(() => {
    const remoteTabsByScreen = new Map<ConfigTabScreen, LayoutTabConfig>();
    const remoteOrder = new Map<ConfigTabScreen, number>();
    layoutConfig.tabs.forEach((tab, idx) => {
      remoteTabsByScreen.set(tab.screen, tab);
      remoteOrder.set(tab.screen, idx);
    });

    return state.routes
      .map((route, originalIndex) => {
        const routeName = route.name as TabRouteName;
        const meta = TAB_META[routeName];
        return {
          route,
          routeName,
          originalIndex,
          meta,
          remoteTab: remoteTabsByScreen.get(meta.screen),
          sortOrder: remoteOrder.get(meta.screen) ?? originalIndex + 100,
        };
      })
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [layoutConfig.tabs, state.routes]);

  const activeVisualIndex = Math.max(
    0,
    orderedEntries.findIndex(entry => entry.originalIndex === state.index),
  );

  const tabCount = orderedEntries.length;
  const slotWidth =
    barWidth > 0 && tabCount > 0 ? (barWidth - BAR_PADDING * 2) / tabCount : 0;

  useEffect(() => {
    if (slotWidth <= 0) {
      return;
    }

    const targetX = activeVisualIndex * slotWidth;

    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      translateX.value = targetX;
      return;
    }

    translateX.value = withTiming(targetX, {
      duration: Motion.duration.headerCollapse,
      easing: INDICATOR_EASING,
    });
  }, [activeVisualIndex, slotWidth, translateX]);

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
        style={[styles.bar, { backgroundColor: themeColors.surface }]}
        accessibilityRole="tablist"
        onLayout={handleBarLayout}
      >
        {slotWidth > 0 ? (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.activeIndicator,
              {
                width: slotWidth,
                backgroundColor: themeColors.secondary,
                borderColor: themeColors.primary,
              },
              indicatorAnimatedStyle,
            ]}
          />
        ) : null}

        {orderedEntries.map(
          ({ route, routeName, originalIndex, meta, remoteTab }) => {
            const isFocused = state.index === originalIndex;
            const IconComponent =
              (remoteTab?.icon && ICON_BY_NAME[remoteTab.icon]) || meta.Icon;
            const useEnglishServerLabel =
              !i18n.language || i18n.language.toLowerCase().startsWith('en');
            const label =
              useEnglishServerLabel && remoteTab?.label
                ? remoteTab.label
                : t(meta.labelKey);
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
                testID={
                  options.tabBarButtonTestID ??
                  `tab-${routeName.toLowerCase()}`
                }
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
                  color={
                    isFocused ? themeColors.primary : themeColors.textSecondary
                  }
                  strokeWidth={
                    isFocused ? ACTIVE_STROKE_WIDTH : INACTIVE_STROKE_WIDTH
                  }
                />
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.8}
                  style={[
                    styles.tabLabel,
                    { color: themeColors.textSecondary },
                    isFocused && [
                      styles.tabLabelActive,
                      { color: themeColors.primary },
                    ],
                  ]}
                >
                  {label}
                </Text>
              </Pressable>
            );
          },
        )}
      </View>
    </View>
  );
}
