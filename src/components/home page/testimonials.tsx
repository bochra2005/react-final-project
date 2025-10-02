import { useState } from "react";
import type { Testimonial } from "./testimonial-type";
import { TestimonialCard } from "./testimonial-card";
import { TestimonialForm } from "./testimonial-form";
export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      name: "Sarah Johnson",
      role: "Patient",
      review:
        "The doctors were very professional and explained everything clearly. I felt well taken care of throughout my entire treatment process.",
      rating: 5,
      
    },
    {
      name: "Michael Brown",
      role: "Parent",
      review: "Friendly staff and excellent service. The pediatric team was amazing with my child. Booking was easy and the follow-up care was exceptional.",
      rating: 5,
      
    },
    {
      name: "Emily Rodriguez",
      role: "Doctor",
      review: "Prime Care makes it incredibly easy for me to manage patient appointments and keep track of their medical history. The interface is user-friendly, and it saves me valuable time every day.",
      rating: 4,
      
    },
  ]);
const addTestimonial = (testimonial: Testimonial) => {
    setTestimonials([testimonial, ...testimonials]);};
return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4"> What Our Patients Say</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">Read what our patients have to say about their experience with our healthcare services. </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((t, index) => (
            <TestimonialCard key={index} testimonial={t} />
          ))}
        </div>
        <div className="bg-white rounded-xl shadow-md p-8 max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold text-center text-gray-900 mb-6 ">Share Your Experience</h3>
          <TestimonialForm onAdd={addTestimonial} />
        </div>
      </div>
    </section>);}