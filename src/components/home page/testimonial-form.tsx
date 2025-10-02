import { useState } from "react";
import { RatingStars } from "./testimonial-star";
import type { Testimonial } from "./testimonial-type";
type Props = {onAdd: (testimonial: Testimonial) => void;};
export function TestimonialForm({ onAdd }: Props) {
  const [newReview, setNewReview] = useState("");
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [rating, setRating] = useState(0);const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview && newName && rating > 0) {
      onAdd({
        name: newName,
        review: newReview,
        rating,
        role: newRole || "Patient",
        image: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'women' : 'men'}/${Math.floor(Math.random() * 70)}.jpg`
      });
      setNewReview("");
      setNewName("");
      setNewRole("");
      setRating(0);}};
return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-2">
        <label className="block text-gray-700 text-sm font-medium mb-1"> Your Rating</label>
        <RatingStars rating={rating} setRating={setRating} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-gray-700 text-sm font-medium mb-1"> Your Name</label>
          <input id="name"type="text"placeholder="John Doe"value={newName}onChange={(e) => setNewName(e.target.value)}className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"required/>
        </div>
        <div>
          <label htmlFor="role" className="block text-gray-700 text-sm font-medium mb-1">
            Your Role
          </label>
          <input id="role"type="text"placeholder="Patient, Family Member, etc."value={newRole}onChange={(e) => setNewRole(e.target.value)}className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"/>
        </div>
      </div>
      <div>
        <label htmlFor="review" className="block text-gray-700 text-sm font-medium mb-1">Your Experience</label>
        <textarea id="review"placeholder="Share your experience with us..."value={newReview}onChange={(e) => setNewReview(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"rows={4}required/>
      </div>
<div className="text-center pt-2">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium shadow-md cursor-pointer hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1">
          Submit Your Review </button></div>
    </form>);}