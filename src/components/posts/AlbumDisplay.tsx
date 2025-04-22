import { useTranslation } from "react-i18next";

interface AlbumDisplayProps {
  albumLink?: string;
  artistName?: string;
  year?: number;
  albumImage?: string;
  albumName?: string;
}

export default function AlbumDisplay({ albumLink, artistName, year, albumImage, albumName }: AlbumDisplayProps) {
  const { t } = useTranslation()
  return (
    <a href={albumLink} target="_blank" className='flex flex-col items-center gap-4'>
      <p className="opacity-50 text-sm">{artistName} ({year})</p>
      <img src={albumImage} alt={albumName} className='w-40' />
      <h3>{albumName}</h3>
      <p className="text-accent hover:underline">{t('post.clickToOpen')}</p>
    </a>
  )
}
