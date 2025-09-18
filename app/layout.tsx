import type { Metadata } from "next";
import { Inter } from "next/font/google"
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { getTranslation } from "@/lib/i18n/server";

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
            <body
                className={`${inter.className} antialiased`}
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                >
                    <Toaster />
                    {children}
                </ThemeProvider>
            </body>
        </html >
    );
}
