"use client"
import { ExploreCard } from "@/components/explore-card"
import { Input } from "@/components/ui/input"

interface User {
    id: number
    username: string
    profileImage: string
}

const users: User[] = []

export default function Explore() {

    function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
        setTimeout(() => {
            console.log(e.target.value)
        }, 1000)
    }

    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">search for other users</h2>
            <Input
                placeholder="search"
                onChange={handleSearch}
            />
            {users.map((user: User) => (
                <ExploreCard
                    key={user.id}
                    username={user.username}
                    profileImage={user.profileImage}
                />
            ))}
        </div>
    )
}
