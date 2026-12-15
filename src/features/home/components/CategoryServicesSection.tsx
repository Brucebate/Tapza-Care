import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import {
  type BookingCategory,
  calculateDiscountedFee,
} from '../../../shared/storage/careData';
import { useAppTheme } from '../../../theme';
import { styles } from './CategoryServicesSection.styles';
import type { HealthcareCategoryId } from './HomeCategoriesStrip';

export interface ServiceSelectionPayload {
  doctorId?: string;
  title: string;
  subtitle: string;
  category: BookingCategory;
  fee: number;
}

interface CategoryServicesSectionProps {
  selectedCategory: HealthcareCategoryId;
  promoApplied: boolean;
  onBookService: (service: ServiceSelectionPayload) => void;
  onOpenPrescriptions: () => void;
}

interface LabOrVaccineItem {
  id: string;
  titleKey:
    | 'home.categorySpotlight.cbcTitle'
    | 'home.categorySpotlight.thyroidTitle'
    | 'home.categorySpotlight.hba1cTitle'
    | 'home.categorySpotlight.fluTitle'
    | 'home.categorySpotlight.pneumoTitle';
  subtitleKey:
    | 'home.categorySpotlight.cbcSubtitle'
    | 'home.categorySpotlight.thyroidSubtitle'
    | 'home.categorySpotlight.hba1cSubtitle'
    | 'home.categorySpotlight.fluSubtitle'
    | 'home.categorySpotlight.pneumoSubtitle';
  fee: number;
  category: 'labTests' | 'vaccine';
}

const LAB_ITEMS: readonly LabOrVaccineItem[] = [
  {
    id: 'cbc',
    titleKey: 'home.categorySpotlight.cbcTitle',
    subtitleKey: 'home.categorySpotlight.cbcSubtitle',
    fee: 299,
    category: 'labTests',
  },
  {
    id: 'thyroid',
    titleKey: 'home.categorySpotlight.thyroidTitle',
    subtitleKey: 'home.categorySpotlight.thyroidSubtitle',
    fee: 399,
    category: 'labTests',
  },
  {
    id: 'hba1c',
    titleKey: 'home.categorySpotlight.hba1cTitle',
    subtitleKey: 'home.categorySpotlight.hba1cSubtitle',
    fee: 349,
    category: 'labTests',
  },
];

const VACCINE_ITEMS: readonly LabOrVaccineItem[] = [
  {
    id: 'flu',
    titleKey: 'home.categorySpotlight.fluTitle',
    subtitleKey: 'home.categorySpotlight.fluSubtitle',
    fee: 799,
    category: 'vaccine',
  },
  {
    id: 'pneumo',
    titleKey: 'home.categorySpotlight.pneumoTitle',
    subtitleKey: 'home.categorySpotlight.pneumoSubtitle',
    fee: 1499,
    category: 'vaccine',
  },
];

/**
 * Contextual content panel directly below the Healthcare Category chips.
 * Shows live Lab packages, Pharmacy refill shortcut, Vaccine options, or Consult summary.
 */
export function CategoryServicesSection({
  selectedCategory,
  promoApplied,
  onBookService,
  onOpenPrescriptions,
}: CategoryServicesSectionProps) {
  const { t } = useTranslation();
  const { themeColors } = useAppTheme();

  if (selectedCategory === 'consult') {
    return (
      <View
        style={[
          styles.section,
          {
            backgroundColor: themeColors.background,
            borderBottomColor: themeColors.border,
          },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            {t('home.categorySpotlight.consultTitle')}
          </Text>
          <Text style={styles.subtitle}>
            {t('home.categorySpotlight.consultSubtitle')}
          </Text>
        </View>
      </View>
    );
  }

  if (selectedCategory === 'pharmacy') {
    return (
      <View
        style={[
          styles.section,
          {
            backgroundColor: themeColors.background,
            borderBottomColor: themeColors.border,
          },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            {t('home.categorySpotlight.pharmacyTitle')}
          </Text>
          <Text style={styles.subtitle}>
            {t('home.categorySpotlight.pharmacySubtitle')}
          </Text>
        </View>

        <View
          style={[styles.serviceCard, { borderColor: themeColors.border }]}
        >
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceTitle}>
              {t('home.categorySpotlight.pharmacyCardTitle')}
            </Text>
            <Text style={styles.serviceSubtitle}>
              {t('home.categorySpotlight.pharmacyCardSubtitle')}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={onOpenPrescriptions}
            style={({ pressed }) => [
              styles.bookButton,
              { backgroundColor: themeColors.primary },
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.bookButtonText}>
              {t('home.categorySpotlight.openPrescriptions')}
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const items = selectedCategory === 'labTests' ? LAB_ITEMS : VACCINE_ITEMS;
  const headerTitle =
    selectedCategory === 'labTests'
      ? t('home.categorySpotlight.labTitle')
      : t('home.categorySpotlight.vaccineTitle');
  const headerSubtitle =
    selectedCategory === 'labTests'
      ? t('home.categorySpotlight.labSubtitle')
      : t('home.categorySpotlight.vaccineSubtitle');

  return (
    <View
      style={[
        styles.section,
        {
          backgroundColor: themeColors.background,
          borderBottomColor: themeColors.border,
        },
      ]}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{headerTitle}</Text>
        <Text style={styles.subtitle}>{headerSubtitle}</Text>
      </View>

      <View style={styles.list}>
        {items.map(item => {
          const finalFee = calculateDiscountedFee(
            item.fee,
            item.category,
            promoApplied,
          );
          const hasDiscount = finalFee < item.fee;

          return (
            <View
              key={item.id}
              style={[styles.serviceCard, { borderColor: themeColors.border }]}
            >
              <View style={styles.serviceInfo}>
                <Text style={styles.serviceTitle}>{t(item.titleKey)}</Text>
                <Text style={styles.serviceSubtitle}>
                  {t(item.subtitleKey)}
                </Text>
                <View style={styles.priceRow}>
                  {hasDiscount ? (
                    <Text style={styles.oldPrice}>{`₹${item.fee}`}</Text>
                  ) : null}
                  <Text style={styles.finalPrice}>{`₹${finalFee}`}</Text>
                </View>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  onBookService({
                    title: t(item.titleKey),
                    subtitle: t(item.subtitleKey),
                    category: item.category,
                    fee: item.fee,
                  })
                }
                style={({ pressed }) => [
                  styles.bookButton,
                  { backgroundColor: themeColors.primary },
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.bookButtonText}>
                  {t('home.categorySpotlight.bookNow')}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}
