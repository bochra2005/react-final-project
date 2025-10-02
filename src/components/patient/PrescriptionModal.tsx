import { FaDownload } from 'react-icons/fa';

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

type PrescriptionModalProps = {
  prescription: Prescription;
  onClose: () => void;
  onDownload: (id: string) => void;
};

export function PrescriptionModal({ prescription, onClose, onDownload }: PrescriptionModalProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold">Prescription Details</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        
        <div className="border-t border-b py-4 mb-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Date</p>
              <p className="font-medium">{formatDate(prescription.date)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Doctor</p>
              <p className="font-medium">{prescription.doctor}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-gray-500">Prescription ID</p>
              <p className="font-medium">{prescription.id}</p>
            </div>
          </div>
        </div>
        
        <div className="mb-6">
          <h4 className="font-semibold mb-2">Medications</h4>
          <div className="space-y-4">
            {prescription.medications.map((medication, index) => (
              <div key={index} className="bg-gray-50 p-3 rounded-md">
                <div className="font-medium text-blue-700">{medication.name}</div>
                <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                  <div>
                    <span className="text-gray-500">Dosage:</span> {medication.dosage}
                  </div>
                  <div>
                    <span className="text-gray-500">Frequency:</span> {medication.frequency}
                  </div>
                  <div>
                    <span className="text-gray-500">Duration:</span> {medication.duration}
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">Instructions:</span> {medication.instructions}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {prescription.notes && (
          <div className="mb-6">
            <h4 className="font-semibold mb-2">Doctor's Notes</h4>
            <p className="text-gray-700 bg-yellow-50 p-3 rounded-md">{prescription.notes}</p>
          </div>
        )}
        
        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border cursor-pointer rounded-md hover:bg-gray-100 transition"
          >
            Close
          </button>
          <button
            onClick={() => onDownload(prescription.id)}
            className="px-4 py-2 bg-blue-600 cursor-pointer text-white rounded-md hover:bg-blue-700 transition flex items-center"
          >
            <FaDownload className="mr-2" /> Download
          </button>
        </div>
      </div>
    </div>
  );
}