import i18n, { InitOptions } from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import i18next from "i18next";

const initOptions: InitOptions = {
    fallbackLng: "en",
    supportedLngs: ["en", "pt", "de"],
    defaultNS: "common",
    ns: ["common"],
    interpolation: { escapeValue: false }
}

i18next
    .use(LanguageDetector)
    .use(initReactI18next)
    .use(resourcesToBackend((lng: string, ns: string) =>
        import(`./locales/${lng}/${ns}.json`)
    ))

if (!i18next.isInitialized) {
    i18next.init(initOptions);
}

export default i18next;
