"use server"

import { PrismaClient } from "@prisma/client"
import { getSession } from "./session"
const prisma = new PrismaClient()

export async function getNotifications() {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": "You must be logged in to get notifications"
            }
        }
    }

    const userId = session.userId
    if (!userId) {
        return {
            errors: {
                "session": "You must be logged in to get notifications"
            }
        }
    }

    try {
        const notifications = await prisma.notification.findMany({
            where: {
                userId: userId,
            },
            select: {
                fromUser: {
                    select: {
                        username: true,
                        profileImage: true,
                        role: true
                    }
                },
                message: true,
                type: true,
                id: true,
                userId: true,
                seen: true,
                createdAt: true
            },
            orderBy: {
                createdAt: "desc"
            }
        })

        return {
            success: true,
            data: notifications
        }
    } catch (error) {
        console.error(error)
        return {
            errors: {
                "database": "Something went wrong while fetching notifications"
            }
        }
    }
}

export async function markNotificationsAsSeen() {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": "You must be logged in to mark notifications as seen"
            }
        }
    }

    const userId = session.userId
    if (!userId) {
        return {
            errors: {
                "session": "You must be logged in to mark notifications as seen"
            }
        }
    }

    try {
        await prisma.notification.updateMany({
            where: {
                userId: userId,
                seen: false,
            },
            data: {
                seen: true
            }
        })

        return {
            success: true,
            data: null
        }
    } catch (error) {
        console.error(error)
        return {
            errors: {
                "database": "Something went wrong while marking notifications as seen"
            }
        }
    }
}

export async function getUnseen() {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": "You must be logged in to get unseen notifications"
            }
        }
    }
    const userId = session.userId
    if (!userId) {
        return {
            errors: {
                "session": "You must be logged in to get unseen notifications"
            }
        }
    }

    try {
        const notifications = await prisma.notification.findMany({
            where: {
                userId: userId,
                seen: false,
            },
            select: {
                id: true
            },
            orderBy: {
                createdAt: "desc"
            }
        })
        return {
            success: true,
            data: notifications.length
        }
    } catch (error) {
        console.error(error)
        return {
            errors: {
                "database": "Something went wrong while fetching unseen notifications"
            }
        }
    }
}
