
import { FaClock, FaUser, FaPhone, FaVideo } from 'react-icons/fa';

export function AppointmentSchedule() {
  const appointments = [
    { id: 1, time: '09:00', patient: 'John Smith', type: 'Consultation', mode: 'in-person', status: 'confirmed' },
    { id: 2, time: '10:30', patient: 'Mary Johnson', type: 'Follow-up', mode: 'video', status: 'pending' },
    { id: 3, time: '14:00', patient: 'Robert Brown', type: 'Check-up', mode: 'in-person', status: 'confirmed' },
    { id: 4, time: '15:30', patient: 'Lisa Davis', type: 'Consultation', mode: 'phone', status: 'rescheduled' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rescheduled': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'video': return <FaVideo className="text-blue-600" />;
      case 'phone': return <FaPhone className="text-green-600" />;
      default: return <FaUser className="text-gray-600" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Today's Schedule</h2>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
          Add Appointment
        </button>
      </div>

      <div className="space-y-4">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="flex items-center p-4 border rounded-lg hover:bg-gray-50">
            <div className="flex items-center mr-4">
              <FaClock className="text-gray-400 mr-2" />
              <span className="font-medium text-gray-900">{appointment.time}</span>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{appointment.patient}</p>
                  <p className="text-sm text-gray-600">{appointment.type}</p>
                </div>
                
                <div className="flex items-center space-x-3">
                  {getModeIcon(appointment.mode)}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}