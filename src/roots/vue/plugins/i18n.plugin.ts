import { createI18n } from 'vue-i18n';
import enDictionary from '../../../locals/en.dictionary';
import faDictionary from '../../../locals/fa.dictionary';

export const i18n = createI18n({
  locale: 'en',
  fallbackLocale: 'en',
  messages: { en: enDictionary, fa: faDictionary },
});
