import Header from '../components/Header'
import Footer from '../components/Footer'
import { useTranslation } from 'react-i18next'

export default function Messages() {
  const { t } = useTranslation()
  return (
    <>
      <Header />
      <main className='flex flex-col h-full text-white mx-auto md:w-1/2 lg:w-1/2 xl:w-1/3'>
        <h1 className='text-accent'>{t('messages.title')}</h1>
        <p className='mt-4'>{t('messages.placeholderText')}</p>
      </main>
      <Footer />
    </>
  )
}
