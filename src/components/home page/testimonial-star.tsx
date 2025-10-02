import { FaStar } from "react-icons/fa";

type Props = {
  rating: number;
  setRating?: (value: number) => void; 
};

export function RatingStars({ rating, setRating }: Props) {
  return (
    <div className="flex gap-1 mb-5 mt-5">
      {[...Array(5)].map((_, i) => (
        <FaStar
          key={i}
          className={`cursor-pointer ${
            i < rating ? "text-yellow-400" : "text-gray-300"
          }`}
          onClick={() => setRating && setRating(i + 1)}
        />
      ))}
    </div>
  );
}
