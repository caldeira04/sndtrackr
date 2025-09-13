import { Button } from "@/components/ui/button"
import EditDialog from "./edit-dialog";
import { FollowingDialog } from "./follows-dialog";

interface CardProps {
    isSelf: boolean;
    isAdmin: boolean;
}

export default function Buttons({ isSelf, isAdmin }: CardProps) {
    isSelf = true
    const users = [
        {
            "id": 4,
            "username": "Pedromiro",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744743025/sndtrackr/rmetlk7zzewddwhz44ue.jpg"
        },
        {
            "id": 8,
            "username": "Leila",
            "profileImage": "https://via.placeholder.com/150"
        },
        {
            "id": 10,
            "username": "nalara",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744765438/sndtrackr/kjqo3hlzfqobysb144ku.heic"
        },
        {
            "id": 18,
            "username": "mullerxx",
            "profileImage": "https://via.placeholder.com/150"
        },
        {
            "id": 30,
            "username": "giu",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744821867/sndtrackr/rx5echypqp4xa28rnitx.jpg"
        },
        {
            "id": 36,
            "username": "theanix",
            "profileImage": "https://via.placeholder.com/150"
        },
        {
            "id": 38,
            "username": "Max",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744852413/sndtrackr/aw4uhzrinwkxyaqagciu.jpg"
        },
        {
            "id": 39,
            "username": "Pedro7d4",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744853091/sndtrackr/fu8ir8m6popjyl8tua98.png"
        },
        {
            "id": 51,
            "username": "asenateprotti",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1745429242/sndtrackr/flbn0lfeece704xnpuo7.jpg"
        },
        {
            "id": 67,
            "username": "nini",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1752370198/sndtrackr/erkjxh07zme5wdeases7.jpg"
        },
        {
            "id": 68,
            "username": "willlutas",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1752534878/sndtrackr/v6jfr8p68xshvesylcsm.jpg"
        },
        {
            "id": 76,
            "username": "mullerbau",
            "profileImage": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"
        },
        {
            "id": 79,
            "username": "numenone",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1755869974/sndtrackr/kbnfnmc83wahkr1isykr.jpg"
        }
    ]

    return (
        <div>
            {isSelf ? (
                <div className="flex flex-col gap-2 w-full">
                    <div className="flex flex-col gap-2">
                        <FollowingDialog users={users} />
                    </div>
                    <EditDialog />
                </div>
            ) : (
                <Button variant="outline">
                    follow
                </Button>
            )}
        </div>
    )
}
