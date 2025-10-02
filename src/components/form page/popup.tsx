import { useEffect } from "react";
import { SuccessPopup } from "./success-popup";
import { ConfirmationPopup } from "./confirmation-popup";
import { CancellationPopup } from "./cancellation-popup";

type PopupProps = {
  showPopup: string;
  setShowPopup: (value: string) => void;
  formData: any;
  resetForm: () => void;
};

export function Popup({ showPopup, setShowPopup, formData, resetForm }: PopupProps) {
  const handleSubmit = () => {
    // Handle form submission logic
    setShowPopup('success');
  };

  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (showPopup) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showPopup]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && showPopup) {
        setShowPopup('');
      }
    };

    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [showPopup]);

  return (
    <>
      {showPopup === 'confirmation' && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" aria-hidden="true">
          <ConfirmationPopup 
            isOpen={showPopup === 'confirmation'} 
            onClose={() => setShowPopup('')} 
            onConfirm={handleSubmit}
            formData={formData} 
          />
        </div>
      )}
      
      {showPopup === 'cancellation' && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" aria-hidden="true">
          <CancellationPopup 
            isOpen={showPopup === 'cancellation'} 
            onClose={() => setShowPopup('')} 
            onConfirm={() => window.location.href = '/'} 
          />
        </div>
      )}
      
      {showPopup === 'success' && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" aria-hidden="true">
          <SuccessPopup 
            isOpen={showPopup === 'success'} 
            onClose={() => {
              setShowPopup('');
              resetForm();
            }}
            formData={formData}
          />
        </div>
      )}
    </>
  );
}