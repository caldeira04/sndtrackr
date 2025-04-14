interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="fixed inset-0 bg-black opacity-70" onClick={onClose} />
      <div className="bg-black rounded-lg w-full shadow-lg z-10 px-8 py-4">
        <div className="flex justify-between">
          <h2 className="text-xl text-accent">{title}</h2>
          <p onClick={onClose} className="text-white text-xl font-bold">&times;</p>
        </div>
        {children}
      </div>
    </div>
  )
}
