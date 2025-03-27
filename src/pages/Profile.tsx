import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PostCard from '../components/feed/PostCard'
import ProfileCard from '../components/profile/ProfileCard'

export default function Profile() {
  const { username } = useParams()
  // damn here we go again
  const users = [{
    id: '1',
    username: 'analwra',
    actualName: 'Ana Lara',
    profileImage: 'https://pbs.twimg.com/profile_images/1886235915648937984/UPvThLnH_400x400.jpg',
    following: 100,
    followers: 200,
    totalReviews: 50,
    averageGrade: 4.5,
    posts: [
      {
        id: '1',
        username: 'analwra',
        profileImage: 'https://pbs.twimg.com/profile_images/1886235915648937984/UPvThLnH_400x400.jpg',
        rating: 4,
        albumImage: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c1/31/18/c131181b-ca3e-d945-16b2-48ea6bcd64d4/23UM1IM11868.rgb.jpg/600x600bb.jpg',
        albumTitle: "1989 (Taylor's Version)",
        artist: 'Taylor Swift',
        year: 2023,
        reviewText: 'Amo a diva, mas ainda prefiro o Red',
        timeAgo: '2 hours ago'
      }
    ]
  },
  {
    id: '2',
    username: 'c4lde1ra',
    actualName: 'João Pedro Caldeira',
    profileImage: 'https://scontent.fpoa33-2.fna.fbcdn.net/v/t39.30808-6/473003974_8816718341784790_4817049656868315483_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF4Bw8UJ__wu4zMdJ2YmP8K-2xe37j7MEr7bF7fuPswShagcm4prONC3FJdGhAXC0p19rdbwGEGPmn8nIGvsGRz&_nc_ohc=83HWI4xFEswQ7kNvgGJd6sf&_nc_oc=Adlp0C_wVrgUtlF-0GBhStcABErcf7zaJVs57d3JJzyBgt4pjh6VaMPqaktyzhss8zp5aZt6rqEUw-aEouRkz3Pr&_nc_zt=23&_nc_ht=scontent.fpoa33-2.fna&_nc_gid=ErugVWLIh6kyLuegQmpGZA&oh=00_AYEaXtGOLAl7jxJCfPetVr4d5BS0KEN84x8Phcvm1DFTHA&oe=67E8E893',
    following: 150,
    followers: 300,
    totalReviews: 2,
    averageGrade: 4.0,
    posts: [

      {
        id: '2',
        username: 'c4lde1ra',
        profileImage: 'https://scontent.fpoa33-2.fna.fbcdn.net/v/t39.30808-6/473003974_8816718341784790_4817049656868315483_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF4Bw8UJ__wu4zMdJ2YmP8K-2xe37j7MEr7bF7fuPswShagcm4prONC3FJdGhAXC0p19rdbwGEGPmn8nIGvsGRz&_nc_ohc=83HWI4xFEswQ7kNvgGJd6sf&_nc_oc=Adlp0C_wVrgUtlF-0GBhStcABErcf7zaJVs57d3JJzyBgt4pjh6VaMPqaktyzhss8zp5aZt6rqEUw-aEouRkz3Pr&_nc_zt=23&_nc_ht=scontent.fpoa33-2.fna&_nc_gid=ErugVWLIh6kyLuegQmpGZA&oh=00_AYEaXtGOLAl7jxJCfPetVr4d5BS0KEN84x8Phcvm1DFTHA&oe=67E8E893',
        rating: 5,
        albumImage: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/I_Am_Music_by_Playboi_Carti.jpg',
        albumTitle: 'MUSIC',
        artist: 'Playboi Carti',
        year: 2025,
        reviewText: 'Carti é diferenciado mesmo, tem como não.',
        timeAgo: '1 day ago'
      },
      {
        id: '3',
        username: 'c4lde1ra',
        profileImage: 'https://scontent.fpoa33-2.fna.fbcdn.net/v/t39.30808-6/473003974_8816718341784790_4817049656868315483_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF4Bw8UJ__wu4zMdJ2YmP8K-2xe37j7MEr7bF7fuPswShagcm4prONC3FJdGhAXC0p19rdbwGEGPmn8nIGvsGRz&_nc_ohc=83HWI4xFEswQ7kNvgGJd6sf&_nc_oc=Adlp0C_wVrgUtlF-0GBhStcABErcf7zaJVs57d3JJzyBgt4pjh6VaMPqaktyzhss8zp5aZt6rqEUw-aEouRkz3Pr&_nc_zt=23&_nc_ht=scontent.fpoa33-2.fna&_nc_gid=ErugVWLIh6kyLuegQmpGZA&oh=00_AYEaXtGOLAl7jxJCfPetVr4d5BS0KEN84x8Phcvm1DFTHA&oe=67E8E893',
        rating: 5,
        albumImage: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/49/ab/fe/49abfef6-0cd9-aa1f-05c3-3eb85d3fe3f5/886445635843.jpg/600x600bb.jpg',
        albumTitle: 'Wish You Were Here',
        artist: 'Pink Floyd',
        year: 1975,
        reviewText: 'A psicotrópica e melancólica viagem pelo espaço-tempo. Um dos melhores álbuns de rock progressivo de todos os tempos.',
        timeAgo: '3 days ago'
      }
    ]

  }
  ]

  const user = users.find((user) => user.username === username)
  if (!user) {
    return <div>User not found</div>
  }
  return (
    <>
      <Header />
      <ProfileCard
        id={user?.id}
        username={user?.username}
        actualName={user?.actualName}
        profileImage={user?.profileImage}
        following={user?.following}
        followers={user?.followers}
        totalReviews={user?.totalReviews}
        averageGrade={user?.averageGrade}
      />
      <div>
        <h2 className='text-accent'>last reviews from this user</h2>
        <div className='p-4 pb-16'>
          {user?.posts.map((post) => (
            <Link to={`/post/${post.id}`} key={post.id}>
              <PostCard
                key={post.id}
                id={post.id}
                username={post.username}
                profileImage={post.profileImage}
                rating={post.rating}
                albumImage={post.albumImage}
                albumTitle={post.albumTitle}
                artist={post.artist}
                year={post.year}
                reviewText={post.reviewText}
                timeAgo={post.timeAgo}
              />
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
