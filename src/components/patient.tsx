import  { useState } from 'react';
import type { User } from '../data/auth';
import { PrescriptionViewer } from './patient/PrescriptionViewer';
import { DoctoFinder } from './patient/DoctorFinder';
import { DashboardHeader } from './patient/DashboardHeader';
import { DashboardNavigation } from './patient/DashboardNavigation';
import { OverviewTab } from './patient/OverviewTab';
import { AppointmentsTab } from './patient/AppointmentsTab';
import { MedicalHistoryTab } from './patient/MedicalHistoryTab';
type PatientDashboardProps = {
  user: User;
  onLogout: () => void;
};
export function PatientDashboard({ user, onLogout }: PatientDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab  />;
      case 'appointments':
        return <AppointmentsTab />;
      case 'prescriptions':
        return <PrescriptionViewer />;
      case 'medical-history':
        return <MedicalHistoryTab />;
      case 'doctors':
        return <DoctoFinder/>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={user} onLogout={onLogout} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        
        <div className="mt-8">
          {renderTabContent()}
        </div>
      </main>
    </div>
  );
}
