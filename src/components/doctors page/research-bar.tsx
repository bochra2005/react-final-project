import { FaHeart, FaRegHeart } from "react-icons/fa6";

type Props = {
  search: string;
  setSearch: (s: string) => void;
  showFavorites: boolean;
  toggleFavorites: () => void;
};

export function SearchBar({ search, setSearch, showFavorites, toggleFavorites }: Props) {
  return (
    <div className="flex justify-center mt-12 mb-8">
      <input
        type="text"
        placeholder="Search by name or speciality..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-[60%] px-5 py-3 border border-gray-300 rounded-full focus:border-blue-500 focus:shadow-md"
      />
      <button
        onClick={toggleFavorites}
        className={`ml-3 text-xl transition-colors duration-200 cursor-pointer ${
          showFavorites ? "text-red-500" : "text-gray-600 hover:text-red-500"
        }`}
      >
        {showFavorites ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
}
