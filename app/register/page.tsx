"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { LoginDialog, RegisterDialog } from "@/components/account-dialog";
import Link from "next/link";
import { getTranslation } from "@/lib/i18n/server";

export default function Register() {
    const t = getTranslation();

    return (
        <div className="bg-black text-main w-full h-screen flex flex-col">
            <Card className="max-w-lg w-full m-auto self-center border-2 items-center justify-center">
                <CardHeader className="flex pt-4 flex-col gap-4 items-center w-full justify-center">
                    <Link href="/">
                        <CardTitle className="font-bold text-3xl">sndtrackr</CardTitle>
                    </Link>
                    <CardDescription className="text-gray-400 align-center text-lg">{t('landing.description')}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col w-full items-center">
                    <RegisterDialog />
                    <div className="pt-2 flex flex-col items-center justify-center gap-1">
                        <span className="text-gray-400">{t('login.prompt')}</span>
                        <LoginDialog />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
