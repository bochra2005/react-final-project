import  { useState } from 'react';
import { FaSearch, FaFileMedical, FaDownload, FaShare, FaHistory } from 'react-icons/fa';

export function MedicalRecordsAccess ()  {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock medical records data
  const records = [
    { id: 1, patient: 'John Smith', type: 'Lab Results', date: '2024-01-10', department: 'Cardiology' },
    { id: 2, patient: 'Emily Davis', type: 'Imaging', date: '2024-01-05', department: 'Radiology' },
    { id: 3, patient: 'Michael Brown', type: 'Surgery Notes', date: '2024-01-12', department: 'Surgery' },
    { id: 4, patient: 'Sarah Wilson', type: 'Prenatal Checkup', date: '2024-01-15', department: 'Obstetrics' },
    { id: 5, patient: 'David Lee', type: 'Physical Therapy', date: '2023-12-28', department: 'Rehabilitation' },
  ];
  
  const filteredRecords = searchTerm 
    ? records.filter(record => 
        record.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.department.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : records;

  return (
    <div className="medical-records">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Medical Records</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center">
          <FaFileMedical className="mr-2" /> Upload New Record
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
          <div className="relative w-full md:w-64 mb-4 md:mb-0">
            <input 
              type="text" 
              placeholder="Search records..." 
              className="pl-9 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          
          <div className="flex space-x-2">
            <button className="px-3 py-1 rounded-md text-sm bg-blue-100 text-blue-700">
              All Records
            </button>
            <button className="px-3 py-1 rounded-md text-sm bg-gray-100 text-gray-700">
              Lab Results
            </button>
            <button className="px-3 py-1 rounded-md text-sm bg-gray-100 text-gray-700">
              Imaging
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Record Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRecords.map(record => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{record.patient}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {record.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {record.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {record.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="p-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100" title="View Record">
                        <FaFileMedical />
                      </button>
                      <button className="p-1 rounded bg-green-50 text-green-600 hover:bg-green-100" title="Download">
                        <FaDownload />
                      </button>
                      <button className="p-1 rounded bg-purple-50 text-purple-600 hover:bg-purple-100" title="Share">
                        <FaShare />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-center mb-3">
            <FaHistory className="text-blue-600 mr-2" />
            <h4 className="font-semibold text-blue-900">Recent Activity</h4>
          </div>
          <ul className="space-y-2">
            <li className="text-sm text-blue-800">
              <span className="font-medium">You</span> viewed John Smith's lab results (10 min ago)
            </li>
            <li className="text-sm text-blue-800">
              <span className="font-medium">Dr. Johnson</span> uploaded new imaging for Emily Davis (1 hour ago)
            </li>
            <li className="text-sm text-blue-800">
              <span className="font-medium">You</span> shared Michael Brown's surgery notes with Dr. Wilson (3 hours ago)
            </li>
          </ul>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg border border-green-100">
          <div className="flex items-center mb-3">
            <FaFileMedical className="text-green-600 mr-2" />
            <h4 className="font-semibold text-green-900">Quick Access</h4>
          </div>
          <ul className="space-y-2">
            <li className="p-2 bg-white rounded-md text-sm text-green-800 hover:bg-green-100 cursor-pointer">
              Patient History Templates
            </li>
            <li className="p-2 bg-white rounded-md text-sm text-green-800 hover:bg-green-100 cursor-pointer">
              Lab Results Database
            </li>
            <li className="p-2 bg-white rounded-md text-sm text-green-800 hover:bg-green-100 cursor-pointer">
              Medical Imaging Archive
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

