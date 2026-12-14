import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getAppLanguage, setAppLanguage } from '../storage/mmkv';
import type { AppLanguage } from '../types/navigation';
import { en } from './locales/en';
import { hi } from './locales/hi';

const resources = {
  en: { translation: en },
  hi: { translation: hi },
} as const;

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: getAppLanguage(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });
} else {
  // Keep translation bundles up to date during Fast Refresh / HMR.
  i18n.addResourceBundle('en', 'translation', en, true, true);
  i18n.addResourceBundle('hi', 'translation', hi, true, true);
}

export async function changeAppLanguage(language: AppLanguage): Promise<void> {
  setAppLanguage(language);
  await i18n.changeLanguage(language);
}

export default i18n;
