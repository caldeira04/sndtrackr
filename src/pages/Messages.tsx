import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Messages() {
  return (
    <>
      <Header />
      <main className='flex flex-col items-center justify-center h-full text-white'>
        <h1 className='text-4xl'>Messages</h1>
        <p className='text-xl'>This is the messages page</p>
      </main>
      <Footer />
    </>
  )
}
