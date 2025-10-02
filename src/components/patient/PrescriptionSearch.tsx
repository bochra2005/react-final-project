import { FaTimes } from 'react-icons/fa';

type PrescriptionSearchProps = {
  searchTerm: string;
  onSearchChange: (term: string) => void;
};

export function PrescriptionSearch({ searchTerm, onSearchChange }: PrescriptionSearchProps) {
  return (
    <div className="relative w-64">
      <input
        type="text"
        placeholder="Search prescriptions..."
        className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {searchTerm && (
        <button 
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          onClick={() => onSearchChange('')}
        >
          <FaTimes />
        </button>
      )}
    </div>
  );
}