import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PostCard from '../components/feed/PostCard'
import ProfileCard from '../components/profile/ProfileCard'

interface User {
  id: number
  username: string
  actualName: string
  profileImage: string
  following: number
  followers: number
  totalReviews: number
  averageGrade: number
  posts: Post[]
}

interface Post {
  id: number
  rating: number
  albumImage: string
  albumName: string
  artistName: string
  year: number
  reviewText: string
  createdAt: string
}

interface FollowUser {
  id: number
  username: string
  profileImage: string
}

export default function Profile() {
  const { username } = useParams()
  const [user, setUser] = useState<User | null>(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [followers, setFollowers] = useState<FollowUser[]>([])
  const [following, setFollowing] = useState<FollowUser[]>([])
  const getLoggedInUserId = () => JSON.parse(localStorage.getItem('user') || '{}')?.id
  const [loggedInUserId, setLoggedInUserId] = useState(getLoggedInUserId())
  const getLoggedInUser = () => JSON.parse(localStorage.getItem('user') || '{}')?.username

  const navigate = useNavigate()

  const fetchUser = async () => {
    try {
      if (!username) {
        console.error('No username provided');
        setUser(null);
        return;
      }

      const response = await fetch(`https://backend-sndtrackr.vercel.app/users/${username}`, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.status}`);
      }
      const userData = await response.json();

      if (!userData || !userData.id) {
        throw new Error('User data invalid or missing id');
      }

      const postsResponse = await fetch(`https://backend-sndtrackr.vercel.app/posts?userId=${userData.id}`);
      if (!postsResponse.ok) {
        throw new Error('Failed to fetch posts');
      }
      const postsData = await postsResponse.json();
      userData.posts = postsData.sort((a: Post, b: Post) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      const averageGrade = postsData.reduce((acc: number, post: Post) => acc + post.rating, 0) / postsData.length || 0;
      userData.totalReviews = postsData.length;
      userData.averageGrade = averageGrade.toFixed(1);

      const followersResponse = await fetch(`https://backend-sndtrackr.vercel.app/followers/${userData.id}`);
      const followingResponse = await fetch(`https://backend-sndtrackr.vercel.app/following/${userData.id}`);
      const followersList = await followersResponse.json();
      const followingList = await followingResponse.json();
      userData.followers = followersList.length;
      userData.following = followingList.length;
      setUser(userData);
      setFollowers(followersList);
      setFollowing(followingList);

      const token = localStorage.getItem('token');
      if (token && loggedInUserId) {
        const followCheck = await fetch(`https://backend-sndtrackr.vercel.app/followers/${userData.id}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        const followersData = await followCheck.json();
        setIsFollowing(followersData.some((f: FollowUser) => f.id === loggedInUserId));
      } else {
        setIsFollowing(false);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      setUser(null);
    }
  };

  const handleFollow = async () => {
    const loggedInUser = getLoggedInUser()
    try {
      const method = isFollowing ? 'DELETE' : 'POST'
      const response = await fetch(`https://backend-sndtrackr.vercel.app/follow/${user?.id}`, {
        method,
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
      })
      if (!response.ok) throw new Error('Error when trying to follow/unfollow')
      setIsFollowing(!isFollowing)
      setFollowers(prev =>
        isFollowing
          ? prev.filter(f => f.id !== loggedInUserId)
          : [...prev, { id: loggedInUserId, username: loggedInUser, profileImage: '' }]
      )
      setUser(prev => prev ? { ...prev, followers: isFollowing ? prev.followers - 1 : prev.followers + 1 } : prev)
    } catch (error) {
      console.error('Error following/unfollowing user:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    setLoggedInUserId(null)
    navigate('/')
  }

  useEffect(() => {
    fetchUser()
  }, [username, loggedInUserId])

  useEffect(() => {
    const handleStorageChange = () => {
      const newLoggedInUserId = getLoggedInUserId()
      if (newLoggedInUserId !== loggedInUserId) {
        setLoggedInUserId(newLoggedInUserId)
      }
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [loggedInUserId])

  return (
    <>
      <Header />
      {!user ? (
        <p className='text-xl flex justify-center items-center'>Loading...</p>
      ) :
        <>
          <ProfileCard
            username={user?.username}
            actualName={user?.actualName}
            profileImage={user?.profileImage}
            following={user?.following}
            followers={user?.followers}
            totalReviews={user?.totalReviews}
            averageGrade={user?.averageGrade}
            followersList={followers}
            followingList={following}
          >
            {loggedInUserId !== user?.id && (
              <button
                onClick={handleFollow}
                className={`cursor-pointer bg-black  border py-2 px-4 rounded ${isFollowing ? 'border border-accent text-accent' : 'font-bold text-white'}`}
              >
                {isFollowing ? 'unfollow' : 'follow'}
              </button>
            )}

            {loggedInUserId === user?.id && (
              <button
                className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
                onClick={handleLogout}
              >
                logout
              </button>
            )}
          </ProfileCard>
          <div>
            <h2 className='text-accent'>last reviews from this user</h2>
            <div className='pb-16'>
              {user?.posts?.length > 0 ? (
                user.posts.map((post: Post) => (
                  <Link to={`/post/${post.id}`} key={post.id}>
                    <PostCard
                      id={post.id}
                      rating={post.rating}
                      albumImage={post.albumImage}
                      albumName={post.albumName}
                      artistName={post.artistName}
                      year={post.year}
                      reviewText={post.reviewText}
                      createdAt={post.createdAt}
                    />
                  </Link>
                ))
              ) : (
                <p className='text-center mt-4'>this user has no reviews yet</p>
              )}
            </div>
          </div>
        </>
      }
      <Footer />
    </>
  )
}
