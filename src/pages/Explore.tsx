import Header from '../components/Header'
import Footer from '../components/Footer'
import Card from '../components/explore/Card'

export default function Explore() {
  return (
    <>
      <Header />
      <main className='p-4 pb-16'>
        <h2 className='text-accent'>explore</h2>
        {/* for now, hardcoded, futurely, will work by tracking user's preferences */}
        <p className='opacity-50 text-sm pt-4'>because you listened to "MUSIC"</p>
        <Card
          artist='Travis Scott'
          album='ASTROWORLD'
          year={2018}
          albumCover='https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/30/66/90/306690d4-2a29-402e-e406-6b319ce7731a/886447227169.jpg/600x600bb.jpg'
        />
      </main>
      <Footer />
    </>
  )
}
