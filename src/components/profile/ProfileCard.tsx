import { useState } from "react";
import Modal from "../Modal";
import { Link } from "react-router-dom";
import { FollowUser } from "../../utils/types";

interface ProfileProps {
  username: string;
  ownerName: React.ReactNode;
  actualName: string;
  profileImage: string;
  following: number;
  followers: number;
  totalReviews: number;
  averageGrade: number;
  followersList?: FollowUser[];
  followingList?: FollowUser[];
  bio?: string;
  children: React.ReactNode;
}

export default function ProfileCard({ username, ownerName, actualName, profileImage, following, followers, totalReviews, averageGrade, followersList, followingList, bio, children }: ProfileProps) {

  const [modalType, setModalType] = useState<"followers" | "following" | null>(null);
  const openModal = (type: "followers" | "following") => { setModalType(type); };
  const closeModal = () => { setModalType(null); };

  return (
    <>
      <h1 className='text-accent'>{ownerName} profile</h1>
      <div className='flex flex-col py-8 space-y-4'>
        <div className='flex flex-row items-center justify-center pb-4'>
          <img src={profileImage} alt='no-pic' className='w-24 rounded-full' />
          <div className="px-8">
            <h2 className='text-2xl'>{username}</h2>
            <h3 className='text-sm opacity-50'>(a.k.a. {actualName})</h3>
            <p>total reviews: {totalReviews}</p>
            <p>average grading: {averageGrade}</p>
          </div>
        </div>
        <div className="pb-4">
          <p className='text-white whitespace-pre-wrap'>{bio}</p>
        </div>
        <div className="space-y-2 flex items-center justify-between">
          <div>
            <p className="cursor-pointer" onClick={() => openModal('followers')}>followers: {followers}</p>
            <p className="cursor-pointer" onClick={() => openModal('following')}>following: {following}</p>
          </div>
          <div>{children}</div>
        </div>
      </div>

      {/* Modal for followers */}
      <Modal
        isOpen={modalType === 'followers'}
        onClose={closeModal}
        title="followers"
      >
        <ul>
          {followersList?.map(f => (
            <Link onClick={closeModal} to={`/profile/${f.username}`} className='ml-2 text-accent'>
              <li key={f.id} className='flex items-center gap-4 border border-accent p-2 rounded-lg'>
                <img src={f.profileImage} alt='no-pic' className='w-8 h-8 rounded-full' />
                <p>{f.username}</p>
              </li>
            </Link>
          ))}
        </ul>
      </Modal>

      {/* Modal for following */}

      <Modal
        isOpen={modalType === 'following'}
        onClose={closeModal}
        title="following"
      >
        <ul>
          {followingList?.map(f => (
            <Link onClick={closeModal} to={`/profile/${f.username}`} className='ml-2 text-accent'>
              <li key={f.id} className='flex items-center gap-4 border border-accent p-2 rounded-lg'>
                <img src={f.profileImage} alt='no-pic' className='w-8 h-8 rounded-full' />
                {f.username}
              </li>
            </Link>
          ))}
        </ul>
      </Modal>

    </>
  )
}
