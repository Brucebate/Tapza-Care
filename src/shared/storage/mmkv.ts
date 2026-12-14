import { createMMKV } from 'react-native-mmkv';
import type { AppLanguage, PatientProfile } from '../types/navigation';

const STORAGE_ID = 'tapza-care-storage';

const StorageKeys = {
  patientName: 'tapza.patientName',
  language: 'tapza.language',
  hasCompletedOnboarding: 'tapza.hasCompletedOnboarding',
} as const;

export const storage = createMMKV({ id: STORAGE_ID });

export function isSupportedLanguage(
  value: string | undefined,
): value is AppLanguage {
  return value === 'en' || value === 'hi';
}

export function getAppLanguage(): AppLanguage {
  const saved = storage.getString(StorageKeys.language);
  return isSupportedLanguage(saved) ? saved : 'en';
}

export function setAppLanguage(language: AppLanguage): void {
  storage.set(StorageKeys.language, language);
}

export function getPatientName(): string {
  return storage.getString(StorageKeys.patientName) ?? '';
}

export function setPatientName(name: string): void {
  storage.set(StorageKeys.patientName, name.trim());
}

export function hasCompletedOnboarding(): boolean {
  return storage.getBoolean(StorageKeys.hasCompletedOnboarding) ?? false;
}

export function getPatientProfile(): PatientProfile {
  return {
    patientName: getPatientName(),
    language: getAppLanguage(),
    hasCompletedOnboarding: hasCompletedOnboarding(),
  };
}

export function saveOnboardingProfile(input: {
  patientName: string;
  language: AppLanguage;
}): PatientProfile {
  const trimmedName = input.patientName.trim();
  storage.set(StorageKeys.patientName, trimmedName);
  storage.set(StorageKeys.language, input.language);
  storage.set(StorageKeys.hasCompletedOnboarding, true);

  return {
    patientName: trimmedName,
    language: input.language,
    hasCompletedOnboarding: true,
  };
}

export function resetOnboarding(): void {
  storage.remove(StorageKeys.patientName);
  storage.remove(StorageKeys.hasCompletedOnboarding);
}
