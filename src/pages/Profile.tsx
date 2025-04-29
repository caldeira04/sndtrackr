import { useTranslation } from 'react-i18next'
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
import Loading from '../components/Loading'
import FollowButtons from '../components/profile/FollowButtons'
import ProfileButtons from '../components/profile/ProfileButtons'

export default function Profile() {
  const { t } = useTranslation()
  const { username } = useParams()
  const [user, setUser] = useState<User | null>(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [followers, setFollowers] = useState<FollowUser[]>([])
  const [following, setFollowing] = useState<FollowUser[]>([])
  const [loggedInUserId, setLoggedInUserId] = useState<number | null>(null)
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null)
  const [isAdmin, setIsAdmin] = useState<boolean>(false)

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/account/verify`, {
          method: 'GET',
          credentials: 'include',
        })
        if (response.ok) {
          const user = await response.json()
          setIsAdmin(user.isAdmin)
        } else {
          setIsAdmin(false)
          localStorage.removeItem('user')
        }
      } catch (error) {
        console.error('Error verifying admin:', error)
        setIsAdmin(false)
        localStorage.removeItem('user')
      } finally {
        setIsLoading(false)
      }
    }
    verifyAdmin()
  }, [])

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/account/verify`, {
          method: 'GET',
          credentials: 'include',
        })
        if (response.ok) {
          const user = await response.json()
          setLoggedInUserId(user.id)
          setLoggedInUser(user.username)
        } else {
          setLoggedInUserId(null)
          setLoggedInUser(null)
          localStorage.removeItem('user')
        }
      } catch (error) {
        console.error('Error verifying authentication:', error)
        setLoggedInUserId(null)
        setLoggedInUser(null)
        localStorage.removeItem('user')
      } finally {
        setIsLoading(false)
      }
    }
    verifyAuth()
  }, [])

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

      const followersResponse = await fetch(`${API_BASE_URL}/follow/followers/${userData.id}`);
      const followingResponse = await fetch(`${API_BASE_URL}/follow/following/${userData.id}`);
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
        const followCheck = await fetch(`${API_BASE_URL}/follow/followers/${userData.id}`, {
          credentials: 'include',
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
    try {
      const method = isFollowing ? 'DELETE' : 'POST'
      const response = await fetch(`${API_BASE_URL}/follow/${user?.id}`, {
        method,
        credentials: 'include',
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

  const handleLogout = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/account/logout`, {
        method: 'POST',
        credentials: 'include',
      })
      if (!response.ok) {
        throw new Error('Failed to log out')
      }
      localStorage.removeItem('user')
      setLoggedInUserId(null)
      setLoggedInUser(null)
      navigate('/')
    } catch (error) {
      console.error('Error logging out:', error)
      setLoggedInUserId(null)
      setLoggedInUser(null)
      localStorage.removeItem('user')
      navigate('/')
    }
  }

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    console.log('Form data:', Object.fromEntries(formData))
    try {
      const response = await fetch(`${API_BASE_URL}/account/users/me`, {
        method: 'PUT',
        credentials: 'include',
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
    if (loggedInUser === username) {
      setOwnerName(loggedInUser)
    } else {
      setOwnerName(username || '')
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username, loggedInUserId])

  return (
    <>
      <Header />
      {!user ? (
        <Loading />
      ) :
        <div className='pb-20 px-4 flex flex-col lg:px-0 lg:w-1/2 lg:mx-auto xl:w-1/3'>
          <ProfileCard
            isOwnProfile={loggedInUserId === user?.id}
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
            isAdmin={isAdmin}
          >
            {loggedInUserId !== user?.id && (
              <FollowButtons
                isFollowing={isFollowing}
                isChanging={isChanging}
                handleFollow={handleFollow}
              />
            )}

            {loggedInUserId === user?.id && (
              <ProfileButtons
                handleEdit={() => setIsEditModalOpen(true)}
                handleLogout={handleLogout}
                isAdmin={user?.isAdmin}
              />

            )}
          </ProfileCard>
          {isEditModalOpen && (
            <Modal
              onClose={() => setIsEditModalOpen(false)}
              title={t('profile.editModal.title')}
              isOpen={isEditModalOpen}
            >
              <form method="POST" encType='multipart/form-data' onSubmit={handleEditSubmit} className='flex flex-col gap-4 py-4'>
                <div className='flex flex-col'>
                  <input
                    onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                    value={editForm.username}
                    type="text" placeholder={t('profile.editModal.username')}
                    className="mt-2 px-4 py-2 rounded-md border-b border-b-accent w-full"
                    name="username"
                  />
                  <input
                    onChange={(e) => setEditForm({ ...editForm, actualName: e.target.value })} value={editForm.actualName}
                    type="text"
                    placeholder={t('profile.editModal.actualName')}
                    className="mt-2 px-4 py-2 rounded-md border-b border-accent w-full"
                    name="actualName"
                  />
                  <div className="relative w-full">
                    <label
                      htmlFor="profileImage"
                      className="mt-2 text-gray-500 cursor-pointer px-4 py-2 rounded-md border-b border-b-accent flex self-start"
                    >
                      {t('profile.editModal.profileImage')}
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
                    placeholder={t('profile.editModal.bio')}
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
                  {isLoading ? t('profile.editModal.saving') : t('profile.editModal.save')}
                </button>
              </form>
            </Modal>
          )}
          <div>
            <h2 className='text-accent'>{t('profile.lastReviews')}</h2>
            <div>
              {user?.posts?.length > 0 ? (
                user.posts.map((post: Post) => (
                  <Link to={`/profile/${username}/post/${post.id}`} key={post.id} state={{ from: 'profile' }}>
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
                <p className='text-center mt-4'>{t('profile.noReviews')}</p>
              )}
            </div>
          </div>
        </div>
      }
      <Footer />
    </>
  )
}
