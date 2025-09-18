"use server"
import { cookies } from "next/headers"

export async function changeLang(lang: string) {
    const cookieStore = await cookies()
    cookieStore.set("lang", lang, {
        path: "/",
        maxAge: 60 * 60 * 24 * 30
    })
}
