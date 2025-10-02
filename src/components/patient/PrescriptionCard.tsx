import { FaCalendar, FaUserMd, FaPills, FaEye, FaDownload } from 'react-icons/fa';
type Prescription = {
  id: string;
  date: string;
  doctor: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  notes: string;
};

type PrescriptionCardProps = {
  prescription: Prescription;
  onView: (prescription: Prescription) => void;
  onDownload: (id: string) => void;
};

export function PrescriptionCard({ prescription, onView, onDownload }: PrescriptionCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="border rounded-lg p-4 hover:bg-gray-50 transition shadow-sm hover:shadow-md">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center">
            <FaCalendar className="text-blue-500 mr-2" />
            <span className="font-medium">{formatDate(prescription.date)}</span>
          </div>
          <div className="flex items-center mt-1">
            <FaUserMd className="text-blue-500 mr-2" />
            <span>{prescription.doctor}</span>
          </div>
          <div className="mt-2">
            <span className="text-sm text-gray-600 flex items-center">
              <FaPills className="text-blue-500 mr-1" />
              {prescription.medications.length} medication{prescription.medications.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
        <div className="flex space-x-2">
          <button 
            className="flex items-center text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-md transition-colors"
            onClick={() => onView(prescription)}
          >
            <FaEye className="mr-1" /> View
          </button>
          <button 
            className="flex items-center text-white bg-green-600 hover:bg-green-700 px-3 py-1 rounded-md transition-colors"
            onClick={() => onDownload(prescription.id)}
          >
            <FaDownload className="mr-1" /> Download
          </button>
        </div>
      </div>
    </div>
  );
}