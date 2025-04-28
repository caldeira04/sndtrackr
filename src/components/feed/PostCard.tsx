import '../../assets/index.css'
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import i18n from 'i18next';

interface CardProps {
  id: number
  username?: string;
  profileImage?: string;
  isAdmin?: boolean;
  rating: number;
  albumImage: string;
  albumName: string;
  artistName: string;
  year: number;
  reviewText: string;
  createdAt: string;
}

export default function Card({ username, profileImage, isAdmin, rating, albumImage, albumName, artistName, year, reviewText, createdAt }: CardProps) {
  const lang = i18n.language
  const timeAgo = new Date(createdAt).toLocaleDateString(lang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
  return (
    <div className='mt-4 p-4 bg-background-secondary rounded-lg shadow-md space-y-4'>
      {/* profile card */}
      {username && profileImage ? (
        <div className='flex items-center space-x-4'>
          <img src={profileImage} alt='no-pic' className='w-12 rounded-full' />
          <div className='flex items-center justify-between w-full'>
            <div>
              <h2>{isAdmin && (
                <FontAwesomeIcon icon={faStar} className='text-yellow-400' size="2xs" />
              )} {username}</h2>
              <div>
                {[...Array(5)].map((_, index) => (
                  <FontAwesomeIcon key={index} icon={faStar} className={index < rating ? 'text-accent' : 'text-main'} />
                ))}
              </div>
            </div>
            <p className='opacity-50 text-xs'>{timeAgo}</p>
          </div>
        </div>

      ) : (
        <div className='flex items-center justify-between'>
          <div>
            {[...Array(5)].map((_, index) => (
              <FontAwesomeIcon key={index} icon={faStar} className={index < rating ? 'text-accent' : 'text-main'} />
            ))}
          </div>
          <p className='opacity-50 text-xs'>{timeAgo}</p>
        </div>
      )
      }
      {/* album card */}
      <div className='flex items-center space-x-4'>
        <img src={albumImage} alt={albumName} className='w-16' />
        <div>
          <h3>{albumName}</h3>
          <p className='opacity-50 text-xs'>{artistName} ({year})</p>
        </div>
      </div>
      {!reviewText ? (
        <>
        </>
      ) : (
        <div>
          <p className='text-accent text-4xl'>“</p>
          <p className='text-white whitespace-pre-wrap'>{reviewText}</p>
        </div>
      )}
    </div>
  )
}

