export interface ServiceProps {
  title: string;
  description: string;
  icon: string;
  price?: string;
}

export function ServiceCard({ title, description, icon, price }: ServiceProps) {
  return (
    <div 
      className="bg-white cursor-pointer rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full"
    >
      <div className="p-6 flex flex-col h-full">
        
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 transition-colors duration-300 mx-auto hover:bg-blue-200">
          <img 
            src={icon} 
            alt={title} 
            className="w-8 h-8 transition-all duration-300 hover:w-10 hover:h-10" 
          />
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{title}</h3>


        <p className="text-gray-700 mb-4 flex-grow">{description}</p>

    
          <div className="mt-4 pt-4 border-t border-gray-200 text-center">
            <span className="text-blue-600 font-semibold transition-all duration-300 hover:text-blue-700 hover:text-lg">
              {price}
            </span>
          </div>
        

        <button 
          className="mt-4 w-full py-2 px-4 rounded-md bg-blue-50 cursor-pointer text-blue-600 font-medium transition-colors duration-300 hover:bg-blue-600 hover:text-white"
        >
          Learn More
        </button>
      </div>
    </div>
  );
}
