import { useState } from 'react';
import { FaPrescription } from 'react-icons/fa';
import { PrescriptionCard } from './PrescriptionCard';
import { PrescriptionModal } from './PrescriptionModal';
import { PrescriptionSearch } from './PrescriptionSearch';
import { PrescriptionInfo } from './PrescriptionInfo';
import { EmptyPrescriptions } from './EmptyPrescriptions';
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
const Prescriptions: Prescription[] = [
  {
    id: "P001",
    date: "2024-05-10",
    doctor: "Dr. Sarah Johnson",
    medications: [
      {
        name: "Amoxicillin",
        dosage: "500mg",
        frequency: "3 times daily",
        duration: "7 days",
        instructions: "Take with food"
      },
      {
        name: "Ibuprofen",
        dosage: "400mg",
        frequency: "Every 6 hours as needed",
        duration: "5 days",
        instructions: "Take with food for pain"
      }
    ],
    notes: "Follow up in one week if symptoms persist."
  },
  {
    id: "P002",
    date: "2024-04-15",
    doctor: "Dr. Michael Chen",
    medications: [
      {
        name: "Loratadine",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Take in the morning for allergies"
      }
    ],
    notes: "Avoid known allergens. Return in one month for evaluation."
  }
];
export function PrescriptionViewer() {
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [showPrescriptionModal, setShowPrescriptionModal] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const viewPrescription = (prescription: Prescription) => {
    setSelectedPrescription(prescription);
    setShowPrescriptionModal(true);
  };
  const downloadPrescription = (id: string) => {
    alert(`Downloading prescription ${id}`);
  };
  const filteredPrescriptions = Prescriptions.filter(prescription => 
    prescription.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prescription.medications.some(med => med.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    prescription.date.includes(searchTerm)
  );
  return (
  <div className="bg-white rounded-lg shadow-md p-6">
    <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <FaPrescription className="mr-2 text-blue-600" /> My Prescriptions
        </h2>
        <PrescriptionSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </div>

      {filteredPrescriptions.length > 0 ? (
        <div className="space-y-4">
          {filteredPrescriptions.map(prescription => (
            <PrescriptionCard
              key={prescription.id}
              prescription={prescription}
              onView={viewPrescription}
              onDownload={downloadPrescription}
            />
          ))}
        </div>
      ) : (
        <EmptyPrescriptions searchTerm={searchTerm} />
      )}

      {showPrescriptionModal && selectedPrescription && (
        <PrescriptionModal
          prescription={selectedPrescription}
          onClose={() => setShowPrescriptionModal(false)}
          onDownload={downloadPrescription}
        />
      )}

      <PrescriptionInfo />
    </div>
  );
}