"use server"

import { PrismaClient } from "@prisma/client"
import { getSession } from "./session"
import { getTranslation } from "@/lib/i18n/server"

const prisma = new PrismaClient()
const t = getTranslation()

export async function getFollowingFeed(cursor?: number, limit = 20) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('feed.error.session')
            }
        }
    }

    const userId = session.userId

    const following = await prisma.follow.findMany({
        where: { followerId: String(userId) },
        select: { followingId: true }
    })

    const ids = following.map((f) => f.followingId)

    const feed = await prisma.post.findMany({
        where: {
            userId: { in: [String(userId), ...ids] }
        },
        select: {
            id: true,
            user: {
                select: {
                    username: true,
                    profileImage: true,
                    role: true
                }
            },
            rating: true,
            albumImage: true,
            albumName: true,
            artistName: true,
            year: true,
            reviewText: true,
            createdAt: true
        },
        orderBy: {
            id: "desc"
        },
        take: limit,
        skip: cursor ? 1 : 0,
        ...(cursor && { cursor: { id: cursor } })

    })

    return {
        success: true,
        data: feed
    }
}
