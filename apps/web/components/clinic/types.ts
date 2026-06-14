import type { LucideIcon } from "lucide-react";

export type ClinicPriority = "Alta" | "Media" | "Baja";

export type ClinicTreatmentStatus = "En curso" | "Planificado" | "En observacion" | "Finalizado";

export type ClinicStat = {
  title: string;
  value: string;
  description: string;
  trend: string;
  icon: LucideIcon;
};

export type ClinicTreatment = {
  id: string;
  patientId: string;
  patientName: string;
  treatment: string;
  toothOrArea: string;
  professional: string;
  startDate: string;
  lastEvolution: string;
  nextAction: string;
  status: ClinicTreatmentStatus;
  priority: ClinicPriority;
};

export type ClinicEvolution = {
  id: string;
  patientName: string;
  treatment: string;
  date: string;
  professional: string;
  note: string;
};

export type ToothSummary = {
  id: string;
  label: string;
  status: "Sano" | "Control" | "Tratamiento" | "Alerta";
};
