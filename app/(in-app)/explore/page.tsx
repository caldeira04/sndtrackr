"use client"
import { ExploreCard } from "@/components/explore-card"
import { Input } from "@/components/ui/input"

const users = [
    {
        "id": 27,
        "username": "bigjujas",
        "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744805594/sndtrackr/qyyrxaqena1cn9x24acp.jpg",
    },
    {
        "id": 16,
        "username": "joaozinho",
        "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744766078/sndtrackr/odj3xoxzy0isj0gstfjr.jpg",
    },
    {
        "id": 35,
        "username": "D4N",
        "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744847214/sndtrackr/zrbdawvlu5o5ulvs2wgs.jpg",
    }
]

export default function Explore() {

    function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
        setTimeout(() => {
            console.log(e.target.value)
        }, 1000)
    }

    return (
        <div className="w-full flex flex-col gap-4">
            <h2 className="text-primary">search for other users</h2>
            <Input
                placeholder="search"
                onChange={handleSearch}
            />
            {users.map((user) => (
                <ExploreCard
                    key={user.id}
                    username={user.username}
                    profileImage={user.profileImage}
                />
            ))}
        </div>
    )
}
