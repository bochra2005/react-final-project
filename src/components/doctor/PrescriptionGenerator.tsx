import  { useState } from 'react';
import { FaSearch, FaPrescriptionBottleAlt, FaPrint, FaEnvelope, FaHistory } from 'react-icons/fa';

export function  PrescriptionGenerator()  {
  const [selectedPatient, setSelectedPatient] = useState('');
  

  const patients = [
    { id: 1, name: 'John Smith' },
    { id: 2, name: 'Emily Davis' },
    { id: 3, name: 'Michael Brown' },
    { id: 4, name: 'Sarah Wilson' },
    { id: 5, name: 'David Lee' },
  ];

  const medications = [
    { id: 1, name: 'Amoxicillin', dosage: '500mg', frequency: 'Every 8 hours' },
    { id: 2, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily' },
    { id: 3, name: 'Metformin', dosage: '1000mg', frequency: 'Twice daily' },
    { id: 4, name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily at bedtime' },
    { id: 5, name: 'Albuterol', dosage: '90mcg', frequency: 'As needed' },
  ];

  return (
    <div className="prescription-generator">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Prescription Generator</h2>
        <div className="flex space-x-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm flex items-center">
            <FaPrescriptionBottleAlt className="mr-2" /> New Prescription
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Selection */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Patient</h3>
          
          <div className="relative mb-4">
            <input 
              type="text" 
              placeholder="Search patients..." 
              className="pl-9 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-full"
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {patients.map(patient => (
              <div 
                key={patient.id}
                className={`p-3 rounded-lg cursor-pointer ${
                  selectedPatient === patient.name 
                    ? 'bg-blue-100 border border-blue-300' 
                    : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                }`}
                onClick={() => setSelectedPatient(patient.name)}
              >
                <p className="font-medium text-gray-900">{patient.name}</p>
                <p className="text-xs text-gray-500">Patient #{patient.id}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t">
            <h4 className="font-medium text-gray-900 mb-2">Recent Prescriptions</h4>
            <div className="space-y-2">
              <div className="p-2 bg-gray-50 rounded text-sm">
                <p className="font-medium">Amoxicillin</p>
                <p className="text-xs text-gray-500">Prescribed 3 days ago</p>
              </div>
              <div className="p-2 bg-gray-50 rounded text-sm">
                <p className="font-medium">Ibuprofen</p>
                <p className="text-xs text-gray-500">Prescribed 1 week ago</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Prescription Form */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Create Prescription</h3>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
            <input 
              type="text" 
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Select a patient"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Medication</label>
            <select className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option value="">Select medication</option>
              {medications.map(med => (
                <option key={med.id} value={med.name}>{med.name} ({med.dosage})</option>
              ))}
            </select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Dosage</label>
              <input 
                type="text" 
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., 500mg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
              <input 
                type="text" 
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Twice daily"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
            <div className="flex space-x-2">
              <input 
                type="number" 
                className="w-20 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., 7"
              />
              <select className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="days">Days</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
              </select>
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions</label>
            <textarea 
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-24"
              placeholder="Additional instructions for the patient..."
            ></textarea>
          </div>
          
          <div className="flex justify-end space-x-2 mt-6">
            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200">
              Save Draft
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
              <FaPrint className="mr-2" /> Print
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center">
              <FaEnvelope className="mr-2" /> Send to Pharmacy
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-100">
        <div className="flex items-center mb-3">
          <FaHistory className="text-blue-600 mr-2" />
          <h4 className="font-semibold text-blue-900">Prescription History</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-white">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Medication</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dosage</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">John Smith</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Amoxicillin 500mg</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1 tablet every 8 hours</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-12</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    Filled
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Emily Davis</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Lisinopril 10mg</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1 tablet daily</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-10</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    Filled
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Michael Brown</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Ibuprofen 800mg</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1 tablet every 8 hours as needed</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-08</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                    Pending
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};