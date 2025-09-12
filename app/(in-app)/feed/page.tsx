import { FeedCard } from "@/components/feed-card"


const reviews = [
    {
        "id": 205,
        "rating": 5,
        "albumImage": "https://i.scdn.co/image/ab67616d0000b2737ee333ca98787ba1c7f5b4e4",
        "albumName": "Belaya Polosa",
        "artistName": "Molchat Doma",
        "albumId": "60B6wBzA7SFksiyiNqlYhn",
        "albumLink": "https://open.spotify.com/album/60B6wBzA7SFksiyiNqlYhn",
        "year": 2024,
        "reviewText": "por algum motivo, sempre achei esse álbum MUITO diferente do Monument e acabei criando um certo preconceito contra ele inicialmente; acabei só ouvindo de fato no começo desse ano. zero arrependimentos. o álbum é impecável. mais dançável que o próprio monument, mas ainda assim extraindo a melâncolia de forma sublime. masterpeça absoluta",
        "createdAt": "2025-09-10T20:37:17.069Z",
        "userId": 1,
        "user": {
            "id": 1,
            "username": "c4lde1ra",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1745351104/sndtrackr/owpo6z46lqiscfin7kin.jpg",
            "isAdmin": true
        }
    },
    {
        "id": 203,
        "rating": 3,
        "albumImage": "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
        "albumName": "ASTROWORLD",
        "artistName": "Travis Scott",
        "albumId": "41GuZcammIkupMPKH2OJ6I",
        "albumLink": "https://open.spotify.com/album/41GuZcammIkupMPKH2OJ6I",
        "year": 2018,
        "reviewText": "",
        "createdAt": "2025-09-10T13:38:42.892Z",
        "userId": 18,
        "user": {
            "id": 18,
            "username": "mullerxx",
            "profileImage": "https://via.placeholder.com/150",
            "isAdmin": false
        }
    }
]
export default function Feed() {
    return (
        <div className="w-full flex flex-col gap-4">
            <h2 className="text-primary">friend's activity</h2>
            {reviews.map((review) => (
                <FeedCard
                    id={review.id}
                    key={review.id}
                    username={review.user.username}
                    profileImage={review.user.profileImage}
                    isAdmin={review.user.isAdmin}
                    rating={review.rating}
                    albumImage={review.albumImage}
                    albumName={review.albumName}
                    artistName={review.artistName}
                    year={review.year}
                    reviewText={review.reviewText}
                    createdAt={review.createdAt}
                />
            ))}
        </div>
    )
}
