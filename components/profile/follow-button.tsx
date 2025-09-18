"use client"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { toggleFollow } from "@/app/actions/follow"
import { useState, useTransition } from "react"
import { getTranslation } from "@/lib/i18n/server"

export default function FollowButton({
    initialIsFollowing,
    followerId,
    followingId
}: {
    initialIsFollowing: boolean,
    followerId: string,
    followingId: string
}) {
    const t = getTranslation()
    const [pending, startTransition] = useTransition()
    const [isFollowing, setIsFollowing] = useState<boolean>(initialIsFollowing)

    function handleFollow() {
        startTransition(async () => {
            try {
                const res = await toggleFollow(followerId, followingId)

                if (res.success) {
                    setIsFollowing((prev) => !prev)
                    toast.success(res.status)
                } else {
                    toast.error("something went wrong")
                }
            } catch (err) {
                console.error(err)
                toast.error(JSON.stringify(err, null, 2))
            }
        })
    }

    return (
        <Button
            onClick={handleFollow}
            disabled={pending}
            variant={isFollowing ? "destructive" : "outline"}
        >
            {isFollowing ? t('profile.follow.follow') : t('profile.follow.unfollow')}
        </Button>
    )
}
