import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import { ClipboardPlus, Plus } from 'lucide-react-native';
import { useCallback, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import {
  addPrescription,
  getPrescriptions,
  removePrescription,
  type SavedPrescription,
} from '../../../shared/storage/careData';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import {
  sheetBackgroundStyle,
  sheetHandleIndicatorStyle,
  styles as sheetStyles,
} from '../../home/components/HomeSheets.styles';
import { styles } from './PrescriptionsScreen.styles';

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
 * Prescriptions tab screen displaying MMKV-saved prescriptions and add modal.
 */
export function PrescriptionsScreen() {
  const { t } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const sheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ['58%', '85%'], []);

  const [prescriptions, setPrescriptions] = useState<SavedPrescription[]>(() =>
    getPrescriptions(),
  );
  const [title, setTitle] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [scheduleNote, setScheduleNote] = useState('');

  useFocusEffect(
    useCallback(() => {
      setPrescriptions(getPrescriptions());
    }, []),
  );

  const handleSave = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }
    setPrescriptions(
      addPrescription({
        title: trimmedTitle,
        doctorName: doctorName.trim() || t('home.doctors.ananyaName'),
        scheduleNote: scheduleNote.trim() || t('home.sheets.slotsShort.morning'),
      }),
    );
    setTitle('');
    setDoctorName('');
    setScheduleNote('');
    sheetRef.current?.dismiss();
  };

  const handleRemove = (id: string) => {
    setPrescriptions(removePrescription(id));
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.lg),
          paddingBottom: safeAreaInsets.bottom + normalizeVertical(104),
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.badge}>
            <ClipboardPlus size={normalize(16)} color={Colors.primary} />
            <Text style={styles.badgeText}>{t('prescriptions.badge')}</Text>
          </View>
          <Text style={styles.title}>{t('prescriptions.title')}</Text>
          <Text style={styles.subtitle}>{t('prescriptions.subtitle')}</Text>
        </View>

        <View style={styles.addWrapper}>
          <PrimaryButton
            label={t('prescriptions.addRxCta')}
            onPress={() => sheetRef.current?.present()}
            rightIcon={<Plus size={normalize(18)} color={Colors.onPrimary} />}
          />
        </View>

        {prescriptions.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.iconCircle}>
              <ClipboardPlus size={normalize(24)} color={Colors.success} />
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
            {prescriptions.map(item => (
              <View key={item.id} style={styles.rxCard}>
                <View style={styles.rxHeader}>
                  <Text style={styles.rxTitle}>{item.title}</Text>
                </View>
                <Text style={styles.rxDoctor}>{item.doctorName}</Text>
                <Text style={styles.rxSchedule}>{item.scheduleNote}</Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => handleRemove(item.id)}
                  style={({ pressed }) => [
                    styles.removeButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.removeButtonText}>
                    {t('prescriptions.removeCta')}
                  </Text>
                </Pressable>
              </View>
            ))}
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
            value={scheduleNote}
            onChangeText={setScheduleNote}
            placeholder={t('home.sheets.rxSchedulePlaceholder')}
            placeholderTextColor={Colors.textSecondary}
            style={sheetStyles.textInput}
          />

          <PrimaryButton
            label={t('home.sheets.saveRxCta')}
            onPress={handleSave}
          />
        </BottomSheetScrollView>
      </BottomSheetModal>
    </View>
  );
}
