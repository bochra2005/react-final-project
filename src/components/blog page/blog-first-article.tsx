import { FaArrowRight, FaRegCalendar, FaUser, FaClock } from "react-icons/fa";

export function BlogFirstArticle(){
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div className="relative h-64 bg-gradient-to-r from-blue-600 to-indigo-700 flex items-center justify-center">
                <div className="absolute inset-0 opacity-20 bg-pattern-dots"></div>
                <h2 className="text-white text-2xl font-bold px-6 text-center">Healthy Immune System Tips</h2>
            </div>
            <div className="p-6">
                <div className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full mb-4">
                    Preventive Care
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">5 Ways to Boost Your Immune System This Season</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                        <FaRegCalendar className="text-blue-500" />
                        <span>August 20, 2025</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaClock className="text-blue-500" />
                        <span>5 min read</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaUser className="text-blue-500" />
                        <span>Dr. Sarah Johnson</span>
                    </div>
                </div>
                <p className="text-gray-600 mb-5">
                    Learn practical strategies to strengthen your body's natural defenses against common illnesses. 
                    Our medical experts share evidence-based approaches to maintaining robust immunity throughout the year.
                </p>
                <a href="#" className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors">
                    Read Full Article
                    <FaArrowRight className="ml-2 text-sm" />
                </a>
            </div>
        </div>
    )
}
