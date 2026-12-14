import type { NavigatorScreenParams } from '@react-navigation/native';

export type AppLanguage = 'en' | 'hi';

export interface PatientProfile {
  patientName: string;
  language: AppLanguage;
  hasCompletedOnboarding: boolean;
}

export type MainTabParamList = {
  Home: undefined;
  Bookings: undefined;
  Prescriptions: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  Doctors: undefined;
  PrescriptionDetail: { prescriptionId: string };
};
