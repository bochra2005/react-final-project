import { FormSection } from './form-section';
import { InputField } from './input-fields';
import { SelectField } from './select-field';
import { TextAreaField } from './textarea-field';
import { DoctorSelector } from './doctor-selection';
import { UrgencySelector } from './urgency-selector';
import { FormButtons } from './form-button';
import { doctors } from '../../data/doctors';
import { FaUserAlt, FaNotesMedical, FaCalendarCheck, FaClipboardList,} from 'react-icons/fa';

type Props = {
  formData: any;
  handleChange: (e: any) => void;
  handleSubmit: (e: any) => void;
  setShowPopup: (s: string) => void;
};

export function FormContainer({ formData, handleChange, handleSubmit, setShowPopup }: Props) {
  const departments = ['Primary Care','Cardiology','Dermatology','Orthopedics','Neurology','Pediatrics'];
  const timeSlots = ['08:00 AM','09:00 AM','10:00 AM','11:00 AM','01:00 PM','02:00 PM','03:00 PM','04:00 PM'];
  const urgencyLevels = ['Routine check-up','Urgent care','Emergency Consultation'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden mb-8 transform transition-all hover:shadow-2xl">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-8">
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <FaClipboardList className="text-blue-200" />
              Patient Registration Form
            </h2>
            <p className="text-blue-100 mt-2 text-lg">Please complete all required fields for optimal medical care</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl p-8 space-y-10">
          <FormSection title="Personal Information" number="1" icon={<FaUserAlt className="text-blue-500" />}>
            <div className="grid md:grid-cols-2 gap-6">
              <InputField 
                label="First Name" 
                name="firstName" 
                value={formData.firstName} 
                onChange={handleChange}
                required
                placeholder="Enter your first name"
              />
              <InputField 
                label="Last Name" 
                name="lastName" 
                value={formData.lastName} 
                onChange={handleChange}
                required
                placeholder="Enter your last name"
              />
              <InputField 
                label="Email Address" 
                name="email" 
                type="email" 
                value={formData.email} 
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
              <InputField 
                label="Phone Number" 
                name="phone" 
                type="tel" 
                value={formData.phone} 
                onChange={handleChange}
                required
                placeholder="(123) 456-7890"
              />
              <InputField 
                label="Date of Birth" 
                name="dateOfBirth" 
                type="date" 
                value={formData.dateOfBirth} 
                onChange={handleChange}
                required
              />
              <SelectField 
                label="Gender" 
                name="gender" 
                value={formData.gender} 
                onChange={handleChange} 
                options={['','Male','Female','Other']}
                required
              />
            </div>
          </FormSection>

          <FormSection title="Medical History" number="2" icon={<FaNotesMedical className="text-blue-500" />}>
            <InputField 
              label="Primary Care Physician" 
              name="primaryCarePhysician" 
              value={formData.primaryCarePhysician} 
              onChange={handleChange}
              placeholder="Dr. Name"
            />
            <TextAreaField 
              label="Medical History" 
              name="medicalHistory" 
              value={formData.medicalHistory} 
              onChange={handleChange}
              placeholder="List any chronic conditions, past illnesses, etc."
            />
            <TextAreaField 
              label="Current Medications" 
              name="currentMedications" 
              value={formData.currentMedications} 
              onChange={handleChange}
              placeholder="List all current medications and dosages"
            />
            <TextAreaField 
              label="Allergies" 
              name="allergies" 
              value={formData.allergies} 
              onChange={handleChange}
              placeholder="List any drug, food, or environmental allergies"
            />
            <TextAreaField 
              label="Previous Surgeries" 
              name="previousSurgeries" 
              value={formData.previousSurgeries} 
              onChange={handleChange}
              placeholder="List any previous surgeries with dates if known"
            />
          </FormSection>

          <FormSection title="Appointment Details" number="3" icon={<FaCalendarCheck className="text-blue-500" />}>
            <SelectField 
              label="Department" 
              name="department" 
              value={formData.department} 
              onChange={handleChange} 
              options={['', ...departments]} 
              required
            />
            <UrgencySelector 
              urgency={formData.urgency} 
              handleChange={handleChange} 
              levels={urgencyLevels} 
            />
            <DoctorSelector 
              doctors={doctors} 
              selectedDoctor={formData.preferredDoctor} 
              setSelectedDoctor={(name)=>handleChange({target:{name:'preferredDoctor', value:name}})}
            />
            <div className="grid md:grid-cols-2 gap-6">
              <InputField 
                label="Appointment Date" 
                name="appointmentDate" 
                type="date" 
                value={formData.appointmentDate} 
                onChange={handleChange}
                required
              />
              <SelectField 
                label="Preferred Time" 
                name="appointmentTime" 
                value={formData.appointmentTime} 
                onChange={handleChange} 
                options={['', ...timeSlots]} 
                required
              />
            </div>
            <TextAreaField 
              label="Reason for Visit" 
              name="visitReason" 
              value={formData.visitReason} 
              onChange={handleChange}
              placeholder ="Please describe the reason for your appointment"
              required
            />
          </FormSection>

          <div className="pt-4 border-t border-gray-200">
            <FormButtons setShowPopup={setShowPopup}/>
          </div>
        </form>
      </div>
    </div>
  );
}
