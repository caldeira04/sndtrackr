"use client"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { PrismaClient } from "@/generated/prisma"

const prisma = new PrismaClient()
export default function FollowButton({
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
                const existingFollow = await prisma.follow.findUnique({
                    where: {
                        User_Follow_followerIdToUser
                    }

                })
            }
        }
    }

    return (
        <Button
            variant={isFollowing ? "destructive" : "outline"}
            onClick={handleFollow}
        >
            {isFollowing ? "unfollow" : "follow"}
        </Button>
    )
}
