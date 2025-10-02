import  { useState } from 'react';
import { FaHistory, FaFileMedical, FaChartLine, FaFilter } from 'react-icons/fa';
interface MedicalRecord {
  id: string;
  date: string;
  type: 'visit' | 'test' | 'procedure' | 'vaccination';
  title: string;
  doctor: string;
  description: string;
  results?: string;
  attachments?: string[];
}
const mockMedicalHistory: MedicalRecord[] = [
  {
    id: "MR001",
    date: "2024-05-01",
    type: "visit",
    title: "Annual Physical Examination",
    doctor: "Dr. Emily Rodriguez",
    description: "Routine annual physical examination. Blood pressure, heart rate, and other vitals were normal.",
    results: "All tests within normal ranges. Cholesterol slightly elevated."
  },
  {
    id: "MR002",
    date: "2024-04-15",
    type: "test",
    title: "Blood Test",
    doctor: "Dr. Michael Chen",
    description: "Complete blood count and metabolic panel.",
    results: "White blood cell count normal. Vitamin D deficiency noted."
  },
  {
    id: "MR003",
    date: "2024-03-10",
    type: "procedure",
    title: "Dental Cleaning",
    doctor: "Dr. Lisa Wong",
    description: "Routine dental cleaning and examination.",
    results: "No cavities found. Recommended flossing more regularly."
  },
  {
    id: "MR004",
    date: "2024-02-05",
    type: "vaccination",
    title: "Flu Vaccine",
    doctor: "Dr. James Wilson",
    description: "Annual influenza vaccination.",
    results: "Administered without complications."
  },
  {
    id: "MR005",
    date: "2023-12-20",
    type: "visit",
    title: "Respiratory Infection",
    doctor: "Dr. Sarah Johnson",
    description: "Patient presented with cough, congestion, and low-grade fever.",
    results: "Diagnosed with upper respiratory infection. Prescribed antibiotics and rest."
  }
];

export function MedicalHistory()  {
  const [filter, setFilter] = useState<string>('all');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [showRecordModal, setShowRecordModal] = useState<boolean>(false);

  const filteredRecords = filter === 'all' 
    ? mockMedicalHistory 
    : mockMedicalHistory.filter(record => record.type === filter);

  const viewRecord = (record: MedicalRecord) => {
    setSelectedRecord(record);
    setShowRecordModal(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'visit':
        return <FaFileMedical className="text-blue-500" />;
      case 'test':
        return <FaChartLine className="text-purple-500" />;
      case 'procedure':
        return <FaFileMedical className="text-orange-500" />;
      case 'vaccination':
        return <FaFileMedical className="text-green-500" />;
      default:
        return <FaFileMedical className="text-gray-500" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'visit':
        return 'bg-blue-100 text-blue-800';
      case 'test':
        return 'bg-purple-100 text-purple-800';
      case 'procedure':
        return 'bg-orange-100 text-orange-800';
      case 'vaccination':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <FaHistory className="mr-2 text-blue-600" /> Medical History
        </h2>
      </div>

      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <FaFilter className="text-gray-500" />
          <span className="font-medium">Filter by type:</span>
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 cursor-pointer rounded-full text-sm ${
                filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('visit')}
              className={`px-3 py-1 cursor-pointer rounded-full text-sm ${
                filter === 'visit' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Visits
            </button>
            <button
              onClick={() => setFilter('test')}
              className={`px-3 cursor-pointer py-1 rounded-full text-sm ${
                filter === 'test' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Tests
            </button>
            <button
              onClick={() => setFilter('procedure')}
              className={`px-3 cursor-pointer py-1 rounded-full text-sm ${
                filter === 'procedure' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Procedures
            </button>
            <button
              onClick={() => setFilter('vaccination')}
              className={`px-3 py-1 cursor-pointer rounded-full text-sm ${
                filter === 'vaccination' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Vaccinations
            </button>
          </div>
        </div>

        {filteredRecords.length > 0 ? (
          <div className="space-y-4">
            {filteredRecords.map(record => (
              <div 
                key={record.id} 
                className="border rounded-lg p-4 hover:bg-gray-50 transition cursor-pointer"
                onClick={() => viewRecord(record)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-start space-x-3">
                    <div className="mt-1">{getTypeIcon(record.type)}</div>
                    <div>
                      <div className="font-medium">{record.title}</div>
                      <div className="text-sm text-gray-600">{formatDate(record.date)} • {record.doctor}</div>
                      <div className="mt-1 text-sm">{record.description.substring(0, 100)}...</div>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs ${getTypeColor(record.type)}`}>
                    {record.type.charAt(0).toUpperCase() + record.type.slice(1)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">No medical records found for the selected filter</p>
          </div>
        )}
      </div>

      {/* Medical Record Detail Modal */}
      {showRecordModal && selectedRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">{selectedRecord.title}</h3>
              <button
                onClick={() => setShowRecordModal(false)}
                className="text-gray-500 cursor-pointer hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="border-t border-b py-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-medium">{formatDate(selectedRecord.date)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Doctor</p>
                  <p className="font-medium">{selectedRecord.doctor}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Record ID</p>
                  <p className="font-medium">{selectedRecord.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Type</p>
                  <p className={`inline-block px-2 py-1 rounded-full text-xs ${getTypeColor(selectedRecord.type)}`}>
                    {selectedRecord.type.charAt(0).toUpperCase() + selectedRecord.type.slice(1)}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <h4 className="font-semibold mb-2">Description</h4>
              <p className="text-gray-700">{selectedRecord.description}</p>
            </div>
            
            {selectedRecord.results && (
              <div className="mb-4">
                <h4 className="font-semibold mb-2">Results</h4>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-md">{selectedRecord.results}</p>
              </div>
            )}
            
            {selectedRecord.attachments && selectedRecord.attachments.length > 0 && (
              <div className="mb-6">
                <h4 className="font-semibold mb-2">Attachments</h4>
                <div className="space-y-2">
                  {selectedRecord.attachments.map((attachment, index) => (
                    <div key={index} className="flex items-center text-blue-600 hover:text-blue-800">
                      <FaFileMedical className="mr-2" />
                      <span>{attachment}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="flex justify-end">
              <button
                onClick={() => setShowRecordModal(false)}
                className="px-4 py-2 border cursor-pointer rounded-md hover:bg-gray-100 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-blue-50 p-4 rounded-md">
        <h3 className="text-lg font-semibold mb-2">Health Records Information</h3>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          <li>Your medical history is private and secure</li>
          <li>You can request full copies of your medical records at any time</li>
          <li>Report any discrepancies in your records to your healthcare provider</li>
          <li>Keep track of your health trends to better manage your wellness</li>
        </ul>
      </div>
    </div>
  );
};

