"use client"

import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import resourcesToBackend from "i18next-resources-to-backend"

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .use(resourcesToBackend((lng: string, ns: string) =>
        import(`../locales/${lng}/${ns}.json`)
    ))

if (!i18n.isInitialized) {
    i18n.init({
        fallbackLng: "en",
        supportedLngs: ["en", "pt"],
        defaultNS: "common",
        ns: ["common"],
        interpolation: { escapeValue: false }
    })
}

export default i18n

