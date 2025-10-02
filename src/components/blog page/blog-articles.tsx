import { FaArrowRight, FaRegCalendar, FaClock } from "react-icons/fa";
type BlogArticlesProps = {
    category: string
    title: string
    content: string 
    article: string
    date: string
    time: string
}
export function BlogArticles({category, title, content, article, date, time}: BlogArticlesProps) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
            <div className="relative h-40 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                <div className="absolute inset-0 opacity-10 bg-pattern-dots"></div>
                <h3 className="text-white text-xl font-bold px-4 text-center">{article}</h3>
            </div>
            <div className="p-5 flex flex-col flex-grow">
                <div className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full mb-2">
                    {category}
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                        <FaRegCalendar className="text-blue-500" />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaClock className="text-blue-500" />
                        <span>{time}</span>
                    </div>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{title}</h4>
                <p className="text-gray-600 text-sm mb-4 flex-grow">{content}</p>
                <a href="#" className="inline-flex items-center text-blue-600 text-sm font-medium hover:text-blue-800 transition-colors mt-auto">
                    Read Article
                    <FaArrowRight className="ml-2 text-xs" />
                </a>
            </div>
        </div>
    )
}