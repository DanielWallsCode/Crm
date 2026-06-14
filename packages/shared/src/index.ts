export type PatientStatus = "active" | "inactive";

export type AppointmentStatus =
  | "scheduled"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "no_show";

export type UserRole = "admin" | "dentist" | "reception";

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  documentNumber?: string;
  phone?: string;
  email?: string;
  status: PatientStatus;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  dentistId: string;
  startsAt: string;
  endsAt: string;
  status: AppointmentStatus;
  reason?: string;
}

export interface Treatment {
  id: string;
  patientId: string;
  title: string;
  description?: string;
  estimatedAmount?: number;
  createdAt: string;
}
