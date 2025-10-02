import { FaPrescription } from 'react-icons/fa';
type EmptyPrescriptionsProps = {
  searchTerm: string;
};
export function EmptyPrescriptions({ searchTerm }: EmptyPrescriptionsProps) {
  return (
    <div className="text-center py-10 bg-gray-50 rounded-lg">
      <FaPrescription className="mx-auto text-gray-400 text-4xl mb-3" />
      <p className="text-gray-600 font-medium">No prescriptions found.</p>
      {searchTerm && (
        <p className="text-gray-500 text-sm mt-1">Try adjusting your search criteria.</p>
      )}
    </div>
  );
}