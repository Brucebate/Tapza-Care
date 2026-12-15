import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  NavigationContext,
  useFocusEffect,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronRight, ClipboardPlus, Plus, Trash2 } from 'lucide-react-native';
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DiyaSvgIcon } from '../../../assets/svg';
import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import {
  addPrescription,
  getAllPrescriptionsAdherence,
  getPrescriptionAdherence,
  getPrescriptions,
  type ReminderSlot,
  removePrescription,
  type SavedPrescription,
  subscribePrescriptions,
} from '../../../shared/storage/careData';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing, useAppTheme } from '../../../theme';
import {
  sheetBackgroundStyle,
  sheetHandleIndicatorStyle,
  styles as sheetStyles,
} from '../../home/components/HomeSheets.styles';
import { styles } from './PrescriptionsScreen.styles';
import { fetchPrescriptions } from '../services/prescriptionsApi';

type Props = Partial<BottomTabScreenProps<MainTabParamList, 'Prescriptions'>>;

const ALL_SLOTS: readonly ReminderSlot[] = ['morning', 'afternoon', 'night'];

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
 * Prescriptions tab screen displaying MMKV prescriptions, daily adherence summary,
 * navigation to each prescription's Morning/Afternoon/Night detail schedule, and Add Rx modal.
 */
export function PrescriptionsScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { isFestival, themeColors } = useAppTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const contextNavigation = useContext(NavigationContext);
  const sheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ['70%', '90%'], []);

  const [prescriptions, setPrescriptions] = useState<SavedPrescription[]>(() =>
    getPrescriptions(),
  );
  const [title, setTitle] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [medicineLabel, setMedicineLabel] = useState('');
  const [scheduleNote, setScheduleNote] = useState('');
  const [selectedSlots, setSelectedSlots] = useState<ReminderSlot[]>([
    'morning',
  ]);

  useEffect(() => {
    setPrescriptions(getPrescriptions());
    let active = true;
    fetchPrescriptions()
      .then(synced => {
        if (active) {
          setPrescriptions(synced);
        }
      })
      .catch(() => {
        // Keep MMKV-cached prescriptions available if GET /prescriptions fails
      });
    const unsubscribe = subscribePrescriptions(next => {
      setPrescriptions(next);
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      setPrescriptions(getPrescriptions());
    }, []),
  );

  const totalAdherence = getAllPrescriptionsAdherence();
  const adherencePercent =
    totalAdherence.total > 0
      ? Math.round((totalAdherence.taken / totalAdherence.total) * 100)
      : 0;
  const allComplete =
    totalAdherence.total > 0 && totalAdherence.taken === totalAdherence.total;

  const handleToggleSlot = (slot: ReminderSlot) => {
    setSelectedSlots(prev => {
      if (prev.includes(slot)) {
        return prev.length > 1 ? prev.filter(s => s !== slot) : prev;
      }
      return ALL_SLOTS.filter(s => s === slot || prev.includes(s));
    });
  };

  const handleOpenPrescription = (prescriptionId: string) => {
    const activeNav = navigation ?? contextNavigation;
    const rootNav =
      activeNav?.getParent<NativeStackNavigationProp<RootStackParamList>>();
    if (rootNav) {
      rootNav.navigate('PrescriptionDetail', { prescriptionId });
      return;
    }
    (activeNav as NativeStackNavigationProp<RootStackParamList> | undefined)?.navigate(
      'PrescriptionDetail',
      { prescriptionId },
    );
  };

  const handleSave = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }
    const medText = medicineLabel.trim() || trimmedTitle;
    const noteText =
      scheduleNote.trim() || t('home.sheets.slotsShort.morning');
    const slotSummary = selectedSlots
      .map(s => t(`home.sheets.slotsShort.${s}`))
      .join(' · ');

    addPrescription({
      title: trimmedTitle,
      doctorName: doctorName.trim() || t('home.doctors.ananyaName'),
      scheduleNote: slotSummary,
      medicines: [
        {
          id: `med_${Date.now()}`,
          name: medText,
          dosage: '1 dose',
          doses: selectedSlots.map(slot => ({
            slot,
            instruction: noteText,
            takenToday: false,
          })),
        },
      ],
    });

    setTitle('');
    setDoctorName('');
    setMedicineLabel('');
    setScheduleNote('');
    setSelectedSlots(['morning']);
    sheetRef.current?.dismiss();
  };

  const handleRemove = (id: string) => {
    setPrescriptions(removePrescription(id));
  };

  return (
    <View
      testID="prescriptions-screen"
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <ScrollView
        contentContainerStyle={{
          paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.lg),
          paddingBottom: safeAreaInsets.bottom + normalizeVertical(104),
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.border,
              },
            ]}
          >
            {isFestival ? (
              <DiyaSvgIcon
                size={normalize(16)}
                testID="prescriptions-diya-icon"
              />
            ) : (
              <ClipboardPlus
                size={normalize(16)}
                color={themeColors.primary}
              />
            )}
            <Text style={[styles.badgeText, { color: themeColors.primary }]}>
              {t('prescriptions.badge')}
            </Text>
          </View>
          <Text style={styles.title}>{t('prescriptions.title')}</Text>
          <Text style={styles.subtitle}>{t('prescriptions.subtitle')}</Text>
        </View>

        {totalAdherence.total > 0 ? (
          <View
            testID="rx-summary-banner"
            style={[
              styles.summaryCard,
              {
                backgroundColor: themeColors.surfaceMint,
                borderColor: themeColors.border,
              },
            ]}
          >
            <View style={styles.summaryRow}>
              <Text style={styles.summaryTitle}>
                {t('prescriptions.adherenceTitle')}
              </Text>
              <Text style={styles.summaryCount}>
                {t('prescriptions.adherenceCount', {
                  taken: totalAdherence.taken,
                  total: totalAdherence.total,
                })}
              </Text>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: themeColors.primary },
                  allComplete && styles.progressFillComplete,
                  { width: `${adherencePercent}%` },
                ]}
              />
            </View>
          </View>
        ) : null}

        <View style={styles.addWrapper}>
          <PrimaryButton
            label={t('prescriptions.addRxCta')}
            onPress={() => sheetRef.current?.present()}
            rightIcon={<Plus size={normalize(18)} color={Colors.onPrimary} />}
          />
        </View>

        {prescriptions.length === 0 ? (
          <View
            style={[styles.emptyCard, { borderColor: themeColors.border }]}
          >
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: themeColors.surfaceMint },
              ]}
            >
              <ClipboardPlus
                size={normalize(24)}
                color={isFestival ? themeColors.primary : Colors.success}
              />
            </View>
            <Text style={styles.emptyTitle}>
              {t('prescriptions.emptyTitle')}
            </Text>
            <Text style={styles.emptyDescription}>
              {t('prescriptions.emptyDescription')}
            </Text>
          </View>
        ) : (
          <View style={styles.listContent}>
            {prescriptions.map(item => {
              const adherence = getPrescriptionAdherence(item);
              const cardComplete =
                adherence.total > 0 && adherence.taken === adherence.total;
              const activeSlots = ALL_SLOTS.filter(slot =>
                item.medicines.some(med =>
                  med.doses.some(dose => dose.slot === slot),
                ),
              );
              const metaLine = [
                item.doctorName,
                item.specialty,
                item.issuedDateLabel,
              ]
                .filter(Boolean)
                .join(' · ');

              return (
                <Pressable
                  key={item.id}
                  testID={`rx-card-${item.id}`}
                  accessibilityRole="button"
                  onPress={() => handleOpenPrescription(item.id)}
                  style={({ pressed }) => [
                    styles.rxCard,
                    { borderColor: themeColors.border },
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.rxHeader}>
                    <View style={styles.rxTitleBlock}>
                      <Text style={styles.rxTitle}>{item.title}</Text>
                      <Text numberOfLines={1} style={styles.rxDoctor}>
                        {metaLine}
                      </Text>
                    </View>
                    <Pressable
                      testID={`rx-delete-${item.id}`}
                      accessibilityRole="button"
                      accessibilityLabel={t('prescriptions.removeCta')}
                      onPress={() => handleRemove(item.id)}
                      style={({ pressed }) => [
                        styles.deleteIconBtn,
                        pressed && styles.pressed,
                      ]}
                    >
                      <Trash2
                        size={normalize(18)}
                        color={Colors.textSecondary}
                      />
                    </Pressable>
                  </View>

                  <View style={styles.slotTagsRow}>
                    {activeSlots.map(slot => (
                      <View
                        key={slot}
                        style={[
                          styles.slotTag,
                          {
                            backgroundColor: themeColors.surfaceMint,
                            borderColor: themeColors.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.slotTagText,
                            { color: themeColors.primaryDark },
                          ]}
                        >
                          {t(`home.sheets.slotsShort.${slot}`)}
                        </Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.rxFooterRow}>
                    <View style={styles.footerBadges}>
                      <View style={styles.medCountPill}>
                        <Text style={styles.medCountText}>
                          {item.medicines.length === 1
                            ? t('prescriptions.medicineCountSingle')
                            : t('prescriptions.medicineCount', {
                                count: item.medicines.length,
                              })}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.adherencePill,
                          cardComplete && styles.adherencePillComplete,
                        ]}
                      >
                        <Text
                          style={[
                            styles.adherencePillText,
                            cardComplete && styles.adherencePillTextComplete,
                          ]}
                        >
                          {t('prescriptions.dosesBadge', {
                            taken: adherence.taken,
                            total: adherence.total,
                          })}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.openLinkRow}>
                      <Text
                        style={[
                          styles.openLinkText,
                          { color: themeColors.primary },
                        ]}
                      >
                        {t('prescriptions.openScheduleCta')}
                      </Text>
                      <ChevronRight
                        size={normalize(16)}
                        color={themeColors.primary}
                      />
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>

      <BottomSheetModal
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        keyboardBehavior="extend"
        keyboardBlurBehavior="restore"
        android_keyboardInputMode="adjustResize"
        backdropComponent={renderBackdrop}
        backgroundStyle={sheetBackgroundStyle}
        handleIndicatorStyle={sheetHandleIndicatorStyle}
      >
        <BottomSheetScrollView
          contentContainerStyle={[
            sheetStyles.content,
            {
              paddingBottom:
                safeAreaInsets.bottom + normalizeVertical(Spacing.lg),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={sheetStyles.header}>
            <Text style={sheetStyles.title}>
              {t('home.sheets.prescriptionTitle')}
            </Text>
            <Text style={sheetStyles.subtitle}>
              {t('home.sheets.prescriptionSubtitle')}
            </Text>
          </View>

          <BottomSheetTextInput
            value={title}
            onChangeText={setTitle}
            placeholder={t('home.sheets.rxTitlePlaceholder')}
            placeholderTextColor={Colors.textSecondary}
            style={sheetStyles.textInput}
          />
          <BottomSheetTextInput
            value={doctorName}
            onChangeText={setDoctorName}
            placeholder={t('home.sheets.rxDoctorPlaceholder')}
            placeholderTextColor={Colors.textSecondary}
            style={sheetStyles.textInput}
          />
          <BottomSheetTextInput
            value={medicineLabel}
            onChangeText={setMedicineLabel}
            placeholder={t('prescriptions.rxMedicinePlaceholder')}
            placeholderTextColor={Colors.textSecondary}
            style={sheetStyles.textInput}
          />
          <BottomSheetTextInput
            value={scheduleNote}
            onChangeText={setScheduleNote}
            placeholder={t('home.sheets.rxSchedulePlaceholder')}
            placeholderTextColor={Colors.textSecondary}
            style={sheetStyles.textInput}
          />

          <Text style={sheetStyles.fieldLabel}>
            {t('prescriptions.rxSlotsLabel')}
          </Text>
          <View style={sheetStyles.pillsRow}>
            {ALL_SLOTS.map(slotKey => {
              const isActive = selectedSlots.includes(slotKey);
              return (
                <Pressable
                  key={slotKey}
                  accessibilityRole="button"
                  onPress={() => handleToggleSlot(slotKey)}
                  style={[
                    sheetStyles.pill,
                    isActive && [
                      sheetStyles.pillActive,
                      {
                        backgroundColor: themeColors.primary,
                        borderColor: themeColors.primary,
                      },
                    ],
                  ]}
                >
                  <Text
                    style={[
                      sheetStyles.pillText,
                      isActive && sheetStyles.pillTextActive,
                    ]}
                  >
                    {t(`home.sheets.slotsShort.${slotKey}`)}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <PrimaryButton
            label={t('home.sheets.saveRxCta')}
            onPress={handleSave}
          />
        </BottomSheetScrollView>
      </BottomSheetModal>
    </View>
  );
}
