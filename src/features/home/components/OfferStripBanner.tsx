import { CheckCircle2, ChevronRight } from 'lucide-react-native';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { normalize } from '../../../shared/utils/responsive';
import { Colors, useAppTheme } from '../../../theme';
import {
  type BankSvgProps,
  HdfcBankSvgIcon,
  IciciBankSvgIcon,
  KotakBankSvgIcon,
} from '../../../assets/svg';
import { BANK_TILE_SIZE, styles } from './OfferStripBanner.styles';

interface OfferStripBannerProps {
  applied: boolean;
  onToggleApply: () => void;
}

interface OfferCouponItem {
  id: 'lab' | 'consult' | 'pharmacy';
  titleKey:
    | 'home.offerStrip.labTitle'
    | 'home.offerStrip.consultTitle'
    | 'home.offerStrip.pharmacyTitle';
  subtitleKey:
    | 'home.offerStrip.labSubtitle'
    | 'home.offerStrip.consultSubtitle'
    | 'home.offerStrip.pharmacySubtitle';
  BankLogo: ComponentType<BankSvgProps>;
  isLabPromo?: boolean;
}

const OFFER_COUPONS: readonly OfferCouponItem[] = [
  {
    id: 'lab',
    titleKey: 'home.offerStrip.labTitle',
    subtitleKey: 'home.offerStrip.labSubtitle',
    BankLogo: KotakBankSvgIcon,
    isLabPromo: true,
  },
  {
    id: 'consult',
    titleKey: 'home.offerStrip.consultTitle',
    subtitleKey: 'home.offerStrip.consultSubtitle',
    BankLogo: HdfcBankSvgIcon,
  },
  {
    id: 'pharmacy',
    titleKey: 'home.offerStrip.pharmacyTitle',
    subtitleKey: 'home.offerStrip.pharmacySubtitle',
    BankLogo: IciciBankSvgIcon,
  },
];

/**
 * Slim borderless coupon-ticket bank offer carousel below Senior Care Plan
 * with semicircular side cutouts, lightweight SVG bank logos, 2-line offer copy, and chevron.
 */
export function OfferStripBanner({
  applied,
  onToggleApply,
}: OfferStripBannerProps) {
  const { t } = useTranslation();
  const { isFestival, themeColors } = useAppTheme();

  return (
    <View
      style={[styles.section, { backgroundColor: themeColors.background }]}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {OFFER_COUPONS.map(coupon => {
          const isAppliedCard = Boolean(coupon.isLabPromo && applied);
          const BankLogoComponent = coupon.BankLogo;

          return (
            <Pressable
              key={coupon.id}
              testID={coupon.isLabPromo ? 'home-offer-apply-btn' : `offer-${coupon.id}`}
              accessibilityRole="button"
              accessibilityState={
                coupon.isLabPromo ? { selected: isAppliedCard } : undefined
              }
              onPress={coupon.isLabPromo ? onToggleApply : undefined}
              style={({ pressed }) => [
                styles.ticketCard,
                !isAppliedCard && {
                  backgroundColor: themeColors.surfaceOffer,
                },
                isAppliedCard && styles.ticketCardApplied,
                pressed && coupon.isLabPromo && styles.pressed,
              ]}
            >
              <View
                pointerEvents="none"
                style={[
                  styles.notchLeft,
                  { backgroundColor: themeColors.background },
                ]}
              />
              <View
                pointerEvents="none"
                style={[
                  styles.notchRight,
                  { backgroundColor: themeColors.background },
                ]}
              />

              <View style={styles.iconTile}>
                <BankLogoComponent size={BANK_TILE_SIZE} />
              </View>

              <View style={styles.copyBlock}>
                <Text numberOfLines={2} style={styles.title}>
                  {t(coupon.titleKey)}
                </Text>
                <Text
                  numberOfLines={1}
                  style={[
                    styles.subtitle,
                    isAppliedCard && styles.subtitleApplied,
                  ]}
                >
                  {isAppliedCard
                    ? t('home.offerStrip.appliedNote')
                    : t(coupon.subtitleKey)}
                </Text>
              </View>

              {isAppliedCard ? (
                <CheckCircle2 size={normalize(18)} color={Colors.success} />
              ) : (
                <ChevronRight
                  size={normalize(16)}
                  color={isFestival ? themeColors.primary : Colors.textMuted}
                />
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
