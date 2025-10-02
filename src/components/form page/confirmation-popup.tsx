import { useEffect, useState } from 'react';
import { FaCalendarCheck, FaUserMd, FaClock, FaEnvelope, FaNotesMedical } from 'react-icons/fa';

interface PopupProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  formData?: {
    date: string;
    professional: string;
    reason: string;
    email: string;
    time?: string;
  };
}

export function ConfirmationPopup({ isOpen, onClose, onConfirm, formData }: PopupProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen && !isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Main Card */}
      <div 
        className="bg-white rounded-lg shadow-md max-w-md w-full transform transition-all duration-300 animate-fade-in"
      >
        <div className="p-6">
          {/* Simple Icon */}
          <div className="flex justify-center mb-4">
            <FaCalendarCheck className="w-8 h-8 text-blue-500" />
          </div>

          {/* Title */}
          <h2 className="text-xl font-semibold text-center text-gray-800 mb-2">
            Confirm Appointment
          </h2>
          
          <p className="text-gray-600 text-center mb-6 text-sm">
            Please review your appointment details
          </p>

          {/* Appointment Details */}
          <div className="bg-gray-50 rounded-md p-4 mb-6 border border-gray-100">
            <div className="space-y-3">
              {/* Professional */}
              <div className="flex items-center">
                <FaUserMd className="text-gray-400 mr-3 w-4 h-4" />
                <span className="text-sm text-gray-500 w-1/3">Professional</span>
                <span className="text-sm text-gray-800">{formData?.professional || 'Dr. Smith'}</span>
              </div>
              
              {/* Date & Time */}
              <div className="flex items-center">
                <FaClock className="text-gray-400 mr-3 w-4 h-4" />
                <span className="text-sm text-gray-500 w-1/3">Date & Time</span>
                <span className="text-sm text-gray-800">
                  {formData?.date || '22/06'} • {formData?.time || '10:00 AM'}
                </span>
              </div>
              
              {/* Reason */}
              <div className="flex items-center">
                <FaNotesMedical className="text-gray-400 mr-3 w-4 h-4" />
                <span className="text-sm text-gray-500 w-1/3">Reason</span>
                <span className="text-sm text-gray-800">{formData?.reason || 'Consultation'}</span>
              </div>
              
              {/* Email */}
              <div className="flex items-center">
                <FaEnvelope className="text-gray-400 mr-3 w-4 h-4" />
                <span className="text-sm text-gray-500 w-1/3">Email</span>
                <span className="text-sm text-gray-800">{formData?.email || 'your@email.com'}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 px-4 border border-gray-300 text-gray-600 rounded-md hover:bg-gray-50 transition-colors"
            >
              Review
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-2.5 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              Confirm Booking
            </button>
          </div>

          {/* Security Note */}
          <p className="text-xs text-gray-400 text-center mt-6 flex items-center justify-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            Your information is secure and encrypted
          </p>
        </div>
      </div>
    </div>
  );
}

// Success Popup Component
export function SuccessPopup({ isOpen, onClose, formData }: Omit<PopupProps, 'onConfirm'>) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen && !isVisible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
      isOpen ? 'bg-black/20 backdrop-blur-sm' : 'bg-transparent'
    }`}>
      <div className={`relative bg-white rounded-3xl shadow-2xl max-w-md w-full transform transition-all duration-500 ${
        isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10'
      }`}>
        
        <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-3xl opacity-20 blur-sm -z-10"></div>
        
        <div className="relative p-8 text-center">
          {/* Animated Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <svg 
                  className="w-12 h-12 text-white animate-bounce" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2.5} 
                    d="M5 13l4 4L19 7" 
                  />
                </svg>
              </div>
              {/* Confetti Animation */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-pink-400 rounded-full animate-pulse delay-150"></div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text t">
            Appointment Confirmed!
          </h2>
          
          <p className="text-gray-600 mb-6 leading-relaxed">
            Thank you for choosing our Medical Center. We're excited to see you!
          </p>

          {/* Confirmation Details */}
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 mb-6 border border-green-100">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Confirmation #</span>
                <span className="font-mono font-bold text-gray-800">MC{Date.now().toString().slice(-6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date</span>
                <span className="font-semibold text-gray-800">{formData?.date || '22/06'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Email Sent</span>
                <span className="font-semibold text-blue-600">{formData?.email || 'your@email.com'}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-green-600 hover:to-blue-600 active:scale-95 transition-all duration-200"
          >
            Got It!
          </button>

          <p className="text-xs text-gray-400 mt-4">
            We'll send you a reminder 24 hours before your appointment
          </p>
        </div>
      </div>
    </div>
  );
}