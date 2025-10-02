import { HeroSection } from "../components/home page/hero-section"
import { TestimonialsSection } from "../components/home page/testimonials"
import { FeaturedContent } from "../components/home page/featured-content"
import { Services } from "../components/home page/services"
import { useEffect } from "react"

export function HomePage(){
   // Smooth scroll effect for better UX
   useEffect(() => {
     window.scrollTo({ top: 0, behavior: 'smooth' });
   }, []);

   return (
    <div className="flex flex-col bg-gradient-to-b from-white to-blue-50 min-h-screen">
      {/* Main content container with improved spacing */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <HeroSection/> 
        <div className="py-8">
          <FeaturedContent/>
        </div>
        <div className="py-8">
          <Services/>
        </div>
        <div className="py-8 mb-12">
          <TestimonialsSection/>
        </div>
      </div>
    </div>
   )
}