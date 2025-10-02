type BlogCategoriesItemProps = {
    title: string
    number: string
}

export function BlogCategoriesItem({title, number}: BlogCategoriesItemProps) {
    return (
        <div className="flex justify-between items-center py-2 px-3 cursor-pointer rounded-md hover:bg-sky-100 transition-colors group">
            <p >{title}</p>
            <div className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full group-hover:bg-blue-200 transition-colors">
                {number}
            </div>
        </div>
    )
}