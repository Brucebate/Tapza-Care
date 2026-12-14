import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowLeft, Search, X } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  Image,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isPromoApplied } from '../../../shared/storage/careData';
import { getPatientName } from '../../../shared/storage/mmkv';
import type {
  AppLanguage,
  RootStackParamList,
} from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import type { ServiceSelectionPayload } from '../../home/components/CategoryServicesSection';
import { QuickBookingSheet } from '../../home/components/QuickBookingSheet';
import { DOCTORS, type DoctorProfile, getDoctorField } from '../data/doctors';
import { styles } from './DoctorsScreen.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Doctors'>;

/**
 * Full 10-doctor directory screen with live search by name, specialty, or clinic
 * and direct booking sheet integration.
 */
export function DoctorsScreen({ navigation }: Props) {
  const { t, i18n } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();
  const bookingSheetRef = useRef<BottomSheetModal>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [bookingDraft, setBookingDraft] =
    useState<ServiceSelectionPayload | null>(null);

  const lang: AppLanguage = i18n.language === 'hi' ? 'hi' : 'en';
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDoctors = DOCTORS.filter(doc => {
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      getDoctorField(doc.name, lang),
      getDoctorField(doc.specialty, lang),
      getDoctorField(doc.clinic, lang),
      getDoctorField(doc.languages, lang),
      doc.name.en,
      doc.specialty.en,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const handleBookDoctor = (doctor: DoctorProfile) => {
    setBookingDraft({
      title: getDoctorField(doctor.name, lang),
      subtitle: getDoctorField(doctor.specialty, lang),
      category: 'consult',
      fee: doctor.fee,
    });
    bookingSheetRef.current?.present();
  };

  const handleBookingConfirmed = () => {
    navigation.goBack();
  };

  const renderDoctor = ({ item }: { item: DoctorProfile }) => {
    const name = getDoctorField(item.name, lang);
    const specialty = getDoctorField(item.specialty, lang);
    const clinic = getDoctorField(item.clinic, lang);
    const slot = getDoctorField(item.slot, lang);
    const languages = getDoctorField(item.languages, lang);

    return (
      <View style={styles.doctorCard}>
        <View style={styles.cardHeader}>
          <Image
            source={item.avatar}
            style={styles.avatar}
            resizeMode="cover"
            accessibilityLabel={name}
          />
          <View style={styles.identityGroup}>
            <Text numberOfLines={1} style={styles.doctorName}>
              {name}
            </Text>
            <Text numberOfLines={1} style={styles.doctorSpecialty}>
              {specialty}
            </Text>
            <Text numberOfLines={1} style={styles.doctorClinic}>
              {clinic}
            </Text>
          </View>
          <View style={styles.expPill}>
            <Text style={styles.expText}>
              {t('doctorsScreen.experienceLabel', {
                years: item.experienceYears,
              })}
            </Text>
          </View>
        </View>

        <View style={styles.metaBlock}>
          <Text style={styles.metaFee}>
            {t('doctorsScreen.feeSlot', { fee: item.fee, slot })}
          </Text>
          <Text style={styles.metaLanguages}>{languages}</Text>
        </View>

        <Pressable
          testID={`doctors-list-book-${item.id}`}
          accessibilityRole="button"
          onPress={() => handleBookDoctor(item)}
          style={({ pressed }) => [styles.bookButton, pressed && styles.pressed]}
        >
          <Text style={styles.bookButtonText}>{t('home.bookCta')}</Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View
        style={[
          styles.topBar,
          { paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.md) },
        ]}
      >
        <View style={styles.headerRow}>
          <Pressable
            testID="doctors-back-btn"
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
            <Text style={styles.title}>{t('doctorsScreen.title')}</Text>
            <Text style={styles.subtitle}>
              {t('doctorsScreen.subtitle', { count: filteredDoctors.length })}
            </Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Search size={normalize(20)} color={Colors.textMuted} />
          <TextInput
            testID="doctors-search-input"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={t('doctorsScreen.searchPlaceholder')}
            placeholderTextColor={Colors.textMuted}
            returnKeyType="search"
            style={styles.searchInput}
          />
          {searchQuery.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('doctorsScreen.clearSearchA11y')}
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <X size={normalize(18)} color={Colors.textMuted} />
            </Pressable>
          ) : null}
        </View>
      </View>

      <FlatList
        data={filteredDoctors}
        keyExtractor={item => item.id}
        renderItem={renderDoctor}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: safeAreaInsets.bottom + normalizeVertical(Spacing.xxl) },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>
              {t('doctorsScreen.emptyTitle')}
            </Text>
            <Text style={styles.emptySubtitle}>
              {t('doctorsScreen.emptySubtitle')}
            </Text>
          </View>
        }
      />

      <QuickBookingSheet
        sheetRef={bookingSheetRef}
        initialService={bookingDraft}
        patientName={getPatientName()}
        promoApplied={isPromoApplied()}
        onConfirmed={handleBookingConfirmed}
      />
    </View>
  );
}
