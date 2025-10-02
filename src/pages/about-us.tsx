import { MissionVision } from "../components/about us page/mission-vision";
import { Achievements } from "../components/about us page/achievements";
export function AboutUsPage() {
  return (
    <div className="w-full">
      <div className="relative bg-gradient-to-r from-blue-800 to-blue-600 py-24">
        <div className="absolute inset-0 bg-blue-900 opacity-20"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">About PrimeCare</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            For over 20 years, PrimeCare has been dedicated to providing exceptional healthcare with a personal touch. Our commitment to excellence has made us a trusted name in medical care.
          </p>
        </div>
      </div>
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <div className="mb-6">
              <span className="text-blue-600 font-semibold">OUR JOURNEY</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2">Our Story</h2>
            </div>
            <p className="text-lg text-gray-700 mb-6">
              PrimeCare was founded with a mission to provide high-quality, compassionate healthcare to every patient. What began as a small clinic has grown into a comprehensive healthcare center serving thousands of patients annually.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Over the years, we've grown into a trusted healthcare provider, combining cutting-edge medical innovation and personalized care to meet the unique needs of our diverse community.
            </p>
            <p className="text-lg text-gray-700">
              Our team of expert doctors and dedicated staff work tirelessly to ensure every visit is comfortable, efficient, and effective, maintaining our commitment to excellence in everything we do.
            </p>
          </div>
          <div className="md:w-1/2">
            <img 
              src="https://img.freepik.com/free-photo/team-young-specialist-doctors-standing-corridor-hospital_1303-21199.jpg" 
              alt="Medical Team" 
              className="rounded-xl shadow-xl w-full object-cover h-[500px]"
            />
          </div>
        </div>
      </section>
      <Achievements/>
      <MissionVision />
     </div>);}