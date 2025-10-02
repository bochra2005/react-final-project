export type UserRole = 'patient' | 'doctor' | 'admin';
export type AuthMode = 'login' | 'signup';
export type AuthView = 'role-selection' | 'patient-auth' | 'doctor-auth';

export type AuthFormData ={
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  licenseNumber: string;
  specialization: string;
  phoneNumber: string;
  dateOfBirth: string;
  rememberMe: boolean;
}

export type User ={
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phoneNumber?: string;
  dateOfBirth?: string;
  licenseNumber?: string;
  specialization?: string;
}