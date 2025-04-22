import { useTranslation } from "react-i18next";

interface ProfileButtonsProps {
  handleEdit: () => void;
  handleLogout: () => void;
}

export default function ProfileButtons({ handleEdit, handleLogout }: ProfileButtonsProps) {
  const { t } = useTranslation();
  return (

    <div className='flex gap-2'>
      <button
        className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
        onClick={handleEdit}
      >
        {t('profile.buttons.editProfile')}
      </button>
      <button
        className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
        onClick={handleLogout}
      >
        {t('profile.buttons.logout')}
      </button>
    </div>
  )
}
