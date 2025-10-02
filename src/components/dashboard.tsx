import type { User } from '../data/auth';
import {PatientDashboard} from './patient';
import {DoctorDashboard} from './doctor';

interface DashboardRouterProps {
  user: User;
  onLogout: () => void;
}

export function DashboardRouter({ user, onLogout }:DashboardRouterProps)  {
  switch (user.role) {
    case 'patient':
      return <PatientDashboard user={user} onLogout={onLogout} />;
    case 'doctor':
      return <DoctorDashboard user={user} onLogout={onLogout} />;
    case 'admin':
      return <div>Admin Dashboard - Coming Soon</div>;
    default:
      return <div>Unknown Role</div>;
  }
};

export default DashboardRouter;