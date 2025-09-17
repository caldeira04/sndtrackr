"use server"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { PrismaClient } from "@/generated/prisma"

const prisma = new PrismaClient()

export default async function FollowButton({
    isFollowing,
    followerId,
    followingId
}: {
    isFollowing: boolean,
    followerId: string,
    followingId: string
}) {

    async function handleFollow() {
        if (isFollowing) {
            toast("unfollowed")
        } else {
            toast("followed")

            if (!followerId) {
                toast("you need to be logged in to follow someone")
            }

            if (followerId === followingId) {
                toast("you can't follow yourself")
            }

            try {
                await prisma.follow.create({
                    data: {
                        followerId: Number(followerId),
                        followingId: Number(followingId)
                    }
                })
            } catch (e) {
                toast("error following")
                console.error(e)
            }

        }
    }

    return (
        <Button
            variant={isFollowing ? "destructive" : "outline"}
        >
            {isFollowing ? "unfollow" : "follow"}
        </Button>
    )
}
