import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import faDictionary from '@/locals/fa.dictionary.ts';
import enDictionary from '@/locals/en.dictionary.ts';

export const lanuageResources = {
  fa: {
    translation: faDictionary,
  },
  en: {
    translation: enDictionary,
  },
};

i18n.use(initReactI18next).init({
  resources: lanuageResources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
