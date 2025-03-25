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
          genre='Hip-Hop'
          albumCover='https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/30/66/90/306690d4-2a29-402e-e406-6b319ce7731a/886447227169.jpg/600x600bb.jpg'
        />
        <Card
          artist='Playboi Carti'
          album='Whole Lotta Red'
          year={2020}
          genre='Hip-Hop'
          albumCover='https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ba/1e/05/ba1e058e-5637-e53c-563c-f5b9a1a6c344/20UM1IM18331.rgb.jpg/600x600bb.jpg'
        />
        <p className='text-accent text-right pt-4'>see more</p>

        <h2 className='opacity-50 text-sm pt-4'>your friends enjoy</h2>
        <Card
          artist='Taylor Swift'
          album='1989 (Taylor’s Version)'
          year={2023}
          genre='Pop'
          albumCover='https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c1/31/18/c131181b-ca3e-d945-16b2-48ea6bcd64d4/23UM1IM11868.rgb.jpg/600x600bb.jpg'
        />
        <Card
          artist="Racionais MC's"
          album='Nada Como um Dia Após o Outro Dia, Vol 1 & 2'
          year={2002}
          genre='Rap'
          albumCover='https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/3f/ca/fd/3fcafdad-07c1-c752-7878-39dfd32b3b28/0.jpg/600x600bb.jpg'
        />
        <Card
          artist='Deftones'
          album='Around the Fur'
          year={1997}
          genre='Metal'
          albumCover='https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/27/cb/b4/27cbb40e-f8c6-dede-9c69-62089a873fa9/093624919803.jpg/600x600bb.jpg'
        />
      </main>
      <Footer />
    </>
  )
}
