import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { GiPositionMarker } from "react-icons/gi";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoTimeSharp } from "react-icons/io5";
import { Link } from 'react-router';

export function Footer () {
    return (
        <div>
            
        <div className="bg-[#012158] w-full h-80 flex items-center justify-center text-white gap-30">
           <div className='w-80 p-10'>
                <h3 className='text-white font-bold mb-4'>Prime Care</h3>
                <p>"Your trusted healthcare partner for comprehensive medical services."</p>
                <div className="flex gap-4 mt-3">
                    <div className="cursor-pointer hover:text-sky-500"><FaFacebookF /></div>
                    <div className="cursor-pointer hover:text-sky-500"><FaInstagram /></div>
                    <div className="cursor-pointer hover:text-sky-500"><FaLinkedinIn /></div>
                    <div className="cursor-pointer hover:text-sky-500"><FaXTwitter /></div></div>
            </div>
             <div className="flex flex-col gap-2">
                <Link to="/" className='font-semibold hover:text-sky-500' >Home</Link>
                <Link to="/doctors" className='font-semibold hover:text-sky-500'>Our Doctors</Link>
                <Link to="/blog" className='font-semibold hover:text-sky-500'>Blog</Link>
                <Link to ="/medecins" className="font-semibold hover:text-sky-500">Medication</Link>
                <Link to="/contact-us" className='font-semibold hover:text-sky-500'>Contact Us</Link>
            </div>
            <div className='w-70'>
                <div><span> <GiPositionMarker /> Avenue Habib Bourguiba , Immeuble Horizon, 2nd Floor Tunis 1001,Tunisia</span></div>
                <div><span><FaPhoneAlt />+216 71 123 456</span></div>
                <div><span><MdEmail />contact@primecare.tn</span></div>
            </div>
            <div><IoTimeSharp />
            <p>Monday - Friday:8:00 AM - 10:00 PM</p>
            <p>Saturday:9:00 AM - 8:00 PM</p>
            <p>Sunday:9:00 AM - 6:00 PM</p>
            </div></div>
          
<p className='border-t-3 border-t-white w-full text-center bg-[#012158] text-white p-2'>© 2025 PrimeCare. All rights reserved.</p>


    </div>
    
    )}