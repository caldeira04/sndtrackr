import { useState } from "react";
import Modal from "../Modal";
import { Link } from "react-router-dom";
import { FollowUser } from "../../utils/types";
import { useTranslation } from "react-i18next";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface ProfileProps {
  isOwnProfile: boolean;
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
  isAdmin: boolean
}

export default function ProfileCard({ isOwnProfile, username, ownerName, actualName, profileImage, following, followers, totalReviews, averageGrade, followersList, followingList, bio, children, isAdmin }: ProfileProps) {
  const { t } = useTranslation();
  const [modalType, setModalType] = useState<"followers" | "following" | null>(null);
  const openModal = (type: "followers" | "following") => { setModalType(type); };
  const closeModal = () => { setModalType(null); };
  const profileTitle = isOwnProfile
    ? t('profile.yourTitle')
    : t('profile.title', { username: ownerName });

  return (
    <>
      <h1 className='text-accent'>
        {profileTitle}
      </h1>
      <div className='flex flex-col py-8 space-y-4'>
        <div className='flex flex-row items-center justify-center pb-4'>
          <img src={profileImage} alt='no-pic' className='w-24 rounded-full' />
          <div className="px-8">
            <h2 className='text-2xl'>{isAdmin && (
              <FontAwesomeIcon icon={faStar} className='text-yellow-400' size="2xs" />
            )} {username}</h2>
            <h3 className='text-sm opacity-50'>({t('profile.aka')} {actualName})</h3>
            <p>{t('profile.totalReviews')}: {totalReviews}</p>
            <p>{t('profile.averageGrade')}: {averageGrade}</p>
          </div>
        </div>
        <div className="pb-4">
          <p className='text-white whitespace-pre-wrap'>{bio}</p>
        </div>
        <div className="space-y-2 flex items-center justify-between">
          <div>
            <p className="cursor-pointer" onClick={() => openModal('followers')}>{t('profile.followers')}: {followers}</p>
            <p className="cursor-pointer" onClick={() => openModal('following')}>{t('profile.following')}: {following}</p>
          </div>
          <div>{children}</div>
        </div>
      </div>

      {/* Modal for followers */}
      <Modal
        isOpen={modalType === 'followers'}
        onClose={closeModal}
        title={t('profile.followers')}
      >
        <ul className="scrollbar max-h-96 overflow-y-auto px-4">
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
        title={t('profile.following')}
      >
        <ul className="scrollbar max-h-96 overflow-y-auto px-4">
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
