import { useParams, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { PostDraft } from "../utils/types";
import { API_BASE_URL } from "../config";
import UserProfileCard from "../components/posts/UserProfileCard";
import AlbumDisplay from "../components/posts/AlbumDisplay";
import SelfButtons from "../components/posts/SelfButtons";
import ShareReviewCard from "../components/posts/ShareReviewCard";
import HeaderReturn from "../components/posts/HeaderReturn";
import Loading from "../components/Loading";
import StarRating from "../components/posts/Rating";
import i18n from "i18next";
import Cookies from "js-cookie";

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState<PostDraft>();
  const [loggedInUserId, setLoggedInUserId] = useState<number | null>(null)
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [rating, setRating] = useState<number>(0);
  const [hoveredStar, setHoveredStar] = useState<number>(0);
  const location = useLocation();
  const from = location.state?.from || 'direct'
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)
  const token = Cookies.get("token")

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/account/verify`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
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
        } else {
          setLoggedInUserId(null)
          localStorage.removeItem('user')
        }
      } catch (error) {
        console.error('Error verifying authentication:', error)
        setLoggedInUserId(null)
        localStorage.removeItem('user')
      } finally {
        setIsLoading(false)
      }
    }
    verifyAuth()
  }, [])


  const fetchPost = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/posts/${id}`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      setPost(data);
      setRating(data.rating);
      setIsPageLoading(false);
    } catch (error) {
      console.error("Error fetching post:", error);
    }
  };

  useEffect(() => {
    fetchPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const lang = i18n.language

  const timeAgo = post?.createdAt
    ? new Date(post.createdAt).toLocaleDateString(lang, {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    : "";

  const submitEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    try {
      const response = await fetch(`${API_BASE_URL}/posts/${post?.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reviewText: post?.reviewText,
          rating: rating || post?.rating,
        }),
      });
      if (!response.ok) {
        setIsEditing(true);
        throw new Error("Network response was not ok");
      }
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating post:", error);
    }
  }

  const handleEdit = async () => {
    setIsEditing(true);
    setHoveredStar(rating);
  }

  const handleDelete = async () => {
    setIsLoading(true);
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/posts/${post?.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        setIsLoading(false);
        throw new Error("Network response was not ok");
      }
      setIsLoading(false);
      console.log("Post deleted successfully");
      window.location.href = "/feed";
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  }

  return (
    <>
      <Header />
      <div className="pb-20 w-full px-4 flex flex-col justify-between mx-auto md:w-1/2 lg:px-0 lg:w-1/2 xl:w-1/3">
        <HeaderReturn
          from={from}
          username={post?.user?.username}
        />
        <div>
          {isPageLoading && (
            <Loading />
          )}
          {/* profile card */}

          <UserProfileCard
            username={post?.user?.username}
            profileImage={post?.user?.profileImage}
            createdAt={timeAgo}
            isAdmin={post?.user?.isAdmin}
          />
          <AlbumDisplay
            albumLink={post?.albumLink}
            artistName={post?.artistName}
            year={post?.year}
            albumImage={post?.albumImage}
            albumName={post?.albumName}
          />
          <StarRating
            rating={post?.rating || 0}
            setRating={setRating}
            isEditing={isEditing}
            hoveredStar={hoveredStar}
            setHoveredStar={setHoveredStar}
          />
          {!post?.reviewText && !isEditing ? (
            <>
            </>
          ) : isEditing ? (
            <>
              <p className="text-accent text-4xl">“</p>

              <textarea
                value={post?.reviewText}
                onChange={(e) => setPost({ ...post, reviewText: e.target.value })}
                rows={4}
                className="border border-gray-300 rounded-md p-2 w-full"
              />
            </>
          ) : post?.reviewText && !isEditing && (
            <p className="whitespace-pre-wrap">{post?.reviewText}</p>
          )}

          {loggedInUserId === post?.user?.id && (
            <>
              <div className="absolute left-[-9999px] top-[-9999px]">
                {post && <ShareReviewCard post={post} />}
              </div>
              <SelfButtons
                handleEdit={handleEdit}
                handleDelete={handleDelete}
                isEditing={isEditing}
                isLoading={isLoading}
                submitEdit={submitEdit}
                post={post!}
              />
            </>
          )}

          {isAdmin && loggedInUserId !== post?.user?.id && (
            <SelfButtons
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              isEditing={isEditing}
              isLoading={isLoading}
              submitEdit={submitEdit}
              post={post!}
            />
          )}
        </div>
      </div >
      <Footer />
    </>
  )

}
