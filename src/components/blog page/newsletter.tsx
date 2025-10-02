import { FaPaperPlane } from "react-icons/fa";

export function Newsletter() {
    return (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg shadow-sm p-6">
            <div className="text-center mb-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Health Newsletter</h3>
                <p className="text-gray-600 text-sm">
                    Subscribe to receive monthly health tips and updates from our medical experts
                </p>
            </div>
            
            <form className="space-y-4">
                <div>
                    <input 
                        type="text" 
                        placeholder="Your Name" 
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <div>
                    <input 
                        type="email" 
                        placeholder="Your Email" 
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <button 
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                    <span>Subscribe</span>
                    <FaPaperPlane className="text-sm" />
                </button>
            </form>
        </div>
    )
}