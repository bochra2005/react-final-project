import { FaCalendar, FaClock } from 'react-icons/fa';
import { Link } from 'react-router';
export function AppointmentScheduling()  {
  const upcomingAppointments = [
    { id: 1, doctor: 'Dr. Smith', date: '2024-01-15', time: '10:00 AM', reason: 'Regular Checkup' },
    { id: 2, doctor: 'Dr. Johnson', date: '2024-01-20', time: '2:30 PM', reason: 'Follow-up' }
  ];
 return (
    <div className="bg-white rounded-lg shadow-md p-6">
     
        <div className="bg-gray-50 p-5 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b pb-2 flex items-center">
            <FaClock className="text-blue-600 mr-2" />
            Upcoming Appointments
          </h3>
         
            <div className="space-y-4">
              {upcomingAppointments.map(appointment => (
                <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200 bg-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{appointment.doctor}</p>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <FaCalendar className="mr-1 text-blue-500" />
                        <span>{appointment.date}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <FaClock className="mr-1 text-blue-500" />
                        <span>{appointment.time}</span>
                      </div>
                      <p className="text-sm text-gray-700 mt-2">{appointment.reason}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">
                        Reschedule
                      </button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium bg-red-50 px-2 py-1 rounded hover:bg-red-100 transition-colors">
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
        
        </div>
          <Link to="/form">
            <button className="bg-blue-600 w-50 h-10 cursor-pointer text-white px-4 py-2 rounded-md">
              Book Appointment
            </button>
          </Link>
      </div>
   
  );
};