import { BlogCategoriesItem } from "./blog-categories-item";
import { Newsletter } from "./newsletter";
import { PopularArticlsItem } from "./popular-articles-item";
import { FaSearch } from "react-icons/fa";

export function BlogSidebar() {
    return (
        <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Search Articles</h3>
                <div className="relative">
                    <input 
                        type="text" 
                        placeholder="Search blog posts..." 
                        className="w-full py-2 pl-4 pr-10 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <FaSearch className="absolute right-3 top-3 text-gray-400" />
                </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Blog Categories</h3>
                <div className="space-y-1">
                    <BlogCategoriesItem title="Preventive Care" number="12" />
                    <BlogCategoriesItem title="Nutrition & Diet" number="8" />
                    <BlogCategoriesItem title="Fitness & Exercise" number="7" />
                    <BlogCategoriesItem title="Mental Health" number="9" />
                    <BlogCategoriesItem title="Children's Health" number="6" />
                    <BlogCategoriesItem title="Women's Health" number="6" />
                    <BlogCategoriesItem title="Senior Health" number="5" />
                    <BlogCategoriesItem title="Medical News" number="10" />
                </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Popular Articles</h3>
                <div className="space-y-3">
                    <PopularArticlsItem title="10 Signs You Should See a Cardiologist" vues="2,450" />
                    <PopularArticlsItem title="The Mediterranean Diet: Science-Backed Benefits" vues="1,890" /> 
                    <PopularArticlsItem title="Exercises for Office Workers" vues="1,750" /> 
                    <PopularArticlsItem title="Natural Remedies for Headaches" vues="1,520" />
                </div>
            </div>
            <div className="mt-6">
                <Newsletter />
            </div>
        </div>
    )
}