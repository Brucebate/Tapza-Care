import { useTranslation } from 'react-i18next';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import type { AppLanguage } from '../../../shared/types/navigation';
import { DOCTORS, getDoctorField } from '../../doctors';
import { styles } from './AvailableDoctorsSection.styles';
import type { ServiceSelectionPayload } from './CategoryServicesSection';

const CAROUSEL_DOCTORS = DOCTORS.slice(0, 3);

interface AvailableDoctorsSectionProps {
  searchQuery: string;
  onPressSeeAll: () => void;
  onPressBookDoctor: (doctor: ServiceSelectionPayload) => void;
}

/**
 * Horizontal carousel of 3 available doctors with portraits, fees, next slot, and Book CTA.
 */
export function AvailableDoctorsSection({
  searchQuery,
  onPressSeeAll,
  onPressBookDoctor,
}: AvailableDoctorsSectionProps) {
  const { t, i18n } = useTranslation();
  const lang: AppLanguage = i18n.language === 'hi' ? 'hi' : 'en';
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleDoctors = CAROUSEL_DOCTORS.filter(doc => {
    if (!normalizedQuery) {
      return true;
    }
    const name = getDoctorField(doc.name, lang).toLowerCase();
    const specialty = getDoctorField(doc.specialty, lang).toLowerCase();
    return name.includes(normalizedQuery) || specialty.includes(normalizedQuery);
  });

  const doctorsToRender =
    visibleDoctors.length > 0 ? visibleDoctors : CAROUSEL_DOCTORS;

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>{t('home.doctorsTitle')}</Text>
        <Pressable
          testID="doctors-see-all-btn"
          accessibilityRole="button"
          onPress={onPressSeeAll}
          style={({ pressed }) => [
            styles.seeAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.seeAllText}>{t('home.seeAll')}</Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {doctorsToRender.map(doctor => {
          const name = getDoctorField(doctor.name, lang);
          const specialty = getDoctorField(doctor.specialty, lang);
          const slot = getDoctorField(doctor.slot, lang);
          const languages = getDoctorField(doctor.languages, lang);

          return (
            <View key={doctor.id} style={styles.doctorCard}>
              <View style={styles.cardHeader}>
                <View style={styles.doctorAvatar}>
                  <Image
                    source={doctor.avatar}
                    style={styles.doctorAvatarImage}
                    resizeMode="cover"
                    accessibilityLabel={name}
                  />
                </View>
                <View style={styles.doctorIdentity}>
                  <Text numberOfLines={1} style={styles.doctorName}>
                    {name}
                  </Text>
                  <Text numberOfLines={1} style={styles.doctorSpecialty}>
                    {specialty}
                  </Text>
                </View>
              </View>

              <View style={styles.metaGroup}>
                <Text numberOfLines={1} style={styles.metaFee}>
                  {t('doctorsScreen.feeSlot', { fee: doctor.fee, slot })}
                </Text>
                <Text numberOfLines={1} style={styles.metaLanguages}>
                  {languages}
                </Text>
              </View>

              <Pressable
                testID={`book-doctor-${doctor.id}`}
                accessibilityRole="button"
                onPress={() =>
                  onPressBookDoctor({
                    title: name,
                    subtitle: specialty,
                    category: 'consult',
                    fee: doctor.fee,
                  })
                }
                style={({ pressed }) => [
                  styles.bookButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.bookButtonText}>{t('home.bookCta')}</Text>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
