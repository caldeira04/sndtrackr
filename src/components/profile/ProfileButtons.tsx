import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface ProfileButtonsProps {
  handleEdit: () => void;
  handleLogout: () => void;
  isAdmin?: boolean;
}

export default function ProfileButtons({ handleEdit, handleLogout, isAdmin }: ProfileButtonsProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (

    <div className='flex gap-2'>
      {isAdmin && (
        <button
          className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
          onClick={() => navigate('/admin')}
        >
          {t('profile.buttons.adminPanel')}
        </button>
      )}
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
