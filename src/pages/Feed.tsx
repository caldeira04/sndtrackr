import '../assets/index.css'
import Header from '../components/Header'
import Card from '../components/feed/Card'
export default function Feed() {
  return (
    <>
      <Header />
      <div>
        <h1 className='text-accent'>friend's activity</h1>
        <div>
          <Card
            username='analwra'
            profileImage='https://pbs.twimg.com/profile_images/1886235915648937984/UPvThLnH_400x400.jpg'
            rating={4}
            albumImage='https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c1/31/18/c131181b-ca3e-d945-16b2-48ea6bcd64d4/23UM1IM11868.rgb.jpg/600x600bb.jpg'
            albumTitle="1989 (Taylor's Version)"
            albumSubtitle='Taylor Swift (2023)'
            reviewText='I love this album so much! It brings back so many memories from my teenage years.'
            timeAgo='2 hours ago'
          />
          <Card
            username='c4lde1ra'
            profileImage='https://scontent.fpoa33-2.fna.fbcdn.net/v/t39.30808-6/473003974_8816718341784790_4817049656868315483_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF4Bw8UJ__wu4zMdJ2YmP8K-2xe37j7MEr7bF7fuPswShagcm4prONC3FJdGhAXC0p19rdbwGEGPmn8nIGvsGRz&_nc_ohc=83HWI4xFEswQ7kNvgGJd6sf&_nc_oc=Adlp0C_wVrgUtlF-0GBhStcABErcf7zaJVs57d3JJzyBgt4pjh6VaMPqaktyzhss8zp5aZt6rqEUw-aEouRkz3Pr&_nc_zt=23&_nc_ht=scontent.fpoa33-2.fna&_nc_gid=ErugVWLIh6kyLuegQmpGZA&oh=00_AYEaXtGOLAl7jxJCfPetVr4d5BS0KEN84x8Phcvm1DFTHA&oe=67E8E893'
            rating={5}
            albumImage='https://upload.wikimedia.org/wikipedia/commons/7/7b/I_Am_Music_by_Playboi_Carti.jpg'
            albumTitle='MUSIC'
            albumSubtitle='Playboi Carti (2025)'
            reviewText='This album is a masterpiece. I love every single song on it.'
            timeAgo='1 day ago'
          />
        </div>
      </div>
    </>
  )
}
