import { redirect } from "next/navigation"
import { getSession } from "@/app/actions/session"

export default async function ProfileRedirect() {
    const session = await getSession()

    if (!session?.username) {
        redirect("/register")
    }

    redirect(`/profile/${session.username}`)
}

