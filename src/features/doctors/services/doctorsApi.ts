import type { ImageSourcePropType } from 'react-native';
import { mockRequest } from '../../../shared/services/mockBackend';
import { type Doctor, MockHttpError } from '../../../shared/types/api';
import { DOCTORS, type DoctorProfile } from '../data/doctors';

const LOCAL_DOCTOR_AVATARS: Record<string, ImageSourcePropType> = {
  'local://doctor_1': require('../../../assets/images/doctors/doctor_1.jpg'),
  'local://doctor_2': require('../../../assets/images/doctors/doctor_2.jpg'),
  'local://doctor_3': require('../../../assets/images/doctors/doctor_3.jpg'),
  'local://doctor_4': require('../../../assets/images/doctors/doctor_4.jpg'),
  'local://doctor_5': require('../../../assets/images/doctors/doctor_5.jpg'),
};

function resolveDoctorAvatar(
  photoUrl: string,
  fallbackAvatar: ImageSourcePropType,
): ImageSourcePropType {
  if (LOCAL_DOCTOR_AVATARS[photoUrl]) {
    return LOCAL_DOCTOR_AVATARS[photoUrl];
  }
  if (photoUrl.startsWith('http://') || photoUrl.startsWith('https://')) {
    return { uri: photoUrl };
  }
  return fallbackAvatar;
}

function mapServerDoctorToProfile(serverDoctor: Doctor): DoctorProfile {
  const existing = DOCTORS.find(doc => doc.id === serverDoctor.id);
  const fallbackAvatar =
    existing?.avatar ?? LOCAL_DOCTOR_AVATARS['local://doctor_1'];

  return {
    id: serverDoctor.id,
    name: {
      en: serverDoctor.name,
      hi: existing?.name.hi ?? serverDoctor.name,
    },
    specialty: {
      en: serverDoctor.specialty,
      hi: existing?.specialty.hi ?? serverDoctor.specialty,
    },
    slot: existing?.slot ?? {
      en: 'Today 10:30 AM',
      hi: 'आज सुबह 10:30',
    },
    languages: {
      en: serverDoctor.languages.join(', '),
      hi: existing?.languages.hi ?? serverDoctor.languages.join(', '),
    },
    clinic: existing?.clinic ?? {
      en: 'Tapza Care Clinic, Hyderabad',
      hi: 'तपज़ा केयर क्लिनिक, हैदराबाद',
    },
    fee: serverDoctor.feeInr,
    experienceYears: existing?.experienceYears ?? 8,
    avatar: resolveDoctorAvatar(serverDoctor.photoUrl, fallbackAvatar),
  };
}

/**
 * Fetches `GET /doctors` via the canonical mock backend (`Doctor[]`) and adapts
 * items into localized `DoctorProfile` view models while honoring latency/failure/empty switches.
 */
export async function fetchDoctors(): Promise<readonly DoctorProfile[]> {
  try {
    const response = await mockRequest<Doctor[]>('GET', '/doctors');
    return response.data.map(mapServerDoctorToProfile);
  } catch (error) {
    if (error instanceof MockHttpError) {
      throw new Error(error.code);
    }
    throw error;
  }
}
