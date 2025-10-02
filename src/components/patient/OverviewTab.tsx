import { FaCalendar, FaPrescription, FaUserMd, FaHeartbeat, FaExclamationTriangle, FaChevronRight } from 'react-icons/fa';

export function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <FaCalendar className="text-blue-600 text-xl mr-3" />
              <div>
                <h3 className="text-sm font-medium text-gray-700">Next Appointment</h3>
                <p className="text-lg font-bold text-blue-800">Dec 15</p>
                <p className="text-xs text-blue-600">Dr. Smith - 2:30 PM</p>
              </div>
            </div>
            <FaChevronRight className="text-blue-400" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <FaPrescription className="text-green-600 text-xl mr-3" />
              <div>
                <h3 className="text-sm font-medium text-gray-700">Prescriptions</h3>
                <p className="text-lg font-bold text-green-800">3 Active</p>
                <p className="text-xs text-orange-600 flex items-center">
                  <FaExclamationTriangle className="mr-1" /> 2 need refill
                </p>
              </div>
            </div>
            <FaChevronRight className="text-green-400" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <FaUserMd className="text-purple-600 text-xl mr-3" />
              <div>
                <h3 className="text-sm font-medium text-gray-700">Care Team</h3>
                <p className="text-lg font-bold text-purple-800">Dr. Johnson</p>
                <p className="text-xs text-purple-600">Family Medicine</p>
              </div>
            </div>
            <FaChevronRight className="text-purple-400" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 p-4 rounded-lg border border-emerald-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <FaHeartbeat className="text-emerald-600 text-xl mr-3" />
              <div>
                <h3 className="text-sm font-medium text-gray-700">Health Score</h3>
                <p className="text-lg font-bold text-emerald-800">85/100</p>
                <p className="text-xs text-emerald-600">Excellent</p>
              </div>
            </div>
            <FaChevronRight className="text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-blue-50 rounded-lg">
            <FaCalendar className="text-blue-600 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium">Appointment scheduled with Dr. Smith</p>
              <p className="text-xs text-gray-500">December 15, 2024 at 2:30 PM</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-green-50 rounded-lg">
            <FaPrescription className="text-green-600 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium">Prescription refilled: Lisinopril</p>
              <p className="text-xs text-gray-500">2 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}