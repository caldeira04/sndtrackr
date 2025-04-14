import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Messages() {
  return (
    <>
      <Header />
      <main className='flex flex-col h-full text-white'>
        <h1 className='text-accent'>messages</h1>
        <p className='mt-4'>This is the messages page</p>
      </main>
      <Footer />
    </>
  )
}
