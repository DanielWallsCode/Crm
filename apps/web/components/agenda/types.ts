import type { LucideIcon } from "lucide-react";

export type AgendaView = "Dia" | "Semana";

export type AppointmentStatus =
  | "Programado"
  | "Confirmado"
  | "En espera"
  | "En atencion"
  | "Finalizado"
  | "Cancelado"
  | "No asistio";

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  professional: string;
  date: string;
  startTime: string;
  duration: string;
  box: string;
  type: string;
  reason: string;
  status: AppointmentStatus;
  reminder: "Enviado" | "Pendiente";
  notes: string;
  hasDebt: boolean;
  clinicalAlert?: string;
};

export type ScheduleBlockReason = "Almuerzo" | "Profesional ausente" | "Urgencia reservada" | "Mantenimiento";

export type ScheduleBlock = {
  id: string;
  date: string;
  startTime: string;
  duration: string;
  professional: string;
  box: string;
  reason: ScheduleBlockReason;
  notes: string;
};

export type AgendaStat = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
};
