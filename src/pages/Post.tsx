import { Navigator, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

interface Post {
  id: number;
  rating: number;
  albumImage: string;
  albumName: string;
  artistName: string;
  year: number;
  reviewText: string;
  createdAt: string;
  user: {
    id: number;
    username: string;
    profileImage: string;
  }
}

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState<Post | undefined>(undefined);
  const getLoggedInUserId = () => JSON.parse(localStorage.getItem('user') || '{}')?.id
  const loggedInUserId = getLoggedInUserId();

  const fetchPost = async () => {
    try {
      const response = await fetch(`https://backend-sndtrackr.vercel.app/posts/${id}`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      setPost(data);
    } catch (error) {
      console.error("Error fetching post:", error);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  const timeAgo = post?.createdAt
    ? new Date(post.createdAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    : "";

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }
    try {
      const response = await fetch(`https://backend-sndtrackr.vercel.app/posts/${post?.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      console.log("Post deleted successfully");
      window.location.href = "/feed";
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  }

  return (
    <>
      <Header />
      <div className="w-full px-4 flex flex-col justify-between">
        <div>
          {/* profile card */}
          <div className='flex items-center space-x-4'>
            <img src={post?.user?.profileImage} alt={post?.user?.username} className='w-12 rounded-full' />
            <div className='flex items-center justify-between w-full'>
              <h2>{post?.user?.username}</h2>
              <p className="opacity-50 text-sm">{timeAgo}</p>
            </div>
          </div>
          <div className='flex items-center justify-center w-full p-4'>
            {[...Array(5)].map((_, index) => (
              <FontAwesomeIcon key={index} icon={faStar} className={index < Number(post?.rating) ? 'text-accent' : 'text-main'} />
            ))}
          </div>
          <div className='flex flex-col items-center gap-4'>
            <p className="opacity-50 text-sm">{post?.artistName} ({post?.year})</p>
            <img src={post?.albumImage} alt={post?.albumName} className='w-40' />
            <h3>{post?.albumName}</h3>
          </div>
          <div className='flex flex-col p-4 space-y-2'>
            <p className='text-accent text-4xl'>“</p>
            <p>{post?.reviewText}</p>
          </div>
        </div>
        {loggedInUserId === post?.user.id && (
          <button onClick={handleDelete} className="self-end bg-red-500 text-white px-4 py-2 rounded-md mt-4 cursor-pointer">
            delete review
          </button >
        )}
      </div>
      <Footer />
    </>
  )

}
