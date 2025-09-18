"use server"

import { PrismaClient } from "@prisma/client"
import { getTranslation } from "@/lib/i18n/server"

const prisma = new PrismaClient()
const t = getTranslation()

export async function toggleFollow(followerId: string, followingId: string) {
    if (!followerId) throw new Error(t('follows.error.session'))

    if (followerId === followingId) {
        throw new Error(t('follows.error.followYourself'))
    }

    const existingFollow = await prisma.follow.findUnique({
        where: {
            followerId_followingId: {
                followerId,
                followingId
            }
        }
    })

    if (existingFollow) {
        await prisma.follow.delete({
            where: {
                id: existingFollow.id
            }
        })
        return {
            status: t('follows.status.unfollowed'),
            success: true
        }

    } else {
        await prisma.follow.create({
            data: {
                followerId,
                followingId
            }
        })
        const existingNotification = await prisma.notification.findFirst({
            where: {
                fromUserId: followerId,
                userId: followingId,
                type: "follow"
            }
        })

        if (!existingNotification) {
            await prisma.notification.create({
                data: {
                    fromUserId: followerId,
                    userId: followingId,
                    type: "follow",
                    message: "followed you"
                }
            })
        }

        return {
            status: t('follows.status.followed'),
            success: true
        }
    }
}
