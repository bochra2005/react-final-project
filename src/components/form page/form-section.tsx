import type { ReactNode } from 'react';

type Props = {
  title: string;
  number: string;
  children: ReactNode;
  icon?: ReactNode;
};

export function FormSection({ title, number, children, icon }: Props) {
  return (
    <div className="border border-blue-100 rounded-xl p-8 shadow-md transition-all hover:shadow-lg bg-white relative overflow-hidden">
      {/* Subtle gradient accent in the corner */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full -z-10"></div>
      
      <div className="flex items-center mb-8 pb-4 border-b border-gray-100">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4 shadow-lg">
          {number}
        </div>
        <h3 className="text-2xl font-semibold text-gray-800 flex items-center">
          {title}
          {icon && <span className="ml-3 text-blue-500">{icon}</span>}
        </h3>
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
}