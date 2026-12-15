import { FlaskConical, Pill, Stethoscope, Syringe } from 'lucide-react-native';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { normalize } from '../../../shared/utils/responsive';
import { Colors, useAppTheme } from '../../../theme';
import { styles } from './HomeCategoriesStrip.styles';

export type HealthcareCategoryId =
  | 'consult'
  | 'labTests'
  | 'pharmacy'
  | 'vaccine';

interface CategoryItem {
  id: HealthcareCategoryId;
  labelKey:
    | 'home.categories.consult'
    | 'home.categories.labTests'
    | 'home.categories.pharmacy'
    | 'home.categories.vaccine';
  Icon: ComponentType<{ size?: number; color?: string }>;
}

const CATEGORIES: readonly CategoryItem[] = [
  { id: 'consult', labelKey: 'home.categories.consult', Icon: Stethoscope },
  { id: 'labTests', labelKey: 'home.categories.labTests', Icon: FlaskConical },
  { id: 'pharmacy', labelKey: 'home.categories.pharmacy', Icon: Pill },
  { id: 'vaccine', labelKey: 'home.categories.vaccine', Icon: Syringe },
];

interface HomeCategoriesStripProps {
  selectedCategory: HealthcareCategoryId;
  onSelectCategory: (id: HealthcareCategoryId) => void;
}

/**
 * Horizontal healthcare category filter strip: Consult, Lab tests, Pharmacy, Vaccine.
 */
export function HomeCategoriesStrip({
  selectedCategory,
  onSelectCategory,
}: HomeCategoriesStripProps) {
  const { t } = useTranslation();
  const { themeColors } = useAppTheme();

  return (
    <View style={[styles.section, { borderColor: themeColors.border }]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {CATEGORIES.map(category => {
          const isActive = selectedCategory === category.id;
          const IconComponent = category.Icon;

          return (
            <Pressable
              key={category.id}
              testID={`category-chip-${category.id}`}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              onPress={() => onSelectCategory(category.id)}
              style={({ pressed }) => [
                styles.chip,
                isActive
                  ? [
                      styles.chipActive,
                      { backgroundColor: themeColors.primary },
                    ]
                  : [
                      styles.chipInactive,
                      {
                        backgroundColor: themeColors.surfaceMint,
                        borderColor: themeColors.border,
                      },
                    ],
                pressed && styles.chipPressed,
              ]}
            >
              <IconComponent
                size={normalize(18)}
                color={isActive ? Colors.onPrimary : themeColors.primaryDark}
              />
              <Text
                style={[
                  styles.chipLabel,
                  isActive ? styles.chipLabelActive : styles.chipLabelInactive,
                ]}
              >
                {t(category.labelKey)}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
