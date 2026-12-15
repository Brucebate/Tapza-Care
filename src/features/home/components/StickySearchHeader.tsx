import { Search, X } from 'lucide-react-native';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, TextInput, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { normalize } from '../../../shared/utils/responsive';
import { Colors, useAppTheme } from '../../../theme';
import { styles } from './StickySearchHeader.styles';

interface StickySearchHeaderProps {
  dockedTop: number;
  backdropHeight: number;
  collapseDistance: number;
  searchQuery: string;
  onChangeSearch: (text: string) => void;
  scrollY: SharedValue<number>;
}

/**
 * Animated Searchbar and sticky header backdrop. Starts aligned inside the hero
 * slot at scrollY=0 and locks at `dockedTop` below the status bar when scrolling.
 */
export function StickySearchHeader({
  dockedTop,
  backdropHeight,
  collapseDistance,
  searchQuery,
  onChangeSearch,
  scrollY,
}: StickySearchHeaderProps) {
  const { t } = useTranslation();
  const { themeColors } = useAppTheme();
  const collapseDistanceValue = useSharedValue(collapseDistance);

  useEffect(() => {
    collapseDistanceValue.value = collapseDistance;
  }, [collapseDistance, collapseDistanceValue]);

  const backdropAnimatedStyle = useAnimatedStyle(() => {
    const distance = Math.max(1, collapseDistanceValue.value);
    return {
      opacity: interpolate(
        scrollY.value,
        [distance * 0.45, distance],
        [0, 1],
        Extrapolation.CLAMP,
      ),
    };
  });

  const searchBarAnimatedStyle = useAnimatedStyle(() => {
    const distance = Math.max(1, collapseDistanceValue.value);
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [-80, 0, distance],
            [distance + 16, distance, 0],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  return (
    <>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.stickyBackdrop,
          {
            height: backdropHeight,
            backgroundColor: themeColors.primaryDark,
            borderBottomColor: themeColors.primary,
          },
          backdropAnimatedStyle,
        ]}
      />

      <Animated.View
        collapsable={false}
        style={[
          styles.searchBarAnimatedWrapper,
          { top: dockedTop },
          searchBarAnimatedStyle,
        ]}
      >
        <View style={[styles.searchBar, { borderColor: themeColors.border }]}>
          <Search size={normalize(20)} color={Colors.textMuted} />
          <TextInput
            testID="home-search-input"
            value={searchQuery}
            onChangeText={onChangeSearch}
            placeholder={t('home.searchPlaceholder')}
            placeholderTextColor={Colors.textMuted}
            returnKeyType="search"
            style={styles.searchInput}
          />
          {searchQuery.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('home.clearSearchA11y')}
              onPress={() => onChangeSearch('')}
              style={styles.clearButton}
            >
              <X size={normalize(18)} color={Colors.textMuted} />
            </Pressable>
          ) : null}
        </View>
      </Animated.View>
    </>
  );
}
