import { Activity, ClipboardList, FileClock, ShieldAlert } from "lucide-react";
import type { ClinicEvolution, ClinicStat, ClinicTreatment, ToothSummary } from "./types";

export const clinicStats: ClinicStat[] = [
  {
    title: "Tratamientos activos",
    value: "126",
    description: "Casos clinicos en seguimiento",
    trend: "18 requieren revision",
    icon: Activity
  },
  {
    title: "Evoluciones pendientes",
    value: "14",
    description: "Turnos sin evolucion cargada",
    trend: "5 son de hoy",
    icon: FileClock
  },
  {
    title: "Alertas clinicas",
    value: "8",
    description: "Pacientes con control critico",
    trend: "3 prioridad alta",
    icon: ShieldAlert
  },
  {
    title: "Fichas completas",
    value: "92%",
    description: "Documentacion clinica al dia",
    trend: "+6% este mes",
    icon: ClipboardList
  }
];

export const clinicTreatments: ClinicTreatment[] = [
  {
    id: "CLN-001",
    patientId: "PAC-001",
    patientName: "Mariana Lopez",
    treatment: "Ortodoncia",
    toothOrArea: "Arcada completa",
    professional: "Dra. Martinez",
    startDate: "29/05/2026",
    lastEvolution: "Control de alineadores y ajuste",
    nextAction: "Control en 30 dias",
    status: "En curso",
    priority: "Media"
  },
  {
    id: "CLN-002",
    patientId: "PAC-003",
    patientName: "Ana Torres",
    treatment: "Endodoncia",
    toothOrArea: "Pieza 16",
    professional: "Dr. Romero",
    startDate: "22/05/2026",
    lastEvolution: "Molestia residual posterior",
    nextAction: "Control radiografico",
    status: "En observacion",
    priority: "Alta"
  },
  {
    id: "CLN-003",
    patientId: "PAC-004",
    patientName: "Carlos Medina",
    treatment: "Implante",
    toothOrArea: "Pieza 36",
    professional: "Dr. Romero",
    startDate: "15/05/2026",
    lastEvolution: "Plan quirurgico inicial",
    nextAction: "Solicitar estudios prequirurgicos",
    status: "Planificado",
    priority: "Media"
  },
  {
    id: "CLN-004",
    patientId: "PAC-002",
    patientName: "Diego Perez",
    treatment: "Limpieza y control periodontal",
    toothOrArea: "General",
    professional: "Dr. Gomez",
    startDate: "27/05/2026",
    lastEvolution: "Sensibilidad leve posterior",
    nextAction: "Reevaluar sensibilidad",
    status: "En curso",
    priority: "Baja"
  }
];

export const clinicEvolutions: ClinicEvolution[] = [
  {
    id: "EVO-001",
    patientName: "Ana Torres",
    treatment: "Endodoncia pieza 16",
    date: "30/05/2026",
    professional: "Dr. Romero",
    note: "Revisar radiografia y registrar evolucion del dolor."
  },
  {
    id: "EVO-002",
    patientName: "Mariana Lopez",
    treatment: "Ortodoncia",
    date: "29/05/2026",
    professional: "Dra. Martinez",
    note: "Control de adherencia y fotografias intraorales."
  },
  {
    id: "EVO-003",
    patientName: "Carlos Medina",
    treatment: "Implante pieza 36",
    date: "28/05/2026",
    professional: "Dr. Romero",
    note: "Pendiente adjuntar estudios prequirurgicos."
  }
];

export const teethSummary: ToothSummary[] = [
  { id: "18", label: "18", status: "Sano" },
  { id: "17", label: "17", status: "Control" },
  { id: "16", label: "16", status: "Alerta" },
  { id: "15", label: "15", status: "Sano" },
  { id: "14", label: "14", status: "Sano" },
  { id: "13", label: "13", status: "Sano" },
  { id: "12", label: "12", status: "Tratamiento" },
  { id: "11", label: "11", status: "Sano" },
  { id: "21", label: "21", status: "Sano" },
  { id: "22", label: "22", status: "Tratamiento" },
  { id: "23", label: "23", status: "Sano" },
  { id: "24", label: "24", status: "Sano" },
  { id: "25", label: "25", status: "Control" },
  { id: "26", label: "26", status: "Sano" },
  { id: "27", label: "27", status: "Sano" },
  { id: "28", label: "28", status: "Sano" }
];
