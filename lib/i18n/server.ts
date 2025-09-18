import i18next, { InitOptions } from "i18next"
import resourcesToBackend from "i18next-resources-to-backend"

const initOptions: InitOptions = {
    fallbackLng: "en",
    supportedLngs: ["en", "pt"],
    defaultNS: "common",
    ns: ["common", "feed", "login"],
    interpolation: { escapeValue: false }
}

i18next
    .use(resourcesToBackend((lng: string, ns: string) =>
        import(`../locales/${lng}/${ns}.json`)
    ))

if (!i18next.isInitialized) {
    await i18next.init(initOptions)
}

export function getTranslation(ns: string[] = ["common"], lng?: string) {
    const t = i18next.getFixedT(lng ?? "en", ns)
    return t
}

