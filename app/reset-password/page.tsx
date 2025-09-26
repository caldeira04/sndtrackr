"use client"
import { PasswordReset } from "@/components/password-reset"
import { redirect, useSearchParams } from "next/navigation"

export default function Page() {
    const searchParams = useSearchParams()
    const token = searchParams.get("token")

    // if (!token) redirect("/")

    return (
        <div className="w-full h-screen m-auto flex items-center justify-center">
            <PasswordReset
                token={token ?? "a"}
            />
        </div>
    )
}
