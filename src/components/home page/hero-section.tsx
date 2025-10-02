import { Link } from "react-router"
export function HeroSection (){
    return (
        <div className="bg-gradient-to-r from-blue-50 to-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="md:w-1/2 space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-blue-800 leading-tight">
                        Your Health, <span className="text-blue-600">Our Priority</span>
                    </h1>
                    <p className="text-lg text-gray-700 max-w-xl">
                        From routine checkups to specialized treatments, we're here to keep you healthy at every stage of life with compassionate care and medical excellence.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link to="/doctors">
                            <button className="bg-blue-600 text-white cursor-pointer px-8 py-3 rounded-full font-medium shadow-md hover:bg-blue-700 transition duration-300 ease-in-out transform hover:-translate-y-1">
                                Meet Our Doctors
                            </button>
                        </Link>
                        <Link to="/form">
                            <button className="text-blue-600 cursor-pointer bg-white border-2 border-blue-600 px-8 py-3 rounded-full font-medium hover:bg-blue-50 hover:border-blue-700 hover:text-blue-700 transition duration-300 ease-in-out transform hover:-translate-y-1">
                                Book Appointment
                            </button>
                        </Link>
                    </div>
                </div>
                <div className="md:w-1/2 mt-10 md:mt-0">
                    <img 
                        src="https://img.freepik.com/free-photo/doctor-with-stethoscope-hands-hospital-background_1423-1.jpg" 
                        alt="Doctor with patient" 
                        className="w-full max-w-lg mx-auto rounded-lg shadow-xl"
                    />
                </div>
            </div>
        </div>
    );
}