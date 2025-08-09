import '../assets/index.css'
import { version } from '../main'
import ChangeLang from './ChangeLang'

export default function Header() {

  return (
    <>
      <div className='px-4 flex flex-row w-full justify-center items-center'>
        <div className='flex flex-col justify-center w-full items-center py-2 self-center'>
          <h1 className='text-main text-4xl'>sndtrackr</h1>
          <p className='text-sm opacity-50'>beta {version}</p>
        </div>
        <ChangeLang />
      </div >
    </>
  )
}
