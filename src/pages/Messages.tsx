import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Messages() {
  return (
    <>
      <Header />
      <main className='flex flex-col h-full text-white mx-auto md:w-1/2 lg:w-1/2 xl:w-1/3'>
        <h1 className='text-accent'>messages</h1>
        <p className='mt-4'>oops, this page is still work in progress!</p>
      </main>
      <Footer />
    </>
  )
}
