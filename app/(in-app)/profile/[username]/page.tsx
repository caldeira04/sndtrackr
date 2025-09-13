import Buttons from "@/components/profile/buttons"
import { Header } from "@/components/profile/header"
import { Strip } from "@/components/profile/strip"

const user = {
    "id": 1,
    "username": "c4lde1ra",
    "actualName": "João Pedro Caldeira",
    "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1745351104/sndtrackr/owpo6z46lqiscfin7kin.jpg",
    "bio": "o dev. \r\nadorador clássico de música moderna (ou antiga) brasileira (ou gringa)",
    "isAdmin": true,
}

export default function Page() {
    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">your profile</h2>
            <Header
                username={user.username}
                actualName={user.actualName}
                profileImage={user.profileImage}
                bio={user.bio}
                isAdmin={user.isAdmin}
            />
            <Strip>
                <Buttons />
            </Strip>
        </div>
    )
}
