import { useState } from 'react';
import type { FormData } from '../data/form-types';
import { FormContainer } from '../components/form page/form-container';
import { Popup } from '../components/form page/popup';

export function Form() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '', gender: '',
    address: '', city: '', state: '', emergencyContact: '', emergencyPhone: '',
    primaryCarePhysician: '', medicalHistory: '', currentMedications: '', allergies: '', previousSurgeries: '',
    department: '', preferredDoctor: '', appointmentDate: '', appointmentTime: '', visitReason: '', symptoms: '', urgency: 'routine'
  });
  const [showPopup, setShowPopup] = useState('');

  const handleChange = (e: React.ChangeEvent<any>) =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const resetForm = () => setFormData({
    firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '', gender: '',
    address: '', city: '', state: '', emergencyContact: '', emergencyPhone: '',
    primaryCarePhysician: '', medicalHistory: '', currentMedications: '', allergies: '', previousSurgeries: '',
    department: '', preferredDoctor: '', appointmentDate: '', appointmentTime: '', visitReason: '', symptoms: '', urgency: 'routine'
  });

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setShowPopup('confirm'); };
  

  return (
    <>
      <FormContainer
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        setShowPopup={setShowPopup}
      />
      <Popup 
        showPopup={showPopup}
        setShowPopup={setShowPopup}
        formData={formData}
        resetForm={resetForm}
      />
    </>
  );
}
