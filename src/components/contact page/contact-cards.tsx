import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
export function ContactCards() {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
            <FaPhoneAlt className="w-4 h-4 text-white" /></div>
          <div>
            <h3 className="text-xl font-bold text-blue-900 mb-1">Call Us</h3>
            <p className="text-blue-700">+216 71 123 456</p>
            <p className="text-blue-500 text-sm mt-1">Available 24/7 for emergencies</p>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-green-200">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center shadow-md">
            <FaEnvelope className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-green-900 mb-1">Email Us</h3>
            <p className="text-green-700">contact@primecare.tn</p>
            <p className="text-green-500 text-sm mt-1">We respond within 24 hours</p>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-purple-200">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center shadow-md">
            <FaMapMarkerAlt className="w-4 h-4 text-white" /></div>
          <div>
            <h3 className="text-xl font-bold text-purple-900 mb-1">Visit Us</h3>
            <p className="text-purple-700">Immeuble Horizon, 2nd Floor</p>
            <p className="text-purple-500 text-sm mt-1">Tunis 1001, Tunisia</p>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-amber-200">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center shadow-md">
            <FaClock className="w-4 h-4 text-white" /></div>
          <div>
            <h3 className="text-xl font-bold text-amber-900 mb-1">Working Hours</h3>
            <p className="text-amber-700">Mon-Fri: 8:00 AM - 8:00 PM</p>
            <p className="text-amber-500 text-sm mt-1">Sat-Sun: 9:00 AM - 5:00 PM</p>
          </div>
        </div>
      </div>
    </div>);}