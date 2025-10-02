import { FaUserMd, FaCalendar, FaPrescription, FaHistory } from 'react-icons/fa';

type DashboardNavigationProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export function DashboardNavigation({ activeTab, onTabChange }: DashboardNavigationProps) {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: FaUserMd },
    { id: 'appointments', label: 'Appointments', icon: FaCalendar },
    { id: 'prescriptions', label: 'Prescriptions', icon: FaPrescription },
    { id: 'medical-history', label: 'Medical History', icon: FaHistory },
    { id: 'doctors', label: 'Find Doctors', icon: FaUserMd },
  ];

  return (
    <div className="flex flex-wrap mt-4 border-b border-gray-200">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onTabChange(id)}
          className={`mr-3 sm:mr-4 py-2 px-3 sm:px-4 font-medium flex cursor-pointer items-center ${
            activeTab === id
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Icon className="mr-2" /> {label}
        </button>
      ))}
    </div>
  );
}