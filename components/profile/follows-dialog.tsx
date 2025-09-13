import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog"
import { Button } from "../ui/button"
import { Card } from "../ui/card"
import Image from "next/image"

interface CardProps {
    users: {
        username: string
        profileImage: string

    }[]
}

export function FollowingDialog({ users }: CardProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" className="w-full">
                    following: {users.length}
                </Button>
            </DialogTrigger>
            <DialogContent className="w-full">
                <DialogHeader>
                    <DialogTitle>Following</DialogTitle>
                    <DialogDescription hidden>
                        Following is a list of users that you follow.
                    </DialogDescription>
                </DialogHeader>
                {users.map((user) => (
                    <Card
                        key={user.username}
                        className="flex gap-2"
                    >
                        <Image
                            src={user.profileImage}
                            alt={user.username}
                            width={64}
                            height={64}
                            className="object-cover h-10 w-10 rounded-full"
                        />
                        <span>{user.username}</span>
                    </Card>

                ))}
                <DialogFooter className="flex w-full items-center justify-between">
                    <DialogClose asChild>
                        <Button variant="secondary">close</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
