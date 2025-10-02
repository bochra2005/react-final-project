import type { FormSectionProps } from "../../data/form-types";

export function PersonalInfo({ formData, onChange }: FormSectionProps) {
  const fields = [
    { name: 'firstName', label: 'First Name', type: 'text', required: true },
    { name: 'lastName', label: 'Last Name', type: 'text', required: true },
    { name: 'email', label: 'Email Address', type: 'email', required: true },
    { name: 'phone', label: 'Phone Number', type: 'tel', required: true },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
  ];

  return (
    <div className="border-b border-blue-200 pb-8">
      <SectionHeader number="1" title="Personal Information" />
      
      <div className="grid md:grid-cols-2 gap-4">
        {fields.map(field => (
          <FormField key={field.name} field={field} value={formData[field.name]} onChange={onChange} />
        ))}
        
        <GenderSelect value={formData.gender} onChange={onChange} />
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

function FormField({ field, value, onChange }: { field: any; value: string; onChange: any }) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">
        {field.label} {field.required && '*'}
      </label>
      <input type={field.type} name={field.name} value={value} onChange={onChange} required={field.required}
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500" />
    </div>
  );
}

function GenderSelect({ value, onChange }: { value: string; onChange: any }) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">Gender *</label>
      <select name="gender" value={value} onChange={onChange} required
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500">
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
    </div>
  );
}