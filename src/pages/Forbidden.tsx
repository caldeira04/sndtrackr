import { useNavigate } from "react-router-dom"

export default function Forbidden() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold text-accent">403 Forbidden</h1>
      <p className="mt-4 text-lg text-gray-500">You do not have permission to access this page.</p>
      <p className="mt-2 text-lg text-gray-500">Please contact the administrator if you believe this is an error.</p>
      <button
        className="cursor-pointer bg-accent hover:bg-accent-hover text-black mt-4 px-6 py-3 rounded-md transition-colors"
        onClick={() => navigate(`/profile/${user.username}`)}>
        return to profile
      </button>
    </div>
  )
}
