
import type { SelectFieldProps } from '../../data/form-types';

export function SelectField  ({ label ,name,value,onChange,options,required}:SelectFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-1">
        {label} {required && '*'}
      </label>
      <select 
        name={name} 
        value={value} 
        onChange={onChange} 
        required={required}
        className="w-full px-3 py-2 border border-blue-200 rounded focus:ring-2 focus:ring-blue-500"
      >
        {options.map((opt: string) => (
          <option key={opt} value={opt}>
            {opt || `Select ${label}`}
          </option>
        ))}
      </select>
    </div>
  );
};