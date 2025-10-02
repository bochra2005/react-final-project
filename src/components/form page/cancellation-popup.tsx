import { useEffect, useState, useRef } from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';

interface CancellationPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function CancellationPopup({ isOpen, onClose, onConfirm }: CancellationPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  
  // Handle visibility state for animations
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      // Focus the confirm button when popup opens
      setTimeout(() => {
        confirmButtonRef.current?.focus();
      }, 50);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Handle escape key press
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [isOpen, onClose]);

  if (!isOpen && !isVisible) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cancellation-title"
    >
      {/* Main Card */}
      <div 
        className="bg-white rounded-lg shadow-md max-w-md w-full transform transition-all duration-300 animate-fade-in"
      >
        <div className="p-6">
          {/* Warning Icon */}
          <div className="flex justify-center mb-4">
            <FaExclamationTriangle className="w-8 h-8 text-red-500" />
          </div>

          {/* Title */}
          <h2 
            id="cancellation-title"
            className="text-xl font-medium text-center text-gray-800 mb-2"
          >
            Cancel Form Submission?
          </h2>

          {/* Message */}
          <p className="text-center text-gray-600 mb-6 text-sm">
            Are you sure you want to cancel? All entered information will be lost.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              className="px-4 py-2.5 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
              onClick={onClose}
            >
              Go Back
            </button>
            <button
              ref={confirmButtonRef}
              className="px-4 py-2.5 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
              onClick={onConfirm}
            >
              Yes, Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}