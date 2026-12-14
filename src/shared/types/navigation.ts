export type AppLanguage = 'en' | 'hi';

export interface PatientProfile {
  patientName: string;
  language: AppLanguage;
  hasCompletedOnboarding: boolean;
}

export type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
};
