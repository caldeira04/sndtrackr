"use server"

import { PrismaClient } from "@prisma/client"
import { getSession } from "./session"

const prisma = new PrismaClient()

export async function getUsers(query: string) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": "You must be logged in to get users"
            }
        }
    }

    const userId = session.userId
    const users = await prisma.user.findMany({
        where: {
            OR: [
                {
                    username: {
                        contains: query,
                        mode: "insensitive"
                    }
                },
                {
                    actualName: {
                        contains: query,
                        mode: "insensitive"
                    }
                }
            ],
            NOT: {
                id: String(userId)
            }
        },
        select: {
            username: true,
            profileImage: true,
            id: true
        }
    })

    return {
        success: true,
        data: users
    }
}
