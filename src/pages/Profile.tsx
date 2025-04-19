import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PostCard from '../components/feed/PostCard'
import ProfileCard from '../components/profile/ProfileCard'
import Modal from '../components/Modal'
import { FollowUser, Post, User } from '../utils/types'
import { API_BASE_URL } from '../config'

export default function Profile() {
  const { username } = useParams()
  const [user, setUser] = useState<User | null>(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [followers, setFollowers] = useState<FollowUser[]>([])
  const [following, setFollowing] = useState<FollowUser[]>([])
  const getLoggedInUserId = () => {
    try {
      const userData = localStorage.getItem('user')
      return userData ? JSON.parse(userData).id || null : null
    } catch (error) {
      console.error('Error parsing user data from localStorage:', error)
      return null
    }
  }
  const [loggedInUserId, setLoggedInUserId] = useState(getLoggedInUserId())
  const getLoggedInUser = () => {
    try {
      const userData = localStorage.getItem('user')
      return userData ? JSON.parse(userData).username || null : null
    } catch (error) {
      console.error('Error parsing user data from localStorage:', error)
      return null
    }
  }
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editForm, setEditForm] = useState({
    username: '',
    actualName: '',
    fileName: 'No file selected',
    bio: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isChanging, setIsChanging] = useState(false)
  const [ownerName, setOwnerName] = useState('')

  const navigate = useNavigate()

  const fetchUser = async () => {
    try {
      if (!username) {
        console.error('No username provided');
        setUser(null);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/users/${username}`, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.status}`);
      }
      const userData = await response.json();

      if (!userData || !userData.id) {
        throw new Error('User data invalid or missing id');
      }

      const postsResponse = await fetch(`${API_BASE_URL}/posts?userId=${userData.id}`);
      if (!postsResponse.ok) {
        throw new Error('Failed to fetch posts');
      }
      const postsData = await postsResponse.json();
      userData.posts = postsData.sort((a: Post, b: Post) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      const averageGrade = postsData.reduce((acc: number, post: Post) => acc + post.rating, 0) / postsData.length || 0;
      userData.totalReviews = postsData.length;
      userData.averageGrade = averageGrade.toFixed(1);

      const followersResponse = await fetch(`${API_BASE_URL}/followers/${userData.id}`);
      const followingResponse = await fetch(`${API_BASE_URL}/following/${userData.id}`);
      const followersList = await followersResponse.json();
      const followingList = await followingResponse.json();
      userData.followers = followersList.length;
      userData.following = followingList.length;
      setUser(userData);
      setFollowers(followersList);
      setFollowing(followingList);

      setEditForm({
        username: userData.username,
        actualName: userData.actualName,
        fileName: 'No file selected',
        bio: userData.bio
      });

      const token = localStorage.getItem('token');
      if (token && loggedInUserId) {
        const followCheck = await fetch(`${API_BASE_URL}/followers/${userData.id}`, {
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
    setIsChanging(true)
    const loggedInUser = getLoggedInUser()
    try {
      const method = isFollowing ? 'DELETE' : 'POST'
      const response = await fetch(`${API_BASE_URL}/follow/${user?.id}`, {
        method,
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
      })
      if (!response.ok) {
        setIsChanging(false)
        throw new Error('Error when trying to follow/unfollow')
      }
      setIsFollowing(!isFollowing)
      setFollowers(prev =>
        isFollowing
          ? prev.filter(f => f.id !== loggedInUserId)
          : [...prev, { id: loggedInUserId, username: loggedInUser, profileImage: '' }]
      )
      setUser(prev => prev ? { ...prev, followers: isFollowing ? prev.followers - 1 : prev.followers + 1 } : prev)
    } catch (error) {
      console.error('Error following/unfollowing user:', error)
    } finally {
      setIsChanging(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    setLoggedInUserId(null)
    navigate('/')
  }

  const handleEditSubmit = async (e: React.FormEvent) => {
    setIsLoading(true)
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    console.log('Form data:', Object.fromEntries(formData))
    try {
      const response = await fetch(`${API_BASE_URL}/users/me`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        setIsLoading(false)
        throw new Error(errorData.message || 'Failed to update profile')
      }

      const updatedUser = await response.json()
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setIsEditModalOpen(false)
      setIsLoading(false)
    } catch (error) {
      console.error('Error updating profile:', error)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUser()
    const loggedInUser = getLoggedInUser()
    if (loggedInUser === username) {
      setOwnerName('your')
    } else {
      setOwnerName(`${username}'s`)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        <div className="flex items-center justify-center h-screen">
          <div className="w-10 h-10 border-4 border-t-transparent border-accent rounded-full animate-spin"></div>
        </div>
      ) :
        <div className='pb-20 px-4 flex flex-col lg:px-0 lg:w-1/2 lg:mx-auto xl:w-1/3'>
          <ProfileCard
            username={user?.username}
            ownerName={ownerName}
            actualName={user?.actualName}
            profileImage={user?.profileImage}
            following={user?.following}
            followers={user?.followers}
            totalReviews={user?.totalReviews}
            averageGrade={user?.averageGrade}
            followersList={followers}
            followingList={following}
            bio={user?.bio}
          >
            {loggedInUserId !== user?.id && (
              <button
                onClick={handleFollow}
                className={`cursor-pointer bg-black  border py-2 px-4 rounded ${isFollowing ? 'border border-accent text-accent' : 'font-bold text-white'} ${isChanging ? 'cursor-not-allowed text-gray-500 border-gray-500 font-normal' : ''}`}
                disabled={isChanging}
              >
                {isChanging ? isFollowing ? 'unfollowing...' : 'following...' : isFollowing ? 'unfollow' : 'follow'}
              </button>
            )}

            {loggedInUserId === user?.id && (
              <div className='flex gap-2'>
                <button
                  className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
                  onClick={() => setIsEditModalOpen(true)}>
                  edit profile
                </button>
                <button
                  className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
                  onClick={handleLogout}
                >
                  logout
                </button>
              </div>
            )}
          </ProfileCard>
          {isEditModalOpen && (
            <Modal
              onClose={() => setIsEditModalOpen(false)}
              title='edit profile'
              isOpen={isEditModalOpen}
            >
              <form onSubmit={handleEditSubmit} className='flex flex-col gap-4 py-4'>
                <div className='flex flex-col'>
                  <input
                    onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                    value={editForm.username}
                    type="text" placeholder="username"
                    className="mt-2 px-4 py-2 rounded-md border-b border-b-accent w-full"
                    name="username"
                  />
                  <input
                    onChange={(e) => setEditForm({ ...editForm, actualName: e.target.value })} value={editForm.actualName}
                    type="text"
                    placeholder="actual name"
                    className="mt-2 px-4 py-2 rounded-md border-b border-accent w-full"
                    name="actualName"
                  />
                  <div className="relative w-full">
                    <label
                      htmlFor="profileImage"
                      className="mt-2 text-gray-500 cursor-pointer px-4 py-2 rounded-md border-b border-b-accent flex self-start"
                    >
                      upload new profile image
                      <input
                        id="profileImage"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          setEditForm({ ...editForm, fileName: file ? file.name : 'No file selected.' })
                        }}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        name="profileImage"
                      />

                    </label>
                  </div>
                  <span className="text-gray-500">{editForm.fileName}</span>
                  <textarea
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })} value={editForm.bio}
                    placeholder="bio"
                    className="mt-2 px-4 py-2 rounded-md border-b border-b-accent w-full"
                    name="bio"
                    rows={4}
                  />
                </div>
                <button
                  type='submit'
                  className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
                  disabled={isLoading}
                >
                  {isLoading ? 'saving...' : 'save changes'}
                </button>
              </form>
            </Modal>
          )}
          <div>
            <h2 className='text-accent'>last reviews from this user</h2>
            <div className='pb-16'>
              {user?.posts?.length > 0 ? (
                user.posts.map((post: Post) => (
                  <Link to={`/post/${post.id}`} key={post.id} state={{ from: 'profile' }}>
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
        </div>
      }
      <Footer />
    </>
  )
}
