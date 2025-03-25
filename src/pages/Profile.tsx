import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Profile() {
  return (
    <>
      <Header />
      <main className='flex flex-col items-center justify-center h-full text-white'>
        <h1 className='text-4xl'>Profile</h1>
        <p className='text-xl'>This is the profile page</p>
      </main>
      <Footer />
    </>
  )
}
