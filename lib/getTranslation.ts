import { headers } from "next/headers";
import i18next from "./i18n";
import resourcesToBackend from "i18next-resources-to-backend";

export async function getTranslation(ns: string[] = ["translation"]) {
    const lang = (await headers()).get("x-lang")?.toString() || "en"

    const i18nInstance = i18next.createInstance()
    await i18nInstance
        .use(resourcesToBackend((lng: string, ns: string) =>
            import(`./locales/${lng}/${ns}.json`)
        ))
        .init({
            lng: lang,
            fallbackLng: "en",
            supportedLngs: ["en", "pt", "de"],
            defaultNS: "common",
            ns,
        })

    return i18nInstance.getFixedT(lang)
}
