import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en_us from "./locales/en_us.json";
import pt_br from "./locales/pt_br.json";
import de_de from "./locales/de_de.json";
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en-US",
    resources: {
      'en-US': {
        translation: en_us,
      },
      'pt-BR': {
        translation: pt_br,
      },
      'de-DE': {
        translation: de_de,
      },
    },
    interpolation: {
      escapeValue: false, // React already does escaping
    },
  })

export default i18n;
