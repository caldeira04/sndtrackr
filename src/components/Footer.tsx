import { faUser, faCompass, faNewspaper, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import PlayBtn from './playBtn'

export default function Footer() {
  return (
    <footer className='text-main text-xs fixed bottom-0 left-0 w-full h-20 justify-center items-center '>
      <div className='flex px-8 justify-between items-center h-full' style={{ background: 'linear-gradient(180deg, #000 0%, #002F2F 100%)' }}>
        <FontAwesomeIcon icon={faNewspaper} size='3x' />
        <FontAwesomeIcon icon={faCompass} size='3x' />
        <PlayBtn />
        <FontAwesomeIcon icon={faEnvelope} size='3x' />
        <FontAwesomeIcon icon={faUser} size='3x' />
      </div>
    </footer>
  )
}
