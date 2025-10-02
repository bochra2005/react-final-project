import type { FormSectionProps } from '../../data/form-types';

export function ContactInfo({ formData, onChange }: FormSectionProps) {
  return (
    <div className="border-b border-blue-200 pb-8">
      <SectionHeader number="2" title="Contact Information" />
      
      <div className="space-y-4">
        <FormField name="address" label="Street Address" value={formData.address} onChange={onChange} required />
        
        <div className="grid md:grid-cols-4 gap-4">
          <FormField name="city" label="City" value={formData.city} onChange={onChange} required className="md:col-span-2" />
          <StateSelect value={formData.state} onChange={onChange} />
          <FormField name="zipCode" label="ZIP Code" value={formData.zipCode} onChange={onChange} required />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <FormField name="emergencyContact" label="Emergency Contact Name" value={formData.emergencyContact} onChange={onChange} />
          <FormField name="emergencyPhone" label="Emergency Contact Phone" value={formData.emergencyPhone} onChange={onChange} />
        </div>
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

function FormField({ name, label, value, onChange, required, className }: any) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-blue-800 mb-1">
        {label} {required && '*'}
      </label>
      <input type="text" name={name} value={value} onChange={onChange} required={required}
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500" />
    </div>
  );
}

function StateSelect({ value, onChange }: { value: string; onChange: any }) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">State *</label>
      <select name="state" value={value} onChange={onChange} required
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500">
        <option value="">Select State</option>
        <option value="CA">California</option>
        <option value="NY">New York</option>
        <option value="TX">Texas</option>
        <option value="FL">Florida</option>
      </select>
    </div>
  );
}