"use server"
import { PasswordReset } from "@/components/password-reset"
import { Loader2 } from "lucide-react"
import { redirect } from "next/navigation"
import { Suspense } from "react"

export default async function Page({ searchParams }: { searchParams: Promise<{ token: string }> }) {

    const token = await searchParams

    if (!token.token) redirect('/')

    return (
        <Suspense fallback={<Loader2 className="animate-spin" />}>
            <div className="w-full h-screen m-auto flex items-center justify-center">
                <PasswordReset token={token.token} />
            </div>
        </Suspense>
    )
}
