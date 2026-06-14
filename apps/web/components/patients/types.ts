import type { LucideIcon } from "lucide-react";

export type ClinicalStatus = "Activo" | "En tratamiento" | "Con deuda" | "Inactivo";

export type PatientAction = "view" | "edit" | "history" | "payment";

export type Patient = {
  id: string;
  name: string;
  age: number;
  dni: string;
  phone: string;
  email: string;
  insurance: string;
  lastVisit: string;
  lastReason: string;
  clinicalStatus: ClinicalStatus;
  balance: number;
};

export type PatientTreatment = {
  id: string;
  patientId: string;
  name: string;
  date: string;
  status: string;
  toothOrArea: string;
  professional: string;
  estimatedAmount: number;
  paidAmount: number;
  nextAction: string;
  notes: string;
};

export type PatientStat = {
  title: string;
  value: string;
  description: string;
  trend: string;
  icon: LucideIcon;
};
