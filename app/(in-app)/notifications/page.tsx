"use client"

import { getSession } from "@/app/actions/session"
import { NotificationCard } from "@/components/notification-card"
import { getNotifications, markNotificationsAsSeen } from "@/app/actions/notifications"
import { getTranslation } from "@/lib/i18n/server"
import { useEffect, useState } from "react"

export interface Notification {
    id: number
    type: string
    userId: string
    seen: boolean
    createdAt: Date
    message: string
    fromUser: {
        username: string
        profileImage: string | null
    } | null
}

export default function Notifications() {
    const t = getTranslation()
    const [notifications, setNotifications] = useState<Notification[]>()

    async function fetchNotifications() {
        const session = await getSession()
        const userId = session?.userId

        if (!userId) {
            return <div>{t('notifications.error.auth')}</div>
        }
        const res = await getNotifications()

        if (!res.success) {
            return <div>{t('notifications.error.fetch')}</div>
        }

        const notifications = res.data

        if (!notifications) {
            return <div>{t('notifications.empty')}</div>
        }

        await markNotificationsAsSeen()
        setNotifications(notifications)
    }

    useEffect(() => {
        fetchNotifications()
    }, [])

    return (
        <div className="w-full flex flex-col gap-4 pb-24" >
            <h2 className="text-primary">{t('notifications.title')}</h2>
            {notifications?.map((notification) => (
                <NotificationCard
                    key={notification.id}
                    type={notification.type}
                    userId={notification.userId}
                    seen={notification.seen}
                    createdAt={notification.createdAt}
                    message={notification.message}
                    username={notification.fromUser!.username}
                    profileImage={notification.fromUser!.profileImage}
                />
            ))
            }
        </div >
    )
}
