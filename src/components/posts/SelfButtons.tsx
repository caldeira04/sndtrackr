import { useTranslation } from "react-i18next"

interface SelfButtonsProps {
  handleEdit: (e: React.MouseEvent<HTMLButtonElement>) => void
  handleDelete: (e: React.MouseEvent<HTMLButtonElement>) => void
  isEditing: boolean
  isLoading: boolean
  submitEdit: (e: React.MouseEvent<HTMLButtonElement>) => void
}

export default function SelfButtons({ handleEdit, handleDelete, isEditing, isLoading, submitEdit }: SelfButtonsProps) {
  const { t } = useTranslation()

  return (
    <div className="gap-2 flex flex-row">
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
  )
}
