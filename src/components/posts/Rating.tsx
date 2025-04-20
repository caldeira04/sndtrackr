import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

interface StarRatingProps {
  rating: number;
  setRating?: (rating: number) => void;
  isEditing?: boolean;
  hoveredStar?: number;
  setHoveredStar?: (value: number) => void;
}

export default function StarRating({ rating, setRating, isEditing = false, hoveredStar = 0, setHoveredStar, }: StarRatingProps) {
  const [selected, setSelected] = useState<number>(0);
  return (
    <div className='flex items-center justify-center w-full p-4'>
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        const isFilled = hoveredStar ? starValue <= hoveredStar : starValue <= Number(rating);

        if (isEditing && setRating && setHoveredStar) {
          return (
            <label key={starValue} className='cursor-pointer'>
              <input
                type="radio"
                name="rating"
                value={starValue}
                className="hidden"
                onChange={() => {
                  setRating(starValue)
                  setSelected(starValue)
                }}
              />
              <FontAwesomeIcon
                icon={faStar}
                onMouseEnter={() => setHoveredStar(starValue)}
                onMouseLeave={() => setHoveredStar(selected)}
                className={`text-2xl transition-colors duration-200 ${isFilled ? 'text-accent' : 'text-main'}`}
              />
            </label>
          );
        }

        return (
          <FontAwesomeIcon
            key={starValue}
            icon={faStar}
            className={`text-2xl ${starValue <= selected || starValue <= Number(rating) ? 'text-accent' : 'text-main'}`}
          />
        );
      })}
    </div>
  );
}

