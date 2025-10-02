import { FaBell, FaUser, FaSignOutAlt } from 'react-icons/fa';
import type { User } from '../../data/auth';

type DashboardHeaderProps = {
  user: User;
  onLogout: () => void;
};

export function DashboardHeader({ user, onLogout }: DashboardHeaderProps) {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-white font-bold text-xl">HealthConnect</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button className="p-2 text-white cursor-pointer hover:bg-blue-700 rounded-full transition-colors">
                <FaBell className="text-xl" />
                <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">2</span>
              </button>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-blue-600 font-bold cursor-pointer">
                  <FaUser />
                </span>
              </div>
              <span className="text-white font-medium">{user.firstName} {user.lastName}</span>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 cursor-pointer text-white bg-blue-700 hover:bg-blue-900 px-3 py-2 rounded-md transition-colors"
            >
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}