import { useState } from 'react';
import { 
  FaCalendar, 
  FaUserInjured, 
  FaPrescriptionBottleAlt, 
  FaStethoscope, 
  FaChartLine,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle
} from 'react-icons/fa';

import { AppointmentManagement } from '../components/doctor/AppointmentManagement';
import { PatientRecords } from '../components/doctor/PatientRecords';
import { PrescriptionGenerator } from '../components/doctor/PrescriptionGenerator';

export function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const quickStats = [
    { icon: FaCalendar, label: "Today's Appointments", value: "12", color: "blue", status: "3 pending" },
    { icon: FaUserInjured, label: "Active Patients", value: "127", color: "green", status: "8 new this week" },
    { icon: FaClock, label: "Pending Reviews", value: "5", color: "orange", status: "2 urgent" },
    { icon: FaCheckCircle, label: "Completed Today", value: "8", color: "emerald", status: "67% efficiency" }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "schedule": return <AppointmentManagement />;
      case "patients": return <PatientRecords />;
      case "prescriptions": return <PrescriptionGenerator />;;
      default: return (
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickStats.map((stat, index) => (
              <div key={index} className={`bg-gradient-to-r from-${stat.color}-50 to-${stat.color}-100 p-4 rounded-lg border border-${stat.color}-200`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <stat.icon className={`text-${stat.color}-600 text-xl mr-3`} />
                    <div>
                      <h3 className="text-sm font-medium text-gray-700">{stat.label}</h3>
                      <p className={`text-lg font-bold text-${stat.color}-800`}>{stat.value}</p>
                      <p className="text-xs text-gray-600">{stat.status}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Priority Tasks</h3>
            <div className="space-y-3">
              <div className="flex items-center p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                <FaExclamationTriangle className="text-red-600 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">Urgent: Review lab results for Patient #1247</p>
                  <p className="text-xs text-red-600">Due in 2 hours</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                <FaClock className="text-yellow-600 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-yellow-800">Follow-up call with Mrs. Johnson</p>
                  <p className="text-xs text-yellow-600">Scheduled for 3:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
     
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
       
        <div className="flex mb-6 border-b border-gray-200 overflow-x-auto">
          {[
            { id: "overview", label: "Overview", icon: FaChartLine },
            { id: "schedule", label: "Schedule", icon: FaCalendar },
            { id: "patients", label: "Patients", icon: FaUserInjured },
            { id: "prescriptions", label: "Prescriptions", icon: FaPrescriptionBottleAlt },
            { id: "diagnostics", label: "Diagnostics", icon: FaStethoscope },
            { id: "analytics", label: "Analytics", icon: FaChartLine }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-2 mr-4 font-medium whitespace-nowrap ${
                activeTab === tab.id
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <tab.icon className="mr-2" /> {tab.label}
            </button>
          ))}
        </div>

      
        {renderTabContent()}
      </div>
    </div>
  );
}