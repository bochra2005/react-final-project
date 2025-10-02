export type Doctor= {
  name: string;
  speciality: string;
  disponibility: string;
}
export type FormData= {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  emergencyContact: string;
  emergencyPhone: string;
  primaryCarePhysician: string;
  medicalHistory: string;
  currentMedications: string;
  allergies: string;
  previousSurgeries: string;
  department: string;
  preferredDoctor: string;
  appointmentDate: string;
  appointmentTime: string;
  visitReason: string;
  symptoms: string;
  urgency: string;
}
export type FormSectionProps= {
  title: string;
  number: string;
  children: React.ReactNode;
}
export type InputFieldProps= {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}
export type SelectFieldProps= {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  required?: boolean;
}

export type TextAreaFieldProps= {
  label: string;
  name: string;
  value: string;
  placeholder: string;
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export type PopupProps= {
  showPopup: string;
  onClose: () => void;
  onConfirm: () => void;
  selectedDoctor?: Doctor;
}