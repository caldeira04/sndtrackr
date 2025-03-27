import '../assets/index.css'
import Header from '../components/Header'
import Card from '../components/feed/PostCard'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
export default function Feed() {

  // Hardcoding data is becoming messy, will start working on the backend

  return (
    <>
      <Header />
      <div className='p-4 pb-16'>
        <h2 className='text-accent'>friend's activity</h2>
        <div>
          {posts.map((post) => (
            <Link to={`/post/${post.id}`} key={post.id}>
              <Card
                key={post.id}
                id={post.id}
                username={post.username}
                profileImage={post.profileImage}
                rating={post.rating}
                albumImage={post.albumImage}
                albumTitle={post.albumTitle}
                artist={post.artist}
                year={post.year}
                reviewText={post.reviewText}
                timeAgo={post.timeAgo}
              />
            </Link>
          ))}
        </div>
        <Footer />
      </div>
    </>
  )
}
