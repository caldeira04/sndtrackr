interface ProfileProps {
  id: string;
  username: string;
  actualName: string;
  profileImage: string;
  following: number;
  followers: number;
  totalReviews: number;
  averageGrade: number;
}

export default function ProfileCard({ id, username, actualName, profileImage, following, followers, totalReviews, averageGrade }: ProfileProps) {
  return (
    <>
      <div className='flex flex-col py-8 space-y-4'>
        <h1 className='text-accent'>your profile</h1>
        <div className='flex flex-row items-center justify-center p-4 space-y-4'>
          <img src={profileImage} alt={username} className='w-24 rounded-full' />
          <div className="px-8">
            <h2 className='text-2xl'>{username}</h2>
            <h3 className='opacity-50'>(a.k.a. {actualName})</h3>
            <p>following: {following}</p>
            <p>followers: {followers}</p>
          </div>
        </div>
        <div className="p-4 space-y-2 text-center">
          <p>total reviews: {totalReviews}</p>
          <p>average grading: {averageGrade}</p>
        </div>
      </div>
    </>
  )
}
