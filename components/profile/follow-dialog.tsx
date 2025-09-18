import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import Image from "next/image"
import { useTranslation } from "react-i18next"
import Link from "next/link"

interface CardProps {
    users: {
        username: string
        profileImage?: string | null
    }[] | null | undefined
    which: "following" | "followers"
}

export function FollowDialog({ users, which }: CardProps) {
    const { t } = useTranslation()

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" className="w-fit">
                    {t(`profile.${which}.title`)}: {users?.length}
                </Button>
            </DialogTrigger>
            <DialogContent className="w-full h-full overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{t(`profile.${which}.title`)}</DialogTitle>
                    <DialogDescription hidden>
                        {t(`profile.${which}.description`)}
                    </DialogDescription>
                </DialogHeader>
                {users?.map((user) => (
                    <Link
                        key={user.username}
                        href={`/profile/${user.username}`}
                    >
                        <Card>
                            <CardContent className="flex items-center gap-4">
                                {user.profileImage ? (
                                    <Image
                                        src={user.profileImage}
                                        alt="no-pic"
                                        width={64}
                                        height={64}
                                        className="object-cover h-10 w-10 rounded-full"
                                    />
                                ) : (
                                    <span>{user.username}</span>
                                )}
                                <span>{user.username}</span>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </DialogContent>
        </Dialog>
    )
}
