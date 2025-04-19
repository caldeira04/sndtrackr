interface EditProfileFormProps {
  handleEditSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  setEditForm: () => void;
  editForm: () => void;
  isLoading: boolean;
}

export default function EditProfileForm({ handleEditSubmit, setEditForm, editForm, isLoading }: EditProfileFormProps) {
  return (

    <form onSubmit={handleEditSubmit} className='flex flex-col gap-4 py-4'>
      <div className='flex flex-col'>
        <input
          onChange={editForm}
          value={username}
          type="text" placeholder="username"
          className="mt-2 px-4 py-2 rounded-md border-b border-b-accent w-full"
          name="username"
        />
        <input
          onChange={(e) => setEditForm({ ...editForm, actualName: e.target.value })} value={editForm.actualName}
          type="text"
          placeholder="actual name"
          className="mt-2 px-4 py-2 rounded-md border-b border-accent w-full"
          name="actualName"
        />
        <div className="relative w-full">
          <label
            htmlFor="profileImage"
            className="mt-2 text-gray-500 cursor-pointer px-4 py-2 rounded-md border-b border-b-accent flex self-start"
          >
            upload new profile image
            <input
              id="profileImage"
              onChange={(e) => {
                const file = e.target.files?.[0]
                setEditForm({ ...editForm, fileName: file ? file.name : 'No file selected.' })
              }}
              type="file"
              accept="image/*"
              className="hidden"
              name="profileImage"
            />

          </label>
        </div>
        <span className="text-gray-500">{editForm.fileName}</span>
        <textarea
          onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })} value={editForm.bio}
          placeholder="bio"
          className="mt-2 px-4 py-2 rounded-md border-b border-b-accent w-full"
          name="bio"
          rows={4}
        />
      </div>
      <button
        type='submit'
        className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
        disabled={isLoading}
      >
        {isLoading ? 'saving...' : 'save changes'}
      </button>
    </form>
  )
}
