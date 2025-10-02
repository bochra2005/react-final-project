import { FaCalendar, FaClock, FaUserMd } from 'react-icons/fa';

export function AppointmentsTab() {
  const appointments = [
    {
      id: 1,
      doctor: 'Dr. Smith',
      specialty: 'Cardiology',
      date: '2024-12-15',
      time: '10:00 AM',
      status: 'Confirmed'
    },
    {
      id: 2,
      doctor: 'Dr. Johnson',
      specialty: 'Family Medicine',
      date: '2024-12-20',
      time: '2:30 PM',
      status: 'Pending'
    },
    {
      id: 3,
      doctor: 'Dr. Williams',
      specialty: 'Dermatology',
      date: '2024-12-22',
      time: '11:15 AM',
      status: 'Confirmed'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Your Appointments</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
          Book New Appointment
        </button>
      </div>
      
      <div className="space-y-4">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <FaUserMd className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{appointment.doctor}</h3>
                  <p className="text-gray-600">{appointment.specialty}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <div className="flex items-center">
                      <FaCalendar className="mr-1" />
                      {appointment.date}
                    </div>
                    <div className="flex items-center">
                      <FaClock className="mr-1" />
                      {appointment.time}
                    </div>
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm ${
                appointment.status === 'Confirmed' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {appointment.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}