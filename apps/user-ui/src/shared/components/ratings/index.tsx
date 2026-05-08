import React, { FC } from "react";
import { Star, StarHalf } from "lucide-react";

type Props = {
  rating: number;
};

const Ratings: FC<Props> = ({ rating }) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {

      stars.push(
        <Star key={`star-${i}`} size={16} fill="#facc15" className="text-yellow-400" />
      );
    } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {

      stars.push(
        <StarHalf key={`half-${i}`} size={16} fill="#facc15" className="text-yellow-400" />
      );
    } else {

      stars.push(
        <Star key={`empty-${i}`} size={16} className="text-gray-300" />
      );
    }
  }

  return <div className="flex gap-1">{stars}</div>;
};

export default Ratings;
