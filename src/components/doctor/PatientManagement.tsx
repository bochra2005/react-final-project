import React, { useState } from 'react';
import { FaUserPlus, FaSearch, FaUserMd, FaFileMedical, FaNotesMedical } from 'react-icons/fa';

const PatientManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock patient data
  const patients = [
    { id: 1, name: 'John Smith', age: 45, gender: 'Male', condition: 'Hypertension', lastVisit: '2024-01-10' },
    { id: 2, name: 'Emily Davis', age: 38, gender: 'Female', condition: 'Diabetes Type 2', lastVisit: '2024-01-05' },
    { id: 3, name: 'Michael Brown', age: 52, gender: 'Male', condition: 'Post-Surgery', lastVisit: '2024-01-12' },
    { id: 4, name: 'Sarah Wilson', age: 29, gender: 'Female', condition: 'Pregnancy', lastVisit: '2024-01-15' },
    { id: 5, name: 'David Lee', age: 61, gender: 'Male', condition: 'Arthritis', lastVisit: '2023-12-28' },
  ];
  
  const filteredPatients = searchTerm 
    ? patients.filter(patient => 
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : patients;

  return (
    <div className="patient-management">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Patient Management</h2>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm flex items-center">
          <FaUserPlus className="mr-2" /> Add New Patient
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
          <div className="relative w-full md:w-64 mb-4 md:mb-0">
            <input 
              type="text" 
              placeholder="Search patients..." 
              className="pl-9 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          
          <div className="flex space-x-2">
            <button className="px-3 py-1 rounded-md text-sm bg-blue-100 text-blue-700">
              All Patients
            </button>
            <button className="px-3 py-1 rounded-md text-sm bg-gray-100 text-gray-700">
              Recent
            </button>
            <button className="px-3 py-1 rounded-md text-sm bg-gray-100 text-gray-700">
              Critical
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Age/Gender</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Condition</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Visit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPatients.map(patient => (
                <tr key={patient.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        {patient.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                        <div className="text-sm text-gray-500">Patient #{patient.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{patient.age} years</div>
                    <div className="text-sm text-gray-500">{patient.gender}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {patient.condition}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.lastVisit}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="p-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100" title="View Profile">
                        <FaUserMd />
                      </button>
                      <button className="p-1 rounded bg-green-50 text-green-600 hover:bg-green-100" title="Medical Records">
                        <FaFileMedical />
                      </button>
                      <button className="p-1 rounded bg-purple-50 text-purple-600 hover:bg-purple-100" title="Add Notes">
                        <FaNotesMedical />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <h4 className="font-semibold text-blue-900 mb-2">Total Patients</h4>
          <p className="text-3xl font-bold text-blue-700">248</p>
          <p className="text-sm text-blue-600">+12 this month</p>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg border border-green-100">
          <h4 className="font-semibold text-green-900 mb-2">Active Cases</h4>
          <p className="text-3xl font-bold text-green-700">186</p>
          <p className="text-sm text-green-600">75% of total patients</p>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
          <h4 className="font-semibold text-purple-900 mb-2">Critical Cases</h4>
          <p className="text-3xl font-bold text-purple-700">24</p>
          <p className="text-sm text-purple-600">9.7% of total patients</p>
        </div>
      </div>
    </div>
  );
};

export default PatientManagement;