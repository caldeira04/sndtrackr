import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Log() {
  return (
    <>
      <Header />
      <main className='flex flex-col items-center justify-center h-full text-white'>
        <h1 className='text-4xl'>Log</h1>
        <p className='text-xl'>This is the log page</p>
      </main>
      <Footer />
    </>
  )
}
