interface ProfileButtonsProps {
  handleEdit: () => void;
  handleLogout: () => void;
}

export default function ProfileButtons({ handleEdit, handleLogout }: ProfileButtonsProps) {
  return (

    <div className='flex gap-2'>
      <button
        className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
        onClick={handleEdit}
      >
        edit profile
      </button>
      <button
        className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
        onClick={handleLogout}
      >
        logout
      </button>
    </div>
  )
}
