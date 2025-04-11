import { useParams } from "react-router-dom";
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
  createdAt: Date;
  user: User
}

interface User {
  id: number;
  username: string;
  profileImage: string;
}

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState<Post>();
  const [user, setUser] = useState<any>({});
  const timeAgo = new Date(post?.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const fetchPost = async () => {
    try {
      const response = await fetch(`http://localhost:3001/posts/${id}`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      const userResponse = await fetch(`http://localhost:3001/users/${data.userId}`);
      const userData = await userResponse.json();
      setPost(data);
      setUser(userData);
    } catch (error) {
      console.error("Error fetching post:", error);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  // jesus
  return (
    <>
      <Header />
      <div>
        <div>
          {/* profile card */}
          <div className='flex items-center space-x-4'>
            <img src={`http://localhost:3001${user?.profileImage}`} alt={user?.username} className='w-12 rounded-full' />
            <div className='flex items-center justify-between w-full'>
              <h2>{user?.username}</h2>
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
      </div>
      <Footer />
    </>
  )

}
