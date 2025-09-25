import { getSession } from "@/app/actions/session"
import { Button } from "@/components/ui/button"
import { getTranslation } from "@/lib/i18n/server"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { adminGetUsers } from "../actions/users"
import { toast } from "sonner"
import DeleteUserButton from "@/components/delete-user"

export default async function Page() {
    const t = getTranslation()
    const cookie = await getSession()

    if (cookie?.role !== "admin") {
        redirect('/')
    }

    const users = await adminGetUsers()

    if (!users.success) {
        toast.error(JSON.stringify(users.errors, null, 2))
        return <div>error fetching users</div>
    }

    return (
        <div className="m-auto w-full h-full flex flex-col items-center justify-center gap-4 p-4">
            <div className="flex items-center w-full">
                <Button variant="link" asChild className="self-start">
                    <Link href="/profile" className="flex items-center gap-2">
                        <ArrowLeft className="text-primary" />
                        <span className="text-primary">go back to profile</span>
                    </Link>
                </Button>
                <h1 className="text-primary align-middle self-center text-4xl font-bold">admin panel</h1>
            </div>
            <h2>total users: {users.data.length}</h2>
            <Table>
                <TableCaption>users</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>username</TableHead>
                        <TableHead>email</TableHead>
                        <TableHead>role</TableHead>
                        <TableHead>created at</TableHead>
                        <TableHead>posts</TableHead>
                        <TableHead>actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.data.map((user) => (
                        <TableRow key={user.id}>
                            <TableCell>
                                <Link href={`/profile/${user.username}`}>
                                    {user.username}
                                </Link>
                            </TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.role}</TableCell>
                            <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                            <TableCell>{user._count.posts}</TableCell>
                            <TableCell className="flex gap-2 items-center">
                                <DeleteUserButton
                                    userId={user.id}
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
