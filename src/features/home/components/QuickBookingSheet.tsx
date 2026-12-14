import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { Check } from 'lucide-react-native';
import { type RefObject, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import {
  addBooking,
  calculateDiscountedFee,
  PROMO_CODE,
} from '../../../shared/storage/careData';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import type { ServiceSelectionPayload } from './CategoryServicesSection';
import {
  sheetBackgroundStyle,
  sheetHandleIndicatorStyle,
  styles,
} from './HomeSheets.styles';

interface QuickBookingSheetProps {
  sheetRef: RefObject<BottomSheetModal | null>;
  initialService: ServiceSelectionPayload | null;
  patientName: string;
  promoApplied: boolean;
  onConfirmed: () => void;
}

function renderBackdrop(props: BottomSheetBackdropProps) {
  return (
    <BottomSheetBackdrop
      {...props}
      appearsOnIndex={0}
      disappearsOnIndex={-1}
    />
  );
}

/**
 * Bottom sheet for confirming a doctor, lab test, or vaccine booking into MMKV.
 */
export function QuickBookingSheet({
  sheetRef,
  initialService,
  patientName,
  promoApplied,
  onConfirmed,
}: QuickBookingSheetProps) {
  const { t } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const displayName = patientName.trim() || t('home.defaultPatientName');

  const defaultOptions: ServiceSelectionPayload[] = [
    {
      title: t('home.bentoDoctorVisitTitle'),
      subtitle: t('home.bentoDoctorVisitTag'),
      category: 'consult',
      fee: 500,
    },
    {
      title: t('home.categorySpotlight.cbcTitle'),
      subtitle: t('home.categorySpotlight.cbcSubtitle'),
      category: 'labTests',
      fee: 299,
    },
    {
      title: t('home.categorySpotlight.fluTitle'),
      subtitle: t('home.categorySpotlight.fluSubtitle'),
      category: 'vaccine',
      fee: 799,
    },
  ];

  const [selectedService, setSelectedService] =
    useState<ServiceSelectionPayload>(initialService ?? defaultOptions[0]);
  const [selectedSlotKey, setSelectedSlotKey] = useState<
    'morning' | 'evening' | 'tomorrow'
  >('morning');

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    } else {
      setSelectedService({
        title: t('home.bentoDoctorVisitTitle'),
        subtitle: t('home.bentoDoctorVisitTag'),
        category: 'consult',
        fee: 500,
      });
    }
  }, [initialService, t]);

  const slotOptions: readonly {
    key: 'morning' | 'evening' | 'tomorrow';
    label: string;
  }[] = [
    { key: 'morning', label: t('home.sheets.slots.morning') },
    { key: 'evening', label: t('home.sheets.slots.evening') },
    { key: 'tomorrow', label: t('home.sheets.slots.tomorrow') },
  ];

  const finalFee = calculateDiscountedFee(
    selectedService.fee,
    selectedService.category,
    promoApplied,
  );
  const promoWasUsed = finalFee < selectedService.fee;
  const activeSlotLabel =
    slotOptions.find(item => item.key === selectedSlotKey)?.label ??
    slotOptions[0].label;

  const handleConfirm = () => {
    addBooking({
      title: selectedService.title,
      subtitle: selectedService.subtitle,
      category: selectedService.category,
      patientName: displayName,
      slot: activeSlotLabel,
      originalFee: selectedService.fee,
      finalFee,
      promoCodeApplied: promoWasUsed ? PROMO_CODE : undefined,
    });
    sheetRef.current?.dismiss();
    onConfirmed();
  };

  return (
    <BottomSheetModal
      ref={sheetRef}
      enableDynamicSizing
      backdropComponent={renderBackdrop}
      backgroundStyle={sheetBackgroundStyle}
      handleIndicatorStyle={sheetHandleIndicatorStyle}
    >
      <BottomSheetView
        style={[
          styles.content,
          { paddingBottom: safeAreaInsets.bottom + normalizeVertical(Spacing.lg) },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t('home.sheets.bookingTitle')}</Text>
          <Text style={styles.subtitle}>
            {t('home.sheets.bookingSubtitle', { name: displayName })}
          </Text>
        </View>

        {!initialService ? (
          <>
            <Text style={styles.fieldLabel}>
              {t('home.sheets.serviceTypeLabel')}
            </Text>
            <View style={styles.pillsRow}>
              {defaultOptions.map(option => {
                const isActive = selectedService.title === option.title;
                return (
                  <Pressable
                    key={option.title}
                    accessibilityRole="button"
                    onPress={() => setSelectedService(option)}
                    style={[styles.pill, isActive && styles.pillActive]}
                  >
                    <Text
                      style={[
                        styles.pillText,
                        isActive && styles.pillTextActive,
                      ]}
                    >
                      {option.title}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </>
        ) : null}

        <Text style={styles.fieldLabel}>{t('home.sheets.slotLabel')}</Text>
        <View style={styles.pillsRow}>
          {slotOptions.map(slot => {
            const isActive = selectedSlotKey === slot.key;
            return (
              <Pressable
                key={slot.key}
                accessibilityRole="button"
                onPress={() => setSelectedSlotKey(slot.key)}
                style={[styles.pill, isActive && styles.pillActive]}
              >
                <Text
                  style={[styles.pillText, isActive && styles.pillTextActive]}
                >
                  {slot.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.summaryBox}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{selectedService.title}</Text>
            <Text style={styles.summaryValue}>{`₹${finalFee}`}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              {t('home.sheets.patientLabel')}
            </Text>
            <Text style={styles.summaryValue}>{displayName}</Text>
          </View>
          {promoWasUsed ? (
            <View style={styles.promoBadge}>
              <Text style={styles.promoBadgeText}>
                {t('home.sheets.promoAppliedNote')}
              </Text>
            </View>
          ) : null}
        </View>

        <PrimaryButton
          testID="confirm-booking-btn"
          label={t('home.sheets.confirmBookingCta')}
          onPress={handleConfirm}
          rightIcon={<Check size={normalize(18)} color={Colors.onPrimary} />}
        />
      </BottomSheetView>
    </BottomSheetModal>
  );
}
