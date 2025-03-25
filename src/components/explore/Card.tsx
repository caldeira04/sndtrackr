
interface CardProps {
  artist: string;
  album: string;
  year: number;
  genre: string;
  albumCover: string;
}

export default function Card({ artist, album, year, genre, albumCover }: CardProps) {
  return (
    <div className='mt-4 bg-background-secondary rounded-lg shadow-md space-y-4'>
      <div className='flex items-center h-[7.5rem] rounded-r-lg'>
        <img src={albumCover} alt={album} className="m-0 p-0 h-[7.5rem]" />
        <div className='flex flex-col justify-between w-full p-4'>
          <p className='opacity-50 text-xs'>{artist} ({year})</p>
          <h3>{album}</h3>
          <p>{genre}</p>
        </div>
      </div>
    </div>


  )
}
