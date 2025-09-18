"use server"

import { PrismaClient } from "@prisma/client"
import { getSession } from "./session"
import { getTranslation } from "@/lib/i18n/server"

const prisma = new PrismaClient()
const t = getTranslation()

export async function getNotifications() {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('notifications.error.auth')
            }
        }
    }

    const userId = session.userId
    if (!userId) {
        return {
            errors: {
                "session": t('notifications.error.auth')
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
                "database": t('notifications.error.fetch')
            }
        }
    }
}

export async function markNotificationsAsSeen() {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('notifications.error.auth')
            }
        }
    }

    const userId = session.userId
    if (!userId) {
        return {
            errors: {
                "session": t('notifications.error.auth')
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
                "database": t('notifications.error.fetch')
            }
        }
    }
}

export async function getUnseen() {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('notifications.error.auth')
            }
        }
    }
    const userId = session.userId
    if (!userId) {
        return {
            errors: {
                "session": t('notifications.error.auth')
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
                "database": t('notifications.error.fetch')
            }
        }
    }
}
