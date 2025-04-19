import { Link } from "react-router-dom"

interface HeaderReturnProps {
  from: string
  username?: string
}

export default function HeaderReturn({ from, username }: HeaderReturnProps) {
  return (
    <div className="pb-4">
      {from === 'feed' ? (
        <Link to="/feed" className="text-accent">
          <span className="text-accent">←</span> return to feed
        </Link>
      ) : (
        <Link to={`/profile/${username}`} className="text-accent">
          <span className="text-accent">←</span> return to profile
        </Link>
      )}
    </div>
  )
}
