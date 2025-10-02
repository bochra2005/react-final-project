import React ,{ useState } from 'react';
import { useNavigate } from 'react-router';
import type { AuthFormData, AuthMode, UserRole, AuthView, User } from '../data/auth';
import { FaUser } from "react-icons/fa";
import { FaUserDoctor } from "react-icons/fa6";
import { useAuth } from '../context/AuthContext';

export function Login()  {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState<AuthView>('role-selection');
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [currentRole, setCurrentRole] = useState<UserRole>('patient');

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Handle role selection
  const handleRoleSelect = (role: UserRole) => {
    setCurrentRole(role);
    setCurrentView(role === 'patient' ? 'patient-auth' : 'doctor-auth');
    setAuthMode('login');
  };

  // Handle back to role selection
  const handleBackToRoleSelection = () => {
    setCurrentView('role-selection');
  };

  // Handle authentication
  const handleAuthSubmit = (data: AuthFormData) => {
    // Create a user object with the form data
    const user: User = {
      id: Math.random().toString(36).substr(2, 9), // Generate a random ID (in a real app, this would come from the backend)
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: currentRole,
      phoneNumber: data.phoneNumber,
      dateOfBirth: data.dateOfBirth,
      licenseNumber: currentRole === 'doctor' ? data.licenseNumber : undefined,
      specialization: currentRole === 'doctor' ? data.specialization : undefined
    };
    
    // Login the user (in a real app, this would verify credentials with the backend)
    login(user);
    
    // Navigate to the dashboard
    navigate('/dashboard');
  };

  // Toggle between login and signup
  const toggleAuthMode = () => {
    setAuthMode(authMode === 'login' ? 'signup' : 'login');
  };

  return (
    <div className="min-h-screen bg-gray-50">


      {/* Main Content */}
      <div className="py-12">
        {currentView === 'role-selection' && (
          <RoleSelectionView onRoleSelect={handleRoleSelect} />
        )}

        {currentView === 'patient-auth' && (
          <AuthFormView
            role="patient"
            authMode={authMode}
            onAuthModeChange={toggleAuthMode}
            onBack={handleBackToRoleSelection}
            onSubmit={handleAuthSubmit}
          />
        )}

        {currentView === 'doctor-auth' && (
          <AuthFormView
            role="doctor"
            authMode={authMode}
            onAuthModeChange={toggleAuthMode}
            onBack={handleBackToRoleSelection}
            onSubmit={handleAuthSubmit}
          />
        )}
      </div>


 
    </div>
  );
};

// Role Selection Component
const RoleSelectionView: React.FC<{ onRoleSelect: (role: UserRole) => void }> = ({ onRoleSelect }) => {
  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-blue-600">Prime Care</span>
        </h1>
        <p className="text-xl text-gray-600">Please select your role to continue</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Patient Card */}
        <div 
          onClick={() => onRoleSelect('patient')}
          className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group border-2 border-transparent hover:border-blue-500"
        >
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
              <i className="fas fa-user-injured text-blue-600 text-3xl"><FaUser />
</i>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">Patient</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Access your medical records, book appointments, and communicate with your healthcare providers
            </p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors w-full cursor-pointer">
              Continue as Patient
            </button>
          </div>
        </div>

        {/* Doctor Card */}
        <div 
          onClick={() => onRoleSelect('doctor')}
          className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group border-2 border-transparent hover:border-green-500"
        >
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
              <i className="fas fa-user-md text-green-600 text-3xl"><FaUserDoctor />
</i>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">Doctor</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Manage appointments, view patient records, and provide exceptional medical care
            </p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors w-full mt-5 cursor-pointer">
              Continue as Doctor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Auth Form Component
interface AuthFormViewProps {
  role: UserRole;
  authMode: AuthMode;
  onAuthModeChange: () => void;
  onBack: () => void;
  onSubmit: (data: AuthFormData) => void;
}

const AuthFormView: React.FC<AuthFormViewProps> = ({
  role,
  authMode,
  onAuthModeChange,
  onBack,
  onSubmit
}) => {
  const [formData, setFormData] = useState<AuthFormData>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    licenseNumber: '',
    specialization: '',
    phoneNumber: '',
    dateOfBirth: '',
    rememberMe: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const roleConfig = {
    patient: {
      color: 'blue',
      icon: <FaUser/>,
      title: 'Patient',
      description: authMode === 'login' 
        ? 'Access your personal health portal' 
        : 'Create your personal health account'
    },
    doctor: {
      color: 'green',
      icon: <FaUserDoctor/>,
      title: 'Doctor',
      description: authMode === 'login'
        ? 'Access your medical dashboard'
        : 'Join our network of healthcare professionals'
    }
  };

  const config = roleConfig[role];

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`w-16 h-16 bg-${config.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
              <i className={`text-${config.color}-600 text-2xl`}>{config.icon}
</i>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              {config.title} {authMode === 'login' ? 'Login' : 'Sign Up'}
            </h2>
            <p className="text-gray-600 mt-2">{config.description}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {authMode === 'signup' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {authMode === 'signup' && role === 'patient' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </>
            )}

            {authMode === 'signup' && role === 'doctor' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    License Number
                  </label>
                  <input
                    type="text"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specialization
                  </label>
                  <input
                    type="text"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {authMode === 'login' && (
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Remember me</span>
                </label>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-500">
                  Forgot password?
                </a>
              </div>
            )}

            <button
              type="submit"
              className={`w-full bg-${config.color}-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-${config.color}-700 transition-colors`}
            >
              {authMode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center space-y-4">
            <p className="text-gray-600">
              {authMode === 'login' ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={onAuthModeChange}
                className={`ml-2 text-${config.color}-600 hover:text-${config.color}-500 font-medium`}
              >
                {authMode === 'login' ? 'Sign up' : 'Login'}
              </button>
            </p>
            
            <button
              onClick={onBack}
              className="text-gray-600 hover:text-gray-500 flex items-center justify-center space-x-2 mx-auto"
            >
              <i className="fas fa-arrow-left"></i>
              <span>Back to Role Selection</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
