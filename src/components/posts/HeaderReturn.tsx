import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

interface HeaderReturnProps {
  from: string
  username?: string
}

export default function HeaderReturn({ from, username }: HeaderReturnProps) {
  const { t } = useTranslation()
  return (
    <div className="pb-4">
      {from === 'feed' ? (
        <Link to="/feed" className="text-accent">
          <span className="text-accent">←</span>{t('post.buttons.returnToFeed')}
        </Link>
      ) : (
        <Link to={`/profile/${username}`} className="text-accent">
          <span className="text-accent">←</span>{t('post.buttons.returnToProfile')}
        </Link>
      )}
    </div>
  )
}
