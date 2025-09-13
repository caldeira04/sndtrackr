import { NotificationCard } from "@/components/notification-card"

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

const notifications: Notification[] = [
    {
        "id": 121,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-08-22T13:46:42.275Z",
        "message": "",
        "fromUser": {
            "id": 79,
            "username": "numenone",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1755869974/sndtrackr/kbnfnmc83wahkr1isykr.jpg"
        }
    },
    {
        "id": 119,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-08-21T12:28:10.101Z",
        "message": "",
        "fromUser": {
            "id": 76,
            "username": "mullerbau",
            "profileImage": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"
        }
    },
    {
        "id": 118,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-08-11T12:37:38.096Z",
        "message": "",
        "fromUser": {
            "id": 68,
            "username": "willlutas",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1752534878/sndtrackr/v6jfr8p68xshvesylcsm.jpg"
        }
    },
    {
        "id": 115,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-07-13T01:33:38.511Z",
        "message": "",
        "fromUser": {
            "id": 67,
            "username": "nini",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1752370198/sndtrackr/erkjxh07zme5wdeases7.jpg"
        }
    },
    {
        "id": 60,
        "type": "SYSTEM",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-29T15:58:53.590Z",
        "message": "Hello c4lde1ra, from our checks, your email hasn't been saved or isn't valid. Please reset your e-mail.",
        "fromUser": {
            "id": 0,
            "username": "sndtrackr",
            "profileImage": ""
        }
    },
    {
        "id": 51,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-23T17:28:18.597Z",
        "message": "",
        "fromUser": {
            "id": 51,
            "username": "asenateprotti",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1745429242/sndtrackr/flbn0lfeece704xnpuo7.jpg"
        }
    },
    {
        "id": 38,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-20T20:44:00.104Z",
        "message": "",
        "fromUser": {
            "id": 39,
            "username": "Pedro7d4",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744853091/sndtrackr/fu8ir8m6popjyl8tua98.png"
        }
    },
    {
        "id": 35,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-20T20:44:00.020Z",
        "message": "",
        "fromUser": {
            "id": 38,
            "username": "Max",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744852413/sndtrackr/aw4uhzrinwkxyaqagciu.jpg"
        }
    },
    {
        "id": 33,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-20T20:43:59.964Z",
        "message": "",
        "fromUser": {
            "id": 36,
            "username": "theanix",
            "profileImage": "https://via.placeholder.com/150"
        }
    },
    {
        "id": 28,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-20T20:43:59.823Z",
        "message": "",
        "fromUser": {
            "id": 30,
            "username": "giu",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744821867/sndtrackr/rx5echypqp4xa28rnitx.jpg"
        }
    },
    {
        "id": 27,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-20T20:43:59.795Z",
        "message": "",
        "fromUser": {
            "id": 18,
            "username": "mullerxx",
            "profileImage": "https://via.placeholder.com/150"
        }
    },
    {
        "id": 10,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-20T20:43:59.316Z",
        "message": "",
        "fromUser": {
            "id": 10,
            "username": "nalara",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744765438/sndtrackr/kjqo3hlzfqobysb144ku.heic"
        }
    },
    {
        "id": 4,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-20T20:43:59.146Z",
        "message": "",
        "fromUser": {
            "id": 8,
            "username": "Leila",
            "profileImage": "https://via.placeholder.com/150"
        }
    },
    {
        "id": 1,
        "type": "FOLLOW",
        "userId": 1,
        "seen": true,
        "createdAt": "2025-04-20T20:43:58.952Z",
        "message": "",
        "fromUser": {
            "id": 4,
            "username": "Pedromiro",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744743025/sndtrackr/rmetlk7zzewddwhz44ue.jpg"
        }
    }
]

export default function Notifications() {
    return (
        <div className="w-full flex flex-col gap-4 pb-24">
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
            ))}
        </div>
    )
}
