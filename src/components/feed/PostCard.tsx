import '../../assets/index.css'

import React from 'react';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// Definindo a interface para os props
interface CardProps {
  username: string;
  profileImage: string;
  rating: number;
  albumImage: string;
  albumTitle: string;
  albumSubtitle: string;
  reviewText: string;
  timeAgo: string;
}

const Card: React.FC<CardProps> = ({
  username,
  profileImage,
  rating,
  albumImage,
  albumTitle,
  albumSubtitle,
  reviewText,
  timeAgo,
}) => {
  return (
    <div className='mt-4 p-4 bg-background-secondary rounded-lg shadow-md space-y-4'>
      {/* profile card */}
      <div className='flex items-center space-x-4'>
        <img src={profileImage} alt={username} className='w-12 rounded-full' />
        <div className='flex items-center justify-between w-full'>
          <div>
            <h2>{username}</h2>
            <div>
              {[...Array(5)].map((_, index) => (
                <FontAwesomeIcon key={index} icon={faStar} className={index < rating ? 'text-accent' : 'text-main'} />
              ))}
            </div>
          </div>
          <p className='opacity-50 text-xs'>{timeAgo}</p>
        </div>
      </div>
      {/* album card */}
      <div className='flex items-center space-x-4'>
        <img src={albumImage} alt={albumTitle} className='w-16' />
        <div>
          <h3>{albumTitle}</h3>
          <p className='opacity-50 text-xs'>{albumSubtitle}</p>
        </div>
      </div>
      <div>
        <p className='text-accent text-4xl'>“</p>
        <p>{reviewText}</p>
      </div>
    </div>
  )
}

export default Card;
