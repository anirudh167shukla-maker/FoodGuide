import React, { useState } from 'react';
import { Star } from 'lucide-react';

export const RatingStars = ({ rating = 0, max = 5, size = 16, interactive = false, onRatingChange }) => {
  const [hoverRating, setHoverRating] = useState(0);

  const current = hoverRating || rating;

  return (
    <div className="flex items-center gap-0.5" onMouseLeave={() => interactive && setHoverRating(0)}>
      {Array.from({ length: max }).map((_, idx) => {
        const starValue = idx + 1;
        const isFilled = starValue <= current;

        return (
          <button
            key={idx}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRatingChange && onRatingChange(starValue)}
            onMouseEnter={() => interactive && setHoverRating(starValue)}
            className={`transition-colors ${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'}`}
          >
            <Star
              size={size}
              className={`${
                isFilled
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-slate-100 text-slate-300'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};
