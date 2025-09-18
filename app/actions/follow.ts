"use server"

import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function toggleFollow(followerId: string, followingId: string) {
    if (!followerId) throw new Error("you must be logged in to follow")

    if (followerId === followingId) {
        throw new Error("you can't follow yourself")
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
            status: "unfollowed",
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
            status: "followed",
            success: true
        }
    }
}
