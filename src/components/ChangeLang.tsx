import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import i18n from "../utils/i18n"
import { faGlobe } from "@fortawesome/free-solid-svg-icons"
import { useState } from "react"

export default function ChangeLang() {
  const [isOpen, setIsOpen] = useState(false)
  const currentLang = i18n.language
  const isOnRight = window.location.pathname === '/' || window.location.pathname === '/admin'

  return (
    <div>
      <div className="relative">
        <button onClick={() => setIsOpen(!isOpen)} className='cursor-pointer'>
          <FontAwesomeIcon icon={faGlobe} className='text-white text-2xl' />
        </button>
        {isOpen && (
          <div className={`absolute bg-background-secondary rounded-md shadow-lg p-2 border border-accent ${isOnRight ? 'top-10 right-0 ' : 'top-10 left-0'}`}>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  i18n.changeLanguage('en-US');
                  setIsOpen(false);
                }}
                className={`hover:text-accent px-4 py-2 rounded transition-colors ${currentLang === 'en-US' ? 'text-accent' : 'text-white'}`}
              >
                English
              </button>
              <button
                onClick={() => {
                  i18n.changeLanguage('pt-BR');
                  setIsOpen(false);
                }}
                className={`hover:text-accent px-4 py-2 rounded transition-colors ${currentLang === 'pt-BR' ? 'text-accent' : 'text-white'}`}
              >
                Português
              </button>
              <button
                onClick={() => {
                  i18n.changeLanguage('de-DE');
                  setIsOpen(false);
                }}
                className={`hover:text-accent px-4 py-2 rounded transition-colors ${currentLang === 'de-DE' ? 'text-accent' : 'text-white'}`}
              >
                Deutsch
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
