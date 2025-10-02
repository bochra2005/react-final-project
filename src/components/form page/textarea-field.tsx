import type{ TextAreaFieldProps } from '../../data/form-types';

export function TextAreaField ({ label, name, value, onChange }:TextAreaFieldProps)  {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">{label}</label>
      <textarea 
        name={name} 
        value={value} 
        onChange={onChange} 
        rows={3}
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500" 
      />
    </div>
  );
};