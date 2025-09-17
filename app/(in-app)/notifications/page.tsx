"use server"

import { getSession } from "@/app/actions/session"
import { NotificationCard } from "@/components/notification-card"
import { PrismaClient } from "@prisma/client"


export interface Notification {
    id: number
    type: string
    userId: number
    seen: boolean
    createdAt: string
    message: string
    fromUser: {
        id: number
        username: string
        profileImage: string
    }
}

const prisma = new PrismaClient()

export default async function Notifications() {
    const session = await getSession()
    const userId = session?.userId

    if (!userId) {
        return <div>you must be logged in to view your notifications</div>
    }

    const notifications = await prisma.notification.findMany({
        where: {
            userId: userId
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
        }
    })

    return (
        <div className="w-full flex flex-col gap-4 pb-24" >
            <h2 className="text-primary">notifications</h2>
            {notifications.map((notification) => (
                <NotificationCard
                    key={notification.id}
                    type={notification.type}
                    userId={notification.userId}
                    seen={notification.seen}
                    createdAt={notification.createdAt}
                    message={notification.message}
                    username={notification.fromUser.username}
                    profileImage={notification.fromUser.profileImage}
                />
            ))
            }
        </div >
    )
}
