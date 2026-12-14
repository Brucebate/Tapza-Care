import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { normalize } from '../../../shared/utils/responsive';
import { Gradients, IconPalette } from '../../../theme';
import {
  BloodDropSvgIcon,
  DoctorVisitSvgIcon,
  PharmacySvgIcon,
  StealDealSvgIcon,
  type SvgIconProps,
  VaccineSvgIcon,
} from '../../../assets/svg';
import { styles } from './FamilyWellnessSection.styles';

interface BentoCardItem {
  key: string;
  titleKey:
    | 'home.bentoBloodTestsTitle'
    | 'home.bentoDoctorVisitTitle'
    | 'home.bentoPharmacyTitle'
    | 'home.bentoVaccinesTitle';
  tagKey:
    | 'home.bentoBloodTestsTag'
    | 'home.bentoDoctorVisitTag'
    | 'home.bentoPharmacyTag'
    | 'home.bentoVaccinesTag';
  iconBg: string;
  SvgIcon: ComponentType<SvgIconProps>;
}

const TOP_ROW_ITEMS: readonly BentoCardItem[] = [
  {
    key: 'blood-tests',
    titleKey: 'home.bentoBloodTestsTitle',
    tagKey: 'home.bentoBloodTestsTag',
    iconBg: IconPalette.bloodBg,
    SvgIcon: BloodDropSvgIcon,
  },
  {
    key: 'doctor-visit',
    titleKey: 'home.bentoDoctorVisitTitle',
    tagKey: 'home.bentoDoctorVisitTag',
    iconBg: IconPalette.scopeBg,
    SvgIcon: DoctorVisitSvgIcon,
  },
];

const BOTTOM_ROW_ITEMS: readonly BentoCardItem[] = [
  {
    key: 'pharmacy',
    titleKey: 'home.bentoPharmacyTitle',
    tagKey: 'home.bentoPharmacyTag',
    iconBg: IconPalette.pillBg,
    SvgIcon: PharmacySvgIcon,
  },
  {
    key: 'vaccines',
    titleKey: 'home.bentoVaccinesTitle',
    tagKey: 'home.bentoVaccinesTag',
    iconBg: IconPalette.vaccineBg,
    SvgIcon: VaccineSvgIcon,
  },
];

const GRADIENT_START = { x: 0, y: 0 };
const GRADIENT_END = { x: 0, y: 1 };

/**
 * Overlapping Family Wellness bento grid featuring Steal Deals and 2x2 category tiles.
 */
export function FamilyWellnessSection() {
  const { t } = useTranslation();

  const renderGridRow = (items: readonly BentoCardItem[]) => (
    <View style={styles.gridRow}>
      {items.map(item => {
        const SvgIconComponent = item.SvgIcon;
        return (
          <View key={item.key} style={styles.smallCard}>
            <View style={styles.smallCardTop}>
              <Text numberOfLines={1} style={styles.smallCardTitle}>
                {t(item.titleKey)}
              </Text>
              <View
                style={[
                  styles.smallIconBox,
                  { backgroundColor: item.iconBg },
                ]}
              >
                <SvgIconComponent size={normalize(28)} />
              </View>
            </View>
            <View style={styles.smallCardFooter}>
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
                style={styles.smallCardTag}
              >
                {t(item.tagKey)}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );

  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={Gradients.wellnessSection}
        start={GRADIENT_START}
        end={GRADIENT_END}
        style={styles.gradientContainer}
      >
        <View style={styles.spotlightHeader}>
          <View style={styles.spotlightPill}>
            <Text style={styles.spotlightTitle}>
              {t('home.wellnessHeading')}
            </Text>
          </View>
        </View>

        <View style={styles.bentoRow}>
          <View style={styles.tallCard}>
            <View style={styles.tallCardHeader}>
              <Text style={styles.tallCardTitle}>
                {t('home.stealDealTitle')}
              </Text>
              <Text style={styles.tallCardSubtitle}>
                {t('home.stealDealSubtitle')}
              </Text>
            </View>

            <View
              style={[
                styles.tallIconBox,
                { backgroundColor: IconPalette.dealBg },
              ]}
            >
              <StealDealSvgIcon size={normalize(38)} />
            </View>

            <View style={styles.dealPricePill}>
              <Text style={styles.dealOldPrice}>
                {t('home.stealDealOldPrice')}
              </Text>
              <Text style={styles.dealNewPrice}>
                {t('home.stealDealNewPrice')}
              </Text>
            </View>
          </View>

          <View style={styles.rightGrid}>
            {renderGridRow(TOP_ROW_ITEMS)}
            {renderGridRow(BOTTOM_ROW_ITEMS)}
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}
