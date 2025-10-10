import type { Metadata } from "next";
import { Inter } from "next/font/google"
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { getTranslation } from "@/lib/i18n/server";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ["latin"] });
const t = getTranslation();

export const metadata: Metadata = {
    title: "sndtrackr",
    description: t("description"),
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1465572522565307"
                    crossOrigin="anonymous"></script>
            </head>
            <body
                className={`${inter.className} antialiased`}
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                >
                    <Toaster />
                    {children}
                    <SpeedInsights />
                    <Analytics />
                </ThemeProvider>

            </body>
        </html >
    );
}
