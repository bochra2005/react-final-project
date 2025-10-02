import { FaUserDoctor } from "react-icons/fa6";
import { useState } from "react";
import {
  FaCalendar,
  FaUserInjured,
  FaStethoscope,
  FaSignOutAlt,
  FaBell,
  FaClock,
  FaPrescriptionBottleAlt,
  FaFileMedical,
} from "react-icons/fa";

import PatientManagement from "./doctor/PatientManagement";
import { AppointmentManagement } from "./doctor/AppointmentManagement";
import { PrescriptionGenerator } from "./doctor/PrescriptionGenerator";
import { MedicalRecordsAccess } from "./doctor/MedicalRecordsAccess";
import type { User } from "../data/auth";

interface DoctorDashboardProps {
  user: User;
  onLogout: () => void;
}

export function DoctorDashboard({ user, onLogout }: DoctorDashboardProps) {
  const [activeTab, setActiveTab] = useState("appointments");

  const renderTabContent = () => {
    switch (activeTab) {
      case "appointments":
        return <AppointmentManagement />;
      case "patients":
        return <PatientManagement />;
      case "records":
        return <MedicalRecordsAccess />;
      case "prescriptions":
        return <PrescriptionGenerator />;
      default:
        return null;
    }
  };

 
  const todaysAppointments = [
    { id: 1, patient: "John Doe", time: "9:00 AM", type: "Consultation", status: "Scheduled" },
    { id: 2, patient: "Jane Smith", time: "10:30 AM", type: "Follow-up", status: "Scheduled" },
    { id: 3, patient: "Mike Johnson", time: "2:00 PM", type: "Checkup", status: "Scheduled" },
  ];

  const recentPatients = [
    { id: 1, name: "John Doe", lastVisit: "2024-01-10", condition: "Hypertension" },
    { id: 2, name: "Jane Smith", lastVisit: "2024-01-08", condition: "Diabetes" },
    { id: 3, name: "Mike Johnson", lastVisit: "2024-01-05", condition: "Asthma" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-green-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <FaStethoscope className="text-white text-2xl mr-3" />
              <h1 className="text-2xl font-bold text-white">Prime Care Doctor Portal</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="p-2 text-white cursor-pointer hover:bg-green-700 rounded-full transition-colors">
                  <FaBell className="text-xl" />
                  <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                    3
                  </span>
                </button>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border-2 border-white">
                  <span className="text-green-600 font-semibold">
                    <FaUserDoctor />
                  </span>
                </div>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 cursor-pointer text-white bg-green-700 hover:bg-green-900 px-3 py-2 rounded-md transition-colors"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg shadow-sm p-6 mb-8 border-l-4 border-green-500">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Good morning, Dr. {user.lastName}!
              </h2>
              <p className="text-gray-600">You have {todaysAppointments.length} appointments today</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-gray-900">
                License: <span className="text-green-600">{user.licenseNumber}</span>
              </p>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm inline-block">
                Active Status
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex mt-6 border-b border-gray-200 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveTab("appointments")}
              className={`mr-4 py-2 px-3 font-medium flex items-center whitespace-nowrap ${
                activeTab === "appointments"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <FaCalendar className="mr-2" /> Appointments
            </button>
            <button
              onClick={() => setActiveTab("patients")}
              className={`mr-4 py-2 px-3 font-medium flex items-center whitespace-nowrap ${
                activeTab === "patients"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <FaUserInjured className="mr-2" /> Patients
            </button>
            <button
              onClick={() => setActiveTab("records")}
              className={`mr-4 py-2 px-3 font-medium flex items-center whitespace-nowrap ${
                activeTab === "records"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <FaFileMedical className="mr-2" /> Medical Records
            </button>
            <button
              onClick={() => setActiveTab("prescriptions")}
              className={`mr-4 py-2 px-3 font-medium flex items-center whitespace-nowrap ${
                activeTab === "prescriptions"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <FaPrescriptionBottleAlt className="mr-2" /> Prescriptions
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 flex items-center">
            <FaCalendar className="text-blue-600 text-2xl mr-4" />
            <div>
              <p className="text-sm text-gray-600">Today's Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{todaysAppointments.length}</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 flex items-center">
            <FaUserInjured className="text-green-600 text-2xl mr-4" />
            <div>
              <p className="text-sm text-gray-600">Total Patients</p>
              <p className="text-2xl font-bold text-gray-900">127</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 flex items-center">
            <FaClock className="text-purple-600 text-2xl mr-4" />
            <div>
              <p className="text-sm text-gray-600">Pending Consultations</p>
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 flex items-center">
            <FaStethoscope className="text-red-600 text-2xl mr-4" />
            <div>
              <p className="text-sm text-gray-600">Urgent Cases</p>
              <p className="text-2xl font-bold text-gray-900">2</p>
            </div>
          </div>
        </div>

        {/* Dynamic Tab Content */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          {renderTabContent()}
        </div>

       
       
              </div>
            </div>
    
  );
}
