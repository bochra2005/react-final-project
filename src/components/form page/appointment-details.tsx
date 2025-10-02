import type { FormSectionProps } from '../../data/form-types';
import { DoctorSelection } from '../doctors/DoctorSelection';

interface AppointmentDetailsProps extends FormSectionProps {
  doctors: any[];
  onSelectDoctor: (doctorName: string) => void;
  departments: string[];
  urgencyLevels: any[];
  timeSlots: string[];
}

export function AppointmentDetails({ formData, onChange, doctors, onSelectDoctor, departments, urgencyLevels, timeSlots }: AppointmentDetailsProps) {
  return (
    <div>
      <SectionHeader number="4" title="Appointment Details" />
      
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <DepartmentSelect departments={departments} value={formData.department} onChange={onChange} />
        <UrgencyLevels urgencyLevels={urgencyLevels} value={formData.urgency} onChange={onChange} />
      </div>

      <DoctorSelection doctors={doctors} selectedDoctor={formData.preferredDoctor} onSelectDoctor={onSelectDoctor} />
      
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <FormField name="appointmentDate" label="Preferred Date" type="date" value={formData.appointmentDate} onChange={onChange} required />
        <TimeSelect timeSlots={timeSlots} value={formData.appointmentTime} onChange={onChange} />
      </div>

      <FormField name="visitReason" label="Reason for Visit" value={formData.visitReason} onChange={onChange} required />
      <TextAreaField name="symptoms" label="Symptoms Description" value={formData.symptoms} onChange={onChange} rows={3} />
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

function DepartmentSelect({ departments, value, onChange }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">Medical Department *</label>
      <select name="department" value={value} onChange={onChange} required
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500">
        <option value="">Select Department</option>
        {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
      </select>
    </div>
  );
}

function UrgencyLevels({ urgencyLevels, value, onChange }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">Urgency Level *</label>
      <div className="space-y-2">
        {urgencyLevels.map(level => (
          <label key={level.value} className="flex items-center gap-3 p-2 border border-blue-200 rounded hover:bg-blue-50 cursor-pointer">
            <input type="radio" name="urgency" value={level.value} checked={value === level.value} onChange={onChange}
              className="text-blue-600 focus:ring-blue-500" />
            <div>
              <div className="font-medium text-blue-900 text-sm">{level.label}</div>
              <div className="text-blue-600 text-xs">{level.description}</div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

function FormField({ name, label, value, onChange, required, type = "text" }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">
        {label} {required && '*'}
      </label>
      <input type={type} name={name} value={value} onChange={onChange} required={required}
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500" />
    </div>
  );
}

function TimeSelect({ timeSlots, value, onChange }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">Preferred Time *</label>
      <select name="appointmentTime" value={value} onChange={onChange} required
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500">
        <option value="">Select Time</option>
        {timeSlots.map(time => <option key={time} value={time}>{time}</option>)}
      </select>
    </div>
  );
}

function TextAreaField({ name, label, value, onChange, rows }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">{label}</label>
      <textarea name={name} value={value} onChange={onChange} rows={rows}
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500" />
    </div>
  );
}