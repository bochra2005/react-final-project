import { RatingStars } from "./testimonial-star";
import type { Testimonial } from "./testimonial-type";

type Props = {
  testimonial: Testimonial;
};

const colors = [
  "bg-red-500",
  "bg-blue-500",
  "bg-green-500",
  "bg-yellow-500",
  "bg-purple-500",
  "bg-pink-500",

];

export function TestimonialCard({ testimonial }: Props) {
  // Pick a random color for each testimonial
  const color = colors[Math.floor(Math.random() * colors.length)];
  const initial = testimonial.name.charAt(0).toUpperCase();

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      <div className="flex items-center mb-4">
        {/* Profile placeholder */}
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-4 ${color}`}
        >
          {initial}
        </div>

        <div>
          <p className="font-semibold text-gray-900">{testimonial.name}</p>
          {testimonial.role && (
            <p className="text-sm text-gray-500">{testimonial.role}</p>
          )}
        </div>
      </div>

      <div className="mb-4">
        <RatingStars rating={testimonial.rating} />
      </div>

      <p className="text-gray-700 italic flex-grow">"{testimonial.review}"</p>
    </div>
  );
}
