import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Moon,
  Sun,
  Sunrise,
} from 'lucide-react-native';
import type { ComponentType } from 'react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StatusBar, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FestiveSparkleSvg } from '../../../assets/svg';
import {
  getPrescriptionAdherence,
  getPrescriptionById,
  type MedicineDose,
  type PrescribedMedicine,
  type ReminderSlot,
  type SavedPrescription,
  subscribePrescriptions,
  togglePrescriptionDose,
} from '../../../shared/storage/careData';
import type { RootStackParamList } from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, IconPalette, Spacing, useAppTheme } from '../../../theme';
import { styles } from './PrescriptionDetailScreen.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'PrescriptionDetail'>;

interface SlotSectionConfig {
  slot: ReminderSlot;
  headerKey:
    | 'prescriptions.morningHeader'
    | 'prescriptions.afternoonHeader'
    | 'prescriptions.nightHeader';
  emptyKey:
    | 'prescriptions.emptyMorning'
    | 'prescriptions.emptyAfternoon'
    | 'prescriptions.emptyNight';
  bgColor: string;
  iconColor: string;
  Icon: ComponentType<{ size?: number; color?: string }>;
}

const SLOT_SECTIONS: readonly SlotSectionConfig[] = [
  {
    slot: 'morning',
    headerKey: 'prescriptions.morningHeader',
    emptyKey: 'prescriptions.emptyMorning',
    bgColor: IconPalette.dealBg,
    iconColor: Colors.warning,
    Icon: Sunrise,
  },
  {
    slot: 'afternoon',
    headerKey: 'prescriptions.afternoonHeader',
    emptyKey: 'prescriptions.emptyAfternoon',
    bgColor: IconPalette.scopeBg,
    iconColor: Colors.primary,
    Icon: Sun,
  },
  {
    slot: 'night',
    headerKey: 'prescriptions.nightHeader',
    emptyKey: 'prescriptions.emptyNight',
    bgColor: IconPalette.vaccineBg,
    iconColor: Colors.primaryDark,
    Icon: Moon,
  },
];

interface ScheduledDoseRow {
  medicine: PrescribedMedicine;
  dose: MedicineDose;
}

/**
 * Prescription detail screen displaying medicines grouped into Morning / Afternoon /
 * Night schedule bands with tap-to-mark-taken persistence in MMKV.
 */
export function PrescriptionDetailScreen({ navigation, route }: Props) {
  const { prescriptionId } = route.params;
  const { t } = useTranslation();
  const { isFestival, themeColors } = useAppTheme();
  const safeAreaInsets = useSafeAreaInsets();

  const [prescription, setPrescription] = useState<
    SavedPrescription | undefined
  >(() => getPrescriptionById(prescriptionId));

  useEffect(() => {
    setPrescription(getPrescriptionById(prescriptionId));
    return subscribePrescriptions(all => {
      setPrescription(all.find(item => item.id === prescriptionId));
    });
  }, [prescriptionId]);

  const handleToggleDose = (medicineId: string, slot: ReminderSlot) => {
    togglePrescriptionDose(prescriptionId, medicineId, slot);
  };

  if (!prescription) {
    return (
      <View
        style={[styles.container, { backgroundColor: themeColors.background }]}
      >
        <StatusBar barStyle="dark-content" />
        <View
          style={[
            styles.topBar,
            {
              paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.md),
              borderBottomColor: themeColors.border,
            },
          ]}
        >
          <View style={styles.headerRow}>
            <Pressable
              testID="rx-detail-back-btn"
              accessibilityRole="button"
              accessibilityLabel={t('common.goBack')}
              onPress={() => navigation.goBack()}
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
            >
              <ArrowLeft size={normalize(20)} color={Colors.textPrimary} />
            </Pressable>
            <Text style={styles.title}>{t('prescriptions.notFoundTitle')}</Text>
          </View>
        </View>
      </View>
    );
  }

  const adherence = getPrescriptionAdherence(prescription);
  const progressPercent =
    adherence.total > 0
      ? Math.round((adherence.taken / adherence.total) * 100)
      : 0;
  const allTaken = adherence.total > 0 && adherence.taken === adherence.total;
  const doctorMeta = [
    prescription.doctorName,
    prescription.specialty,
    prescription.issuedDateLabel,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <StatusBar barStyle="dark-content" />

      <View
        style={[
          styles.topBar,
          {
            paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.md),
            borderBottomColor: themeColors.border,
          },
        ]}
      >
        <View style={styles.headerRow}>
          <Pressable
            testID="rx-detail-back-btn"
            accessibilityRole="button"
            accessibilityLabel={t('common.goBack')}
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressed,
            ]}
          >
            <ArrowLeft size={normalize(20)} color={Colors.textPrimary} />
          </Pressable>

          <View style={styles.titleGroup}>
            <Text numberOfLines={1} style={styles.title}>
              {prescription.title}
            </Text>
            <Text numberOfLines={1} style={styles.subtitle}>
              {doctorMeta}
            </Text>
          </View>
          {isFestival ? <FestiveSparkleSvg size={normalize(20)} /> : null}
        </View>

        <View
          style={[
            styles.adherenceBanner,
            {
              backgroundColor: themeColors.surfaceMint,
              borderColor: themeColors.border,
            },
          ]}
        >
          <View style={styles.adherenceRow}>
            <Text style={styles.adherenceLabel}>
              {t('prescriptions.detailTitle')}
            </Text>
            <Text testID="rx-detail-adherence" style={styles.adherenceMeta}>
              {t('prescriptions.adherenceCount', {
                taken: adherence.taken,
                total: adherence.total,
              })}
            </Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { backgroundColor: themeColors.primary },
                allTaken && styles.progressFillComplete,
                { width: `${progressPercent}%` },
              ]}
            />
          </View>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: safeAreaInsets.bottom + normalizeVertical(Spacing.xxl) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {SLOT_SECTIONS.map(section => {
          const IconComponent = section.Icon;
          const entries: ScheduledDoseRow[] = [];

          for (const med of prescription.medicines) {
            const matchingDose = med.doses.find(d => d.slot === section.slot);
            if (matchingDose) {
              entries.push({ medicine: med, dose: matchingDose });
            }
          }

          return (
            <View
              key={section.slot}
              testID={`rx-slot-section-${section.slot}`}
              style={styles.slotSection}
            >
              <View style={styles.slotHeaderRow}>
                <View
                  style={[
                    styles.slotIconBox,
                    { backgroundColor: section.bgColor },
                  ]}
                >
                  <IconComponent
                    size={normalize(18)}
                    color={section.iconColor}
                  />
                </View>
                <Text style={styles.slotHeaderTitle}>
                  {t(section.headerKey)}
                </Text>
              </View>

              {entries.length === 0 ? (
                <View style={styles.emptySlotBox}>
                  <Text style={styles.emptySlotText}>
                    {t(section.emptyKey)}
                  </Text>
                </View>
              ) : (
                entries.map(({ medicine, dose }) => (
                  <Pressable
                    key={`${medicine.id}-${dose.slot}`}
                    testID={`dose-toggle-${prescription.id}-${medicine.id}-${dose.slot}`}
                    accessibilityRole="button"
                    accessibilityState={{ checked: dose.takenToday }}
                    onPress={() => handleToggleDose(medicine.id, dose.slot)}
                    style={({ pressed }) => [
                      styles.doseCard,
                      !dose.takenToday && { borderColor: themeColors.border },
                      dose.takenToday && styles.doseCardTaken,
                      pressed && styles.pressed,
                    ]}
                  >
                    {dose.takenToday ? (
                      <CheckCircle2
                        size={normalize(24)}
                        color={Colors.success}
                      />
                    ) : (
                      <Circle
                        size={normalize(24)}
                        color={Colors.textSecondary}
                      />
                    )}

                    <View style={styles.doseInfo}>
                      <View style={styles.doseTitleRow}>
                        <Text style={styles.doseName}>{medicine.name}</Text>
                        <View
                          style={[
                            styles.dosagePill,
                            { backgroundColor: themeColors.surfaceMint },
                          ]}
                        >
                          <Text
                            style={[
                              styles.dosageText,
                              { color: themeColors.primaryDark },
                            ]}
                          >
                            {medicine.dosage}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.doseInstruction}>
                        {dose.instruction}
                      </Text>
                      <Text
                        style={
                          dose.takenToday
                            ? styles.doseStatusTaken
                            : styles.doseStatusPending
                        }
                      >
                        {dose.takenToday && dose.takenAtLabel
                          ? t('prescriptions.takenAtTime', {
                              time: dose.takenAtLabel,
                            })
                          : t('prescriptions.tapToMarkTaken')}
                      </Text>
                    </View>
                  </Pressable>
                ))
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
