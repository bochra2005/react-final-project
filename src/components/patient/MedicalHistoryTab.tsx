import { FaFileAlt, FaDownload, FaEye } from 'react-icons/fa';

export function MedicalHistoryTab() {
  const medicalRecords = [
    {
      id: 1,
      title: 'Annual Physical Exam',
      date: '2024-11-20',
      doctor: 'Dr. Johnson',
      type: 'Checkup'
    },
    {
      id: 2,
      title: 'Blood Test Results',
      date: '2024-11-15',
      doctor: 'Dr. Smith',
      type: 'Lab Results'
    },
    {
      id: 3,
      title: 'X-Ray Report',
      date: '2024-10-30',
      doctor: 'Dr. Williams',
      type: 'Imaging'
    },
    {
      id: 4,
      title: 'Vaccination Record',
      date: '2024-10-15',
      doctor: 'Dr. Johnson',
      type: 'Immunization'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Medical History</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
          Request Records
        </button>
      </div>
      
      <div className="space-y-4">
        {medicalRecords.map((record) => (
          <div key={record.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <FaFileAlt className="text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{record.title}</h3>
                  <p className="text-gray-600">{record.doctor}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span>{record.date}</span>
                    <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                      {record.type}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                  <FaEye />
                </button>
                <button className="p-2 text-green-600 hover:bg-green-50 rounded-md transition-colors">
                  <FaDownload />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}