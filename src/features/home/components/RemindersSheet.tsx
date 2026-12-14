import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react-native';
import { type RefObject, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  addReminder,
  getPrescriptions,
  getReminders,
  type MedicineReminder,
  type ReminderSlot,
  removeReminder,
  type SavedPrescription,
  subscribePrescriptions,
  togglePrescriptionDose,
  toggleReminderTaken,
} from '../../../shared/storage/careData';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import {
  sheetBackgroundStyle,
  sheetHandleIndicatorStyle,
  styles,
} from './HomeSheets.styles';

interface RemindersSheetProps {
  sheetRef: RefObject<BottomSheetModal | null>;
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
 * Bottom sheet for checking off synced prescription doses (Morning / Afternoon / Night)
 * alongside custom daily MMKV medicine reminders.
 */
export function RemindersSheet({ sheetRef }: RemindersSheetProps) {
  const { t } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const snapPoints = useMemo(() => ['70%', '92%'], []);

  const [reminders, setReminders] = useState<MedicineReminder[]>(() =>
    getReminders(),
  );
  const [prescriptions, setPrescriptions] = useState<SavedPrescription[]>(() =>
    getPrescriptions(),
  );
  const [medicineName, setMedicineName] = useState('');
  const [slot, setSlot] = useState<ReminderSlot>('morning');

  useEffect(() => {
    return subscribePrescriptions(next => {
      setPrescriptions(next);
    });
  }, []);

  const slots: readonly { key: ReminderSlot; label: string }[] = [
    { key: 'morning', label: t('home.sheets.slotsShort.morning') },
    { key: 'afternoon', label: t('home.sheets.slotsShort.afternoon') },
    { key: 'night', label: t('home.sheets.slotsShort.night') },
  ];

  const prescriptionDoses = useMemo(() => {
    const order: Record<ReminderSlot, number> = {
      morning: 0,
      afternoon: 1,
      night: 2,
    };
    const items: {
      key: string;
      prescriptionId: string;
      medicineId: string;
      medicineName: string;
      dosage: string;
      rxTitle: string;
      slot: ReminderSlot;
      takenToday: boolean;
      takenAtLabel?: string;
    }[] = [];

    for (const rx of prescriptions) {
      for (const med of rx.medicines) {
        for (const dose of med.doses) {
          items.push({
            key: `${rx.id}-${med.id}-${dose.slot}`,
            prescriptionId: rx.id,
            medicineId: med.id,
            medicineName: med.name,
            dosage: med.dosage,
            rxTitle: rx.title,
            slot: dose.slot,
            takenToday: dose.takenToday,
            takenAtLabel: dose.takenAtLabel,
          });
        }
      }
    }

    return items.sort((a, b) => order[a.slot] - order[b.slot]);
  }, [prescriptions]);

  const handleToggle = (id: string) => {
    setReminders(toggleReminderTaken(id));
  };

  const handleToggleRxDose = (
    prescriptionId: string,
    medicineId: string,
    doseSlot: ReminderSlot,
  ) => {
    setPrescriptions(togglePrescriptionDose(prescriptionId, medicineId, doseSlot));
  };

  const handleDelete = (id: string) => {
    setReminders(removeReminder(id));
  };

  const handleAdd = () => {
    const trimmed = medicineName.trim();
    if (!trimmed) {
      return;
    }
    setReminders(addReminder({ medicineName: trimmed, slot }));
    setMedicineName('');
  };

  return (
    <BottomSheetModal
      ref={sheetRef}
      index={0}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      keyboardBehavior="extend"
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      onChange={index => {
        if (index >= 0) {
          setReminders(getReminders());
          setPrescriptions(getPrescriptions());
        }
      }}
      backdropComponent={renderBackdrop}
      backgroundStyle={sheetBackgroundStyle}
      handleIndicatorStyle={sheetHandleIndicatorStyle}
    >
      <BottomSheetScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: safeAreaInsets.bottom + normalizeVertical(Spacing.lg) },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t('home.sheets.remindersTitle')}</Text>
          <Text style={styles.subtitle}>
            {t('home.sheets.remindersSubtitle')}
          </Text>
        </View>

        {prescriptionDoses.length > 0 ? (
          <>
            <Text style={styles.fieldLabel}>
              {t('prescriptions.syncedFromRx')}
            </Text>
            <View style={styles.listContent}>
              {prescriptionDoses.map(item => (
                <Pressable
                  key={item.key}
                  testID={`sheet-dose-${item.key}`}
                  accessibilityRole="button"
                  onPress={() =>
                    handleToggleRxDose(
                      item.prescriptionId,
                      item.medicineId,
                      item.slot,
                    )
                  }
                  style={[
                    styles.rowCard,
                    item.takenToday && styles.rowCardActive,
                  ]}
                >
                  {item.takenToday ? (
                    <CheckCircle2
                      size={normalize(22)}
                      color={Colors.success}
                    />
                  ) : (
                    <Circle
                      size={normalize(22)}
                      color={Colors.textSecondary}
                    />
                  )}

                  <View style={styles.rowInfo}>
                    <Text style={styles.rowTitle}>
                      {`${item.medicineName} · ${item.dosage}`}
                    </Text>
                    <Text
                      style={[
                        styles.rowMeta,
                        item.takenToday && styles.rowMetaSuccess,
                      ]}
                    >
                      {`${t(`home.sheets.slotsShort.${item.slot}`)} · ${item.rxTitle} · ${
                        item.takenToday && item.takenAtLabel
                          ? t('home.sheets.takenBadge', {
                              time: item.takenAtLabel,
                            })
                          : t('home.sheets.markTaken')
                      }`}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </>
        ) : null}

        <Text style={styles.fieldLabel}>
          {t('prescriptions.customReminders')}
        </Text>
        <View style={styles.listContent}>
          {reminders.map(item => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              onPress={() => handleToggle(item.id)}
              style={[styles.rowCard, item.takenToday && styles.rowCardActive]}
            >
              {item.takenToday ? (
                <CheckCircle2 size={normalize(22)} color={Colors.success} />
              ) : (
                <Circle size={normalize(22)} color={Colors.textSecondary} />
              )}

              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>{item.medicineName}</Text>
                <Text
                  style={[
                    styles.rowMeta,
                    item.takenToday && styles.rowMetaSuccess,
                  ]}
                >
                  {`${t(`home.sheets.slotsShort.${item.slot}`)} · ${
                    item.takenToday && item.lastTakenLabel
                      ? t('home.sheets.takenBadge', {
                          time: item.lastTakenLabel,
                        })
                      : t('home.sheets.markTaken')
                  }`}
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => handleDelete(item.id)}
                style={styles.iconAction}
              >
                <Trash2 size={normalize(18)} color={Colors.textSecondary} />
              </Pressable>
            </Pressable>
          ))}
        </View>

        <View style={styles.pillsRow}>
          {slots.map(item => {
            const isActive = slot === item.key;
            return (
              <Pressable
                key={item.key}
                accessibilityRole="button"
                onPress={() => setSlot(item.key)}
                style={[styles.pill, isActive && styles.pillActive]}
              >
                <Text
                  style={[styles.pillText, isActive && styles.pillTextActive]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.inputRow}>
          <BottomSheetTextInput
            value={medicineName}
            onChangeText={setMedicineName}
            placeholder={t('home.sheets.medicinePlaceholder')}
            placeholderTextColor={Colors.textSecondary}
            onSubmitEditing={handleAdd}
            style={styles.textInput}
          />
          <Pressable
            accessibilityRole="button"
            onPress={handleAdd}
            style={({ pressed }) => [
              styles.inlineButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.inlineButtonText}>
              {t('home.sheets.addReminderCta')}
            </Text>
          </Pressable>
        </View>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}
