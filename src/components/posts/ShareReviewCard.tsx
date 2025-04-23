import { PostDraft } from "../../utils/types";
import StarRating from "./Rating";

interface ShareReviewCardProps {
  post: PostDraft;
}

export default function ShareReviewCard({ post }: ShareReviewCardProps) {
  return (
    <>
      <div id="share-review-card" className="w-[300px] h-[550px] flex flex-col mx-auto bg-background-secondary items-center justify-center">
        <img src={post?.albumImage} alt={post?.albumName} className="w-[250px] h-[250px] drop-shadow-xl rounded-md" />
        <div className="font-bold text-center w-[250px] text-2xl mt-4">
          {post?.albumName}
        </div>

        <div className="text-lg mt-2 w-[250px] text-center">
          {post?.artistName} ({post?.year})
        </div>

        <div className="mt-2">
          <StarRating
            rating={post?.rating || 0}
            setRating={() => { }}
            isEditing={false}
            hoveredStar={0}
            setHoveredStar={() => { }}
          />
        </div>
        <div className="text-sm text-accent mt-2">
          sndtrackr
        </div>
      </div>
    </>
  )
}
