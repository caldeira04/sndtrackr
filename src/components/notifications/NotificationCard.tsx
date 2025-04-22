import { Link } from "react-router-dom"
import { Notification } from "../../utils/types"
import { Trans } from "react-i18next"

interface NotificationCardProps {
  notifications: Notification[]
}

export default function NotificationCard({ notifications }: NotificationCardProps) {

  return (
    <ul className="flex flex-col w-full gap-1">
      {notifications.map((notification) => {
        const followerName = notification.fromUser.username
        return (
          <li
            key={notification.id}
            className={`border-accent border rounded-lg ${notification.seen ? 'bg-black' : 'bg-background-secondary'}`}
          >
            {notification.type === "FOLLOW" && (
              <Link to={`/profile/${notification.fromUser.username}`}>
                <div className="flex items-center p-2 rounded-lg">
                  <img
                    src={notification.fromUser.profileImage}
                    alt="no-pic"
                    className="w-10 h-10 rounded-full mr-4"
                  />
                  <p>
                    <Trans
                      i18nKey="notifications.startFollowing"
                      values={{ followerName }}
                      components={{ bold: <span className="font-bold" /> }}
                    />
                  </p>
                </div>
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}
