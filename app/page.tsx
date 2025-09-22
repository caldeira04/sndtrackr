"use client"

// import ChangeLang from "../components/ChangeLang";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getTranslation } from "@/lib/i18n/server";
import { version } from "@/lib/utils";

export default function Home() {
    const t = getTranslation();
    return (
        <div className="bg-black text-main min-h-screen flex flex-col">
            {/* Header */}
            <header className="my-10 pt-8 pb-6 px-6 md:px-16">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex flex-col items-start">
                        <h1 className="text-4xl font-bold text-primary">sndtrackr</h1>
                        <p className="text-xl text-gray-400">{t("landing.pronunciation")}</p>
                    </div>
                    {/*<ChangeLang />*/}
                </div>
            </header>

            {/* Hero Section */}
            <section className="flex-grow flex flex-col items-center justify-center px-6 py-16 md:py-24">
                <div className="container mx-auto max-w-4xl">
                    <div className="flex flex-col items-center text-center mb-16">
                        <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                            {t("landing.description")}
                        </h2>
                        <Link
                            href="/register"
                        >
                            <Button className="w-48 h-12" variant="default">
                                {t("landing.getStarted")}
                            </Button>
                        </Link>
                    </div>

                    {/* What is section */}
                    <div className="bg-secondary rounded-xl p-8 mb-16">
                        <h3 className="text-2xl font-semibold mb-4 text-primary">{t('landing.whatIs')}</h3>
                        <p className="text-lg">
                            {t("landing.subdescription")}
                        </p>
                    </div>

                    {/* Features section */}
                    <div className="mb-16">
                        <h3 className="text-2xl font-semibold mb-8 text-primary text-center">{t('landing.features.title')}</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-accent bg-opacity-40 p-6 rounded-lg">
                                <div className="text-3xl mb-3">🎵</div>
                                <p>{t('landing.features.f1')}</p>
                            </div>
                            <div className="bg-accent bg-opacity-40 p-6 rounded-lg">
                                <div className="text-3xl mb-3">📊</div>
                                <p>{t('landing.features.f2')}</p>
                            </div>
                            <div className="bg-accent bg-opacity-40 p-6 rounded-lg">
                                <div className="text-3xl mb-3">🔍</div>
                                <p>{t('landing.features.f3')}</p>
                            </div>
                            <div className="bg-accent bg-opacity-40 p-6 rounded-lg">
                                <div className="text-3xl mb-3">⭐</div>
                                <p>{t('landing.features.f4')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 text-sm text-gray-500 flex flex-col items-center justify-center">
                <div className="mb-2">
                    beta {version} — {" "}
                    <Link href="/" className="text-primary hover:text-accent-hover transition-colors duration-300">
                        sndtrackr.vercel.app
                    </Link>
                </div>
                <p className="text-primary">
                    {t("landing.greet")} <a className="hover:underline" href="https://github.com/caldeira04">caldeira</a>
                </p>
            </footer>
        </div>
    );
}
