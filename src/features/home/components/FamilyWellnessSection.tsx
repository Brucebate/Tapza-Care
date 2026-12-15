import LottieView from 'lottie-react-native';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  BloodDropSvgIcon,
  DoctorVisitSvgIcon,
  FestiveSparkleSvg,
  PharmacySvgIcon,
  type SvgIconProps,
  VaccineSvgIcon,
} from '../../../assets/svg';
import { normalize } from '../../../shared/utils/responsive';
import { IconPalette, useAppTheme } from '../../../theme';
import { styles } from './FamilyWellnessSection.styles';

const STEAL_DEAL_LOTTIE = require('../../../assets/lottie/stealdeal.json');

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

interface FamilyWellnessSectionProps {
  onPressDoctorVisit?: () => void;
}

/**
 * Overlapping Family Wellness bento grid featuring Steal Deals and 2x2 category tiles.
 */
export function FamilyWellnessSection({
  onPressDoctorVisit,
}: FamilyWellnessSectionProps) {
  const { t } = useTranslation();
  const { isFestival, themeColors, wellnessGradient } = useAppTheme();

  const renderGridRow = (items: readonly BentoCardItem[]) => (
    <View style={styles.gridRow}>
      {items.map(item => {
        const SvgIconComponent = item.SvgIcon;
        const cardInner = (
          <>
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
            <View
              style={[
                styles.smallCardFooter,
                { backgroundColor: themeColors.primary },
              ]}
            >
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
                style={styles.smallCardTag}
              >
                {t(item.tagKey)}
              </Text>
            </View>
          </>
        );

        if (item.key === 'doctor-visit' && onPressDoctorVisit) {
          return (
            <Pressable
              key={item.key}
              testID="bento-doctor-visit-btn"
              accessibilityRole="button"
              onPress={onPressDoctorVisit}
              style={({ pressed }) => [
                styles.smallCard,
                { borderColor: themeColors.border },
                pressed && styles.pressed,
              ]}
            >
              {cardInner}
            </Pressable>
          );
        }

        return (
          <View
            key={item.key}
            style={[styles.smallCard, { borderColor: themeColors.border }]}
          >
            {cardInner}
          </View>
        );
      })}
    </View>
  );

  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={wellnessGradient}
        start={GRADIENT_START}
        end={GRADIENT_END}
        style={styles.gradientContainer}
      >
        <View style={styles.spotlightHeader}>
          <View
            style={[
              styles.spotlightPill,
              isFestival && [
                styles.spotlightPillFestive,
                { borderColor: themeColors.accent },
              ],
            ]}
          >
            {isFestival ? <FestiveSparkleSvg size={normalize(16)} /> : null}
            <Text
              style={[
                styles.spotlightTitle,
                { color: themeColors.primaryDark },
              ]}
            >
              {t('home.wellnessHeading')}
            </Text>
            {isFestival ? <FestiveSparkleSvg size={normalize(16)} /> : null}
          </View>
        </View>

        <View style={styles.bentoRow}>
          <View style={[styles.tallCard, { borderColor: themeColors.border }]}>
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
              <LottieView
                testID="steal-deal-lottie"
                source={STEAL_DEAL_LOTTIE}
                autoPlay
                loop
                style={styles.stealDealLottie}
              />
            </View>

            <View
              style={[
                styles.dealPricePill,
                { backgroundColor: themeColors.primary },
              ]}
            >
              <View style={styles.oldPriceWrapper}>
                <Text
                  style={[
                    styles.dealOldPrice,
                    { color: themeColors.secondary },
                  ]}
                >
                  {t('home.stealDealOldPrice')}
                </Text>
                <View pointerEvents="none" style={styles.oldPriceStrike} />
              </View>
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
