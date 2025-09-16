"use server"

import { PrismaClient } from "@/generated/prisma"

const prisma = new PrismaClient()

export async function toggleFollow(followerId: string, followingId: string) {

    if (followerId === followingId) {
        throw new Error("you can't follow yourself")
    }

    const existingFollow = await prisma.follow.findFirst({
        where: {
            User_Follow_followerIdToUser: {
            }
        }
    })

    if (existingFollow) {
        await prisma.follow.delete({
            where: {
                followerId_followingId: {
                    followerId: Number(followerId),
                    followingId: Number(followingId)
                }
            }
        })
        return { status: "unfollowed" }
    } else {
        await prisma.follow.create({
            data: {
                followerId: Number(followerId),
                followingId: Number(followingId)
            }
        })
        return { status: "followed" }
    }

}
