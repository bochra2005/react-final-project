import { FaEye } from "react-icons/fa";

type PopularArticlesItemProps = {
    title: string
    vues: string
}

export function PopularArticlsItem({title, vues}: PopularArticlesItemProps) {
    return (
        <div className="flex flex-col p-3 rounded-md  cursor-pointer">
            <p className="font-medium text-gray-800 mb-2 line-clamp-2 hover:text-blue-700 transition-colors">{title}</p>
            <div className="flex items-center text-xs text-gray-500">
                <FaEye className="text-blue-500 mr-1" /> 
                <span>{vues} views</span>
            </div>
        </div>
    )
}