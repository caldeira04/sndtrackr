import { useTranslation } from "react-i18next"
import { faArrowUpFromBracket } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { PostDraft } from "../../utils/types"
import html2canvas from "html2canvas"

interface SelfButtonsProps {
  handleEdit: (e: React.MouseEvent<HTMLButtonElement>) => void
  handleDelete: (e: React.MouseEvent<HTMLButtonElement>) => void
  isEditing: boolean
  isLoading: boolean
  submitEdit: (e: React.MouseEvent<HTMLButtonElement>) => void
  post: PostDraft
}

export default function SelfButtons({ handleEdit, handleDelete, isEditing, isLoading, submitEdit, post }: SelfButtonsProps) {
  const { t } = useTranslation()

  const handleShare = async () => {
    const shareCard = document.getElementById('share-review-card')
    if (shareCard) {
      const canvas = await html2canvas(shareCard, { useCORS: true, scale: 2 })
      const image = canvas.toDataURL("image/png")

      const link = document.createElement('a')
      link.href = image
      link.download = `${post.albumName}-${post.user?.username}-review.png`
      link.click()
    }

  }

  return (
    <div className="w-full flex flex-row items-center justify-between">
      <button onClick={handleShare} className="self-start bg-teal-dark border border-teal-dark text-white px-4 py-2 rounded-md mt-4 cursor-pointer">
        <FontAwesomeIcon icon={faArrowUpFromBracket} className="text-white" />
      </button>
      <div className="flex flex-row gap-2">
        {isEditing ? (
          <button onClick={submitEdit} disabled={isLoading} className={`border border-white text-white px-4 py-2 rounded-md mt-4 cursor-pointer`}>
            {t('post.buttons.self.submit')}
          </button >

        ) : (
          <button onClick={handleEdit} disabled={isLoading} className={`border border-white text-white px-4 py-2 rounded-md mt-4 cursor-pointer ${isLoading ? 'cursor-not-allowed bg-gray-600' : ''}`}>
            {t('post.buttons.self.edit')}
          </button >

        )}
        <button onClick={handleDelete} disabled={isLoading} className={`bg-red-500 text-white px-4 py-2 rounded-md mt-4 cursor-pointer ${isLoading ? 'cursor-not-allowed bg-gray-600' : ''}`}>
          {isLoading ? t('post.buttons.self.deleting') : t('post.buttons.self.delete')}
        </button >
      </div>
    </div>
  )
}
