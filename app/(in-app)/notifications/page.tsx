"use server"

import { getSession } from "@/app/actions/session"
import { NotificationCard } from "@/components/notification-card"
import { getNotifications, markNotificationsAsSeen } from "@/app/actions/notifications"
import { getTranslation } from "@/lib/getTranslation"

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

export default async function Notifications() {
    const t = await getTranslation()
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

    return (
        <div className="w-full flex flex-col gap-4 pb-24" >
            <h2 className="text-primary">{t('notifications.title')}</h2>
            {notifications.map((notification) => (
                <NotificationCard
                    key={notification.id}
                    type={notification.type}
                    userId={notification.userId}
                    seen={notification.seen}
                    createdAt={notification.createdAt}
                    message={notification.message}
                    username={notification.fromUser!.username}
                    profileImage={notification.fromUser!.profileImage}
                    role={notification.fromUser!.role}
                />
            ))
            }
        </div >
    )
}
