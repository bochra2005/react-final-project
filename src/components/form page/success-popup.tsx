import { FaCheckCircle, FaCalendarAlt, FaEnvelope, FaUserMd } from 'react-icons/fa';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  formData?: {
    date: string;
    professional: string;
    reason: string;
    email: string;
    time?: string;
  };
};

export function SuccessPopup({ onClose, formData }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-md w-full animate-fade-in">
      <div className="bg-green-500 px-6 py-4">
        <h3 className="text-lg font-medium text-white flex items-center gap-2">
          <FaCheckCircle /> Appointment Confirmed
        </h3>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-center mb-4">
          <FaCheckCircle className="w-8 h-8 text-green-500" />
        </div>
        
        <div className="text-center mb-6">
          <p className="text-gray-800 text-lg font-medium mb-2">Your appointment has been scheduled</p>
          <p className="text-gray-600 mb-4 text-sm">We've sent a confirmation email with all the details.</p>
          
          <div className="bg-gray-50 p-4 rounded-md border border-gray-100 mb-4">
            <div className="space-y-3">
              {/* Professional */}
              <div className="flex items-center">
                <FaUserMd className="text-gray-400 mr-3 w-4 h-4" />
                <span className="text-sm text-gray-500 w-1/3">Professional</span>
                <span className="text-sm text-gray-800">{formData?.professional || 'Dr. Sarah Johnson'}</span>
              </div>
              
              {/* Date & Time */}
              <div className="flex items-center">
                <FaCalendarAlt className="text-gray-400 mr-3 w-4 h-4" />
                <span className="text-sm text-gray-500 w-1/3">Date & Time</span>
                <span className="text-sm text-gray-800">
                  {formData?.date || '22/06/2024'} • {formData?.time || '10:00 AM'}
                </span>
              </div>
              
              {/* Email */}
              <div className="flex items-center">
                <FaEnvelope className="text-gray-400 mr-3 w-4 h-4" />
                <span className="text-sm text-gray-500 w-1/3">Email</span>
                <span className="text-sm text-gray-800">{formData?.email || 'your@email.com'}</span>
              </div>
            </div>
          </div>
        </div>
        
        <button
          onClick={onClose}
          className="w-full py-2.5 px-4 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
        >
          Return to Homepage
        </button>
      </div>
    </div>
  );
}