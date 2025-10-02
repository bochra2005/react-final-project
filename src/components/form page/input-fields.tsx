import type { InputFieldProps } from '../../data/form-types';

export function InputField({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  required = false,
  placeholder = ''
}: InputFieldProps & { placeholder?: string }) {
  return (
    <div className="mb-5">
      <label htmlFor={name} className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-400 bg-white"
        autoComplete={type === 'email' ? 'email' : type === 'tel' ? 'tel' : 'off'}
      />
    </div>
  );
};