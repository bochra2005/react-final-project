
import type { FormSectionProps } from '../../data/form-types';

export function MedicalHistory({ formData, onChange }: FormSectionProps) {
  return (
    <div className="border-b border-blue-200 pb-8">
      <SectionHeader number="3" title="Medical History" />
      
      <div className="space-y-4">
        <FormField name="primaryCarePhysician" label="Primary Care Physician" value={formData.primaryCarePhysician} onChange={onChange} />
        
        <TextAreaField name="medicalHistory" label="Medical History" value={formData.medicalHistory} onChange={onChange} 
          placeholder="Chronic conditions, past illnesses, family medical history..." rows={3} />
        
        <div className="grid md:grid-cols-2 gap-4">
          <TextAreaField name="currentMedications" label="Current Medications" value={formData.currentMedications} onChange={onChange}
            placeholder="Medications, dosages, frequency..." rows={2} />
          <TextAreaField name="allergies" label="Known Allergies" value={formData.allergies} onChange={onChange}
            placeholder="Drug allergies, food allergies, environmental allergies..." rows={2} />
        </div>
        
        <TextAreaField name="previousSurgeries" label="Previous Surgeries" value={formData.previousSurgeries} onChange={onChange}
          placeholder="Surgical procedures with dates..." rows={2} />
      </div>
    </div>
  );
}

function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
        <span className="text-blue-600 text-sm font-bold">{number}</span>
      </div>
      <h3 className="text-lg font-semibold text-blue-900">{title}</h3>
    </div>
  );
}

function FormField({ name, label, value, onChange }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">{label}</label>
      <input type="text" name={name} value={value} onChange={onChange}
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500" />
    </div>
  );
}

function TextAreaField({ name, label, value, onChange, placeholder, rows }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">{label}</label>
      <textarea name={name} value={value} onChange={onChange} rows={rows} placeholder={placeholder}
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500" />
    </div>
  );
}