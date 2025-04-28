import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

interface UserProfileCardProps {
  username?: string;
  profileImage?: string;
  createdAt?: string;
  isAdmin?: boolean;
}

export default function UserProfileCard({ username, profileImage, createdAt, isAdmin }: UserProfileCardProps) {
  return (
    <div className='flex items-center justify-between space-x-4'>
      <Link to={`/profile/${username}`}>
        <div className='flex items-center gap-4 w-full'>
          <img src={profileImage} alt='no-pic' className='w-12 rounded-full' />
          <h2>{isAdmin && (
            <FontAwesomeIcon icon={faStar} className='text-yellow-400' size="2xs" />
          )} {username}</h2>
        </div>
      </Link>
      <p className="opacity-50 text-sm">{createdAt}</p>
    </div>
  )
}
