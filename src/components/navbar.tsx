import logo from '../images/logo.png';
import { Link } from 'react-router';
export function Navbar(){
    return (
          <nav className="bg-white shadow-lg border-b border-gray-200 h-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
              
                <img src={logo} alt="prime care logo" className='w-20'/>
                <span className="text-xl font-bold text-gray-900">Prime Care</span>
              </div>
            </div>
            <div className="flex items-center space-x-8">
               <Link to="/home" className='font-semibold hover:text-blue-600 transition-colors'>Home</Link> 
              <Link to ="/" className="font-semibold hover:text-blue-600 transition-colors">Services</Link>
             
              <Link to ="/blog" className="font-semibold hover:text-blue-600 transition-colors">Blog</Link>
              <Link to ="/medecins" className="font-semibold hover:text-blue-600 transition-colors">Medication</Link>
              <Link to ="/contact-us" className="font-semibold hover:text-blue-600 transition-colors">Contact</Link>
              </div>
          </div>
        </div>
      </nav>
    )
      }