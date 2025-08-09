import { Link } from "react-router-dom"
import { Notification } from "../../utils/types"
import { Trans } from "react-i18next"
import { useState } from "react"
import Modal from "../Modal"
import { API_BASE_URL } from "../../config"

interface NotificationCardProps {
  notifications: Notification[]
}

export default function NotificationCard({ notifications }: NotificationCardProps) {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false)
  const [email, setEmail] = useState("")
  const handleModalOpen = () => {
    setIsEmailModalOpen(true)
  }

  const handleEmailSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      const response = await fetch(`${API_BASE_URL}/account/reset-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email }),
      })
      if (!response.ok) {
        throw new Error("Failed to send reset email")
      }
      console.log(response.body)
    } catch (error) {
      console.error("Error sending reset email:", error)
    }

    setIsEmailModalOpen(false)
  }

  return (
    <ul className="flex flex-col w-full gap-1">
      {notifications.map((notification) => {
        const followerName = notification.fromUser.username
        return (
          <li
            key={notification.id}
            className={`border-accent border rounded-lg ${notification.seen ? 'bg-black' : 'bg-background-secondary'}`}
          >
            {notification.type === "FOLLOW" && (
              <Link to={`/profile/${notification.fromUser.username}`}>
                <div className="flex items-center p-2 rounded-lg">
                  <img
                    src={notification.fromUser.profileImage}
                    alt="no-pic"
                    className="w-10 h-10 rounded-full mr-4"
                  />
                  <p>
                    <Trans
                      i18nKey="notifications.startFollowing"
                      values={{ followerName }}
                      components={{ bold: <span className="font-bold" /> }}
                    />
                  </p>
                </div>
              </Link>
            )}
            {notification.type === "EMAIL-RESET" && (
              <>
                <div onClick={handleModalOpen} className="cursor-pointer flex items-center p-2 rounded-lg">
                  <span className="flex items-center mr-4">
                    {notification.fromUser.id === 0 && (
                      <h2 className="font-bold text-accent">sndtrackr</h2>
                    )}
                  </span>
                  <p>
                    {notification.message}
                  </p>
                </div>
                <span className="ml-auto">
                  {isEmailModalOpen && (
                    <Modal
                      onClose={() => setIsEmailModalOpen(false)}
                      title="reset email"
                      isOpen={isEmailModalOpen}
                    >
                      <form onSubmit={handleEmailSubmit} className="flex flex-row items-center justify-center gap-3 w-full h-full py-4">
                        <input
                          type="email"
                          placeholder="enter your email"
                          className="p-2 border border-gray-300 rounded w-fit"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <button
                          type="submit"
                          className="p-2 text-black bg-accent hover:opacity-50 rounded transition-colors cursor-pointer w-fit"
                        >save email

                        </button>
                      </form>
                    </Modal>
                  )}
                </span>
              </>
            )}
          </li>
        )
      })}
    </ul>
  )
}
