import { useState } from "react";
import Modal from "../Modal";
import { Link } from "react-router-dom";

interface FollowUser {
  id: number;
  username: string;
  profileImage: string;
}

interface ProfileProps {
  username: string;
  actualName: string;
  profileImage: string;
  following: number;
  followers: number;
  totalReviews: number;
  averageGrade: number;
  followersList?: FollowUser[];
  followingList?: FollowUser[];
}

export default function ProfileCard({ username, actualName, profileImage, following, followers, totalReviews, averageGrade, followersList, followingList }: ProfileProps) {

  const [modalType, setModalType] = useState<"followers" | "following" | null>(null);
  const openModal = (type: "followers" | "following") => { setModalType(type); };
  const closeModal = () => { setModalType(null); };

  return (
    <>
      <div className='flex flex-col py-8 space-y-4'>
        <h1 className='text-accent'>your profile</h1>
        <div className='flex flex-row items-center justify-center p-4 space-y-4'>
          <img src={profileImage} alt={username} className='w-24 rounded-full' />
          <div className="px-8">
            <h2 className='text-2xl'>{username}</h2>
            <h3 className='opacity-50'>(a.k.a. {actualName})</h3>
            <p className="cursor-pointer" onClick={() => openModal('following')}>following: {following}</p>
            <p className="cursor-pointer" onClick={() => openModal('followers')}>followers: {followers}</p>
          </div>
        </div>
        <div className="p-4 space-y-2 text-center">
          <p>total reviews: {totalReviews}</p>
          <p>average grading: {averageGrade}</p>
        </div>
      </div>

      {/* Modal for followers */}
      <Modal
        isOpen={modalType === 'followers'}
        onClose={closeModal}
        title="Followers"
      >
        <ul>
          {followersList?.map(f => (
            <Link onClick={closeModal} to={`/profile/${f.username}`} className='ml-2 text-accent'>
              <li key={f.id} className='flex items-center'>
                <img src={`http://localhost:3001${f.profileImage}`} alt={f.username} className='w-8 h-8 rounded-full' />
                {f.username}
              </li>
            </Link>
          ))}
        </ul>
      </Modal>

      {/* Modal for following */}

      <Modal
        isOpen={modalType === 'following'}
        onClose={closeModal}
        title="Following"
      >
        <ul>
          {followingList?.map(f => (
            <li key={f.id} className='flex items-center'>
              <img src={`http://localhost:3001${f.profileImage}`} alt={f.username} className='w-8 h-8 rounded-full' />
              <Link onClick={closeModal} to={`/profile/${f.username}`} className='ml-2 text-accent'>
                {f.username}
              </Link>
            </li>
          ))}
        </ul>
      </Modal>

    </>
  )
}
