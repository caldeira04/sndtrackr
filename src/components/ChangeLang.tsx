import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import i18n from "../utils/i18n"
import { faGlobe } from "@fortawesome/free-solid-svg-icons"
import { useState } from "react"

export default function ChangeLang() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div>
            <div className="relative">
                <button onClick={() => setIsOpen(!isOpen)} className='cursor-pointer'>
                    <FontAwesomeIcon icon={faGlobe} className='text-white text-2xl' />
                </button>
                {isOpen && (
                    <div className="absolute top-10 right-0 bg-background-secondary rounded-md shadow-lg p-2 border border-accent">
                        <div className="flex flex-col gap-2">
                            <button 
                                onClick={() => {
                                    i18n.changeLanguage('en-US');
                                    setIsOpen(false);
                                }}
                                className="text-main hover:text-accent px-4 py-2 rounded transition-colors"
                            >
                                English
                            </button>
                            <button
                                onClick={() => {
                                    i18n.changeLanguage('pt-BR');
                                    setIsOpen(false);
                                }}
                                className="text-main hover:text-accent px-4 py-2 rounded transition-colors"
                            >
                                Português
                            </button>
                            <button
                                onClick={() => {
                                    i18n.changeLanguage('de-DE');
                                    setIsOpen(false);
                                }}
                                className="text-main hover:text-accent px-4 py-2 rounded transition-colors"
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