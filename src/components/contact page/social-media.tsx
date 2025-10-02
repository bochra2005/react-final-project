import {FaFacebookF, FaTwitter, FaLinkedin, FaInstagram, FaYoutube, FaTiktok} from 'react-icons/fa';
import { Link } from 'react-router';

export function SocialMedia() {
  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl shadow-md p-6 border border-blue-100">
      <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
        <span className="bg-blue-600 w-1 h-6 rounded mr-2"></span>
        Connect With Us
      </h3>
      <p className="text-blue-700 mb-5">Stay updated with our latest news and health tips</p>
      
      <div className="grid grid-cols-3 gap-3">
        <Link to="" className="group flex flex-col items-center justify-center p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl text-white hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:-translate-y-1">
          <FaFacebookF className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Facebook</span>
        </Link>
        
        <Link to="" className="group flex flex-col items-center justify-center p-3 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl text-white hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1">
          <FaInstagram className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Instagram</span>
        </Link>
        
        <Link to="" className="group flex flex-col items-center justify-center p-3 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl text-white hover:from-blue-500 hover:to-blue-600 transition-all duration-300 transform hover:-translate-y-1">
          <FaTwitter className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Twitter</span>
        </Link>
        
        <Link to="" className="group flex flex-col items-center justify-center p-3 bg-gradient-to-br from-blue-700 to-blue-800 rounded-xl text-white hover:from-blue-800 hover:to-blue-900 transition-all duration-300 transform hover:-translate-y-1">
          <FaLinkedin className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">LinkedIn</span>
        </Link>
        
        <Link to="" className="group flex flex-col items-center justify-center p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:-translate-y-1">
          <FaYoutube className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">YouTube</span>
        </Link>
        
        <Link to="" className="group flex flex-col items-center justify-center p-3 bg-gradient-to-br from-black to-gray-800 rounded-xl text-white hover:from-gray-900 hover:to-black transition-all duration-300 transform hover:-translate-y-1">
          <FaTiktok className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">TikTok</span>
        </Link>
      </div>
    </div>
  );
}