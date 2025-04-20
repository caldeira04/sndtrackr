interface FollowButtonsProps {
  isFollowing: boolean;
  isChanging: boolean;
  handleFollow: () => void;
}

export default function FollowButtons({ isFollowing, isChanging, handleFollow }: FollowButtonsProps) {
  return (

    <button
      onClick={handleFollow}
      className={`cursor-pointer bg-black  border py-2 px-4 rounded ${isFollowing ? 'border border-accent text-accent' : 'font-bold text-white'} ${isChanging ? 'cursor-not-allowed text-gray-500 border-gray-500 font-normal' : ''}`}
      disabled={isChanging}
    >
      {isChanging ? isFollowing ? 'unfollowing...' : 'following...' : isFollowing ? 'unfollow' : 'follow'}
    </button>
  )
}
