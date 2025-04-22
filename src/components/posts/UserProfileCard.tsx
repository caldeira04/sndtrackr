import { Link } from "react-router-dom";

interface UserProfileCardProps {
  username?: string;
  profileImage?: string;
  createdAt?: string;
}

export default function UserProfileCard({ username, profileImage, createdAt }: UserProfileCardProps) {
  return (
    <div className='flex items-center justify-between space-x-4'>
      <Link to={`/profile/${username}`}>
        <div className='flex items-center gap-4 w-full'>
          <img src={profileImage} alt='no-pic' className='w-12 rounded-full' />
          <h2>{username}</h2>
        </div>
      </Link>
      <p className="opacity-50 text-sm">{createdAt}</p>
    </div>
  )
}
