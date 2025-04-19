import { useParams, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { PostDraft } from "../utils/types";
import { API_BASE_URL } from "../config";

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState<PostDraft>();
  const getLoggedInUserId = () => JSON.parse(localStorage.getItem('user') || '{}')?.id
  const loggedInUserId = getLoggedInUserId();
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [rating, setRating] = useState<number>(0);
  const [hoveredStar, setHoveredStar] = useState<number>(rating);
  const location = useLocation();
  const from = location.state?.from || 'direct'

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

  const timeAgo = post?.createdAt
    ? new Date(post.createdAt).toLocaleDateString("en-US", {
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
      <div className="w-full px-4 flex flex-col justify-between mx-auto md:w-1/2 lg:px-0 lg:w-1/2 xl:w-1/3">
        <div className="pb-4">
          {from === 'feed' ? (
            <Link to="/feed" className="text-accent">
              <span className="text-accent">←</span> return to feed
            </Link>
          ) : (
            <Link to={`/profile/${post?.user?.username}`} className="text-accent">
              <span className="text-accent">←</span> return to profile
            </Link>
          )}
        </div>
        <div>
          {isPageLoading && (
            <div className="flex items-center justify-center h-screen">
              <div className="w-10 h-10 border-4 border-t-transparent border-accent rounded-full animate-spin"></div>
            </div>
          )}
          {/* profile card */}

          <div className='flex items-center justify-between space-x-4'>
            <Link to={`/profile/${post?.user?.username}`}>
              <div className='flex items-center gap-4 w-full'>
                <img src={post?.user?.profileImage} alt='no-pic' className='w-12 rounded-full' />
                <h2>{post?.user?.username}</h2>
              </div>
            </Link>
            <p className="opacity-50 text-sm">{timeAgo}</p>
          </div>
          <a href={post?.albumLink} target="_blank" className='flex flex-col items-center gap-4'>
            <p className="opacity-50 text-sm">{post?.artistName} ({post?.year})</p>
            <img src={post?.albumImage} alt={post?.albumName} className='w-40' />
            <h3>{post?.albumName}</h3>
            <p className="text-accent hover:underline">click to open on spotify</p>
          </a>
          <div className='flex flex-col p-4 space-y-2'>

            <div className='flex items-center justify-center w-full p-4'>
              {isEditing ? (
                [...Array(5)].map((_, index) => {
                  const starValue = index + 1
                  return (
                    <label key={starValue} className='cursor-pointer'>
                      <input
                        type="radio"
                        name="rating"
                        value={starValue}
                        className='hidden'
                        onChange={() => setRating(starValue)}
                        required
                      />
                      <FontAwesomeIcon
                        onMouseEnter={() => setHoveredStar(starValue)}
                        onMouseLeave={() => setHoveredStar(rating)}
                        icon={faStar}
                        className={`text-2xl transition-colors duration-200 ${hoveredStar || rating >= starValue ? 'text-accent' : 'text-main'}
                            ${hoveredStar >= starValue ? 'text-accent' : 'text-white'} `}
                      />
                    </label>
                  )
                })
              ) : (
                [...Array(5)].map((_, index) => (
                  <FontAwesomeIcon
                    key={index}
                    icon={faStar}
                    className={`text-2xl ${index < Number(rating) ? 'text-accent' : 'text-main'}`} />
                ))
              )}
            </div>
            <p className='text-accent text-4xl'>“</p>
            {isEditing ? (
              <textarea
                value={post?.reviewText}
                onChange={(e) => setPost({ ...post, reviewText: e.target.value })}
                rows={4}
                className="border border-gray-300 rounded-md p-2 w-full"
              />
            ) : (
              <p className="whitespace-pre-wrap">{post?.reviewText}</p>
            )}
          </div>
        </div>
        {loggedInUserId === post?.user?.id && (
          <div className="self-end gap-2 flex flex-row">
            {isEditing ? (
              <button onClick={(e) => submitEdit(e)} disabled={isLoading} className={`border border-white text-white px-4 py-2 rounded-md mt-4 cursor-pointer`}>
                submit review
              </button >

            ) : (
              <button onClick={handleEdit} disabled={isLoading} className={`border border-white text-white px-4 py-2 rounded-md mt-4 cursor-pointer ${isLoading ? 'cursor-not-allowed bg-gray-600' : ''}`}>
                edit review
              </button >

            )}
            <button onClick={handleDelete} disabled={isLoading} className={`bg-red-500 text-white px-4 py-2 rounded-md mt-4 cursor-pointer ${isLoading ? 'cursor-not-allowed bg-gray-600' : ''}`}>
              {isLoading ? 'deleting review...' : 'delete review'}
            </button >
          </div>
        )}
      </div >
      <Footer />
    </>
  )

}
