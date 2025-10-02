import { FaHeart, FaRegHeart, FaCalendarAlt, FaInfoCircle } from "react-icons/fa";
import type { Doctor } from "../../data/doctors";
import { Link } from "react-router";

type Props = {
  doc: Doctor;
  isFav: boolean;
  onReadMore: () => void;
  onToggleFav: () => void;
};
export function DoctorCard({ doc, isFav, onReadMore, onToggleFav }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col">
      <div className="relative h-48  flex justify-center items-center">
        <img  src={doc.img}  alt={doc.name}  className=" h-full " />
        <button 
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow cursor-pointer"
          onClick={onToggleFav}
        >
          {isFav ? 
            <FaHeart className="text-red-500" /> : 
            <FaRegHeart className="text-gray-400 hover:text-gray-600" />
          }
        </button>
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <div className="mb-4 flex-grow">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{doc.name}</h3>
          <div className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full mb-2">
            {doc.speciality}
          </div>
          <p className="text-gray-600 text-sm">Available: {doc.disponibility}</p>
        </div>
        <div className="flex gap-2 mt-auto">
          <button 
            onClick={onReadMore} 
            className="flex-1 flex items-center justify-center gap-1 py-2 px-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium cursor-pointer"
          >
            <FaInfoCircle /> Details
          </button>
          <Link to="/form" className="flex-1">
            <button className="w-full flex items-center justify-center gap-1 py-2 px-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium cursor-pointer">
              <FaCalendarAlt /> Book
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}