import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector"; 

import translationEN from "./locales/en.json";
import translationTH from "./locales/th.json";

i18n
  .use(LanguageDetector) 
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: translationEN },
      th: { translation: translationTH },
    },
    fallbackLng: "th", // ถ้าไม่มีภาษา ให้ fallback เป็นไทย
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'], // ✅ ลำดับการตรวจภาษา
      caches: ['localStorage'], // ✅ จำภาษาไว้ใน localStorage
    },
    interpolation: { escapeValue: false },
  });

export default i18n;
