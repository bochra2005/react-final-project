import  { useState } from 'react';
import { FaCalendarAlt, FaUserClock, FaUserPlus, FaSearch } from 'react-icons/fa';
export function AppointmentManagement ()  {
  const [filter, setFilter] = useState('all');
  const appointments = [
    { id: 1, patient: 'John Smith', date: '2024-01-15', time: '9:00 AM', type: 'Check-up', status: 'completed' },
    { id: 2, patient: 'Emily Davis', date: '2024-01-18', time: '10:30 AM', type: 'Follow-up', status: 'scheduled' },
    { id: 3, patient: 'Michael Brown', date: '2024-01-20', time: '2:15 PM', type: 'Consultation', status: 'scheduled' },
    { id: 4, patient: 'Sarah Wilson', date: '2024-01-22', time: '11:00 AM', type: 'Check-up', status: 'scheduled' },
    { id: 5, patient: 'David Lee', date: '2024-01-14', time: '3:30 PM', type: 'Emergency', status: 'completed' },
  ];
  const filteredAppointments = filter === 'all' 
    ? appointments 
    : appointments.filter(app => app.status === filter);
    return (
    <div className="appointment-management">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Appointment Management</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center">
          <FaUserPlus className="mr-2" /> New Appointment
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
          <div className="flex space-x-2 mb-4 md:mb-0">
            <button 
              className={`px-3 py-1 rounded-md text-sm ${filter === 'all' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`px-3 py-1 rounded-md text-sm ${filter === 'scheduled' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}
              onClick={() => setFilter('scheduled')}
            >
              Upcoming
            </button>
            <button 
              className={`px-3 py-1 rounded-md text-sm ${filter === 'completed' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
          
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search appointments..." 
              className="pl-9 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-full md:w-auto"
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAppointments.map(appointment => (
                <tr key={appointment.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{appointment.patient}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{appointment.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{appointment.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{appointment.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      appointment.status === 'scheduled' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {appointment.status === 'scheduled' ? 'Upcoming' : 'Completed'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                    <button className="text-green-600 hover:text-green-900 mr-3">Edit</button>
                    <button className="text-red-600 hover:text-red-900">Cancel</button>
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
            <FaCalendarAlt className="text-blue-600 mr-2" />
            <h4 className="font-semibold text-blue-900">Calendar View</h4>
          </div>
          <p className="text-sm text-blue-800 mb-3">View and manage appointments in calendar format</p>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Open Calendar
          </button>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
          <div className="flex items-center mb-3">
            <FaUserClock className="text-purple-600 mr-2" />
            <h4 className="font-semibold text-purple-900">Scheduling Rules</h4>
          </div>
          <p className="text-sm text-purple-800 mb-3">Configure your availability and scheduling preferences</p>
          <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Manage Settings
          </button>
        </div>
      </div>
    </div>
  );
};

