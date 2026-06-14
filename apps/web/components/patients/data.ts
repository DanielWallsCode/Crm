import { Activity, UserPlus, Users, Wallet } from "lucide-react";
import type { Patient, PatientStat, PatientTreatment } from "./types";

export const patientStats: PatientStat[] = [
  {
    title: "Pacientes activos",
    value: "1.284",
    description: "Pacientes con ficha activa",
    trend: "+8% este mes",
    icon: Users
  },
  {
    title: "Nuevos este mes",
    value: "42",
    description: "Altas registradas",
    trend: "+12 vs mes anterior",
    icon: UserPlus
  },
  {
    title: "Tratamientos abiertos",
    value: "126",
    description: "En seguimiento clínico",
    trend: "18 requieren revisión",
    icon: Activity
  },
  {
    title: "Pagos pendientes",
    value: "$ 420.000",
    description: "Saldo total pendiente",
    trend: "8 pacientes con deuda",
    icon: Wallet
  }
];

export const patients: Patient[] = [
  {
    id: "PAC-001",
    name: "Mariana López",
    age: 34,
    dni: "31.456.789",
    phone: "+54 9 221 555-1234",
    email: "mariana.lopez@email.com",
    insurance: "OSDE",
    lastVisit: "29/05/2026",
    lastReason: "Control ortodoncia",
    clinicalStatus: "Activo",
    balance: 0
  },
  {
    id: "PAC-002",
    name: "Diego Pérez",
    age: 41,
    dni: "28.784.321",
    phone: "+54 9 221 555-8821",
    email: "diego.perez@email.com",
    insurance: "Particular",
    lastVisit: "27/05/2026",
    lastReason: "Limpieza",
    clinicalStatus: "En tratamiento",
    balance: 85000
  },
  {
    id: "PAC-003",
    name: "Ana Torres",
    age: 29,
    dni: "35.987.654",
    phone: "+54 9 221 555-6789",
    email: "ana.torres@email.com",
    insurance: "Swiss Medical",
    lastVisit: "22/05/2026",
    lastReason: "Endodoncia",
    clinicalStatus: "Con deuda",
    balance: 135000
  },
  {
    id: "PAC-004",
    name: "Carlos Medina",
    age: 52,
    dni: "24.112.998",
    phone: "+54 9 221 555-4455",
    email: "carlos.medina@email.com",
    insurance: "Galeno",
    lastVisit: "15/05/2026",
    lastReason: "Implante",
    clinicalStatus: "Activo",
    balance: 0
  },
  {
    id: "PAC-005",
    name: "Lucía Fernández",
    age: 37,
    dni: "30.654.222",
    phone: "+54 9 221 555-9090",
    email: "lucia.fernandez@email.com",
    insurance: "Particular",
    lastVisit: "10/04/2026",
    lastReason: "Consulta general",
    clinicalStatus: "Inactivo",
    balance: 0
  }
];

export const patientTreatments: PatientTreatment[] = [
  {
    id: "TRT-001",
    patientId: "PAC-001",
    name: "Ortodoncia",
    date: "29/05/2026",
    status: "En curso",
    toothOrArea: "Arcada completa",
    professional: "Dra. Martinez",
    estimatedAmount: 520000,
    paidAmount: 180000,
    nextAction: "Control y ajuste en 30 dias",
    notes: "Buena adaptacion a aparatologia. Mantener higiene reforzada."
  },
  {
    id: "TRT-002",
    patientId: "PAC-001",
    name: "Limpieza dental",
    date: "18/04/2026",
    status: "Finalizado",
    toothOrArea: "General",
    professional: "Dr. Gomez",
    estimatedAmount: 35000,
    paidAmount: 35000,
    nextAction: "Control semestral",
    notes: "Profilaxis realizada sin complicaciones."
  },
  {
    id: "TRT-003",
    patientId: "PAC-002",
    name: "Limpieza",
    date: "27/05/2026",
    status: "Finalizado",
    toothOrArea: "General",
    professional: "Dra. Martinez",
    estimatedAmount: 42000,
    paidAmount: 0,
    nextAction: "Registrar pago pendiente",
    notes: "Paciente presenta sensibilidad leve posterior."
  },
  {
    id: "TRT-004",
    patientId: "PAC-003",
    name: "Endodoncia",
    date: "22/05/2026",
    status: "En observacion",
    toothOrArea: "Pieza 16",
    professional: "Dr. Romero",
    estimatedAmount: 135000,
    paidAmount: 0,
    nextAction: "Control radiografico en 7 dias",
    notes: "Se indica control por molestia residual."
  },
  {
    id: "TRT-005",
    patientId: "PAC-004",
    name: "Implante",
    date: "15/05/2026",
    status: "Planificado",
    toothOrArea: "Pieza 36",
    professional: "Dr. Romero",
    estimatedAmount: 680000,
    paidAmount: 200000,
    nextAction: "Coordinar cirugia",
    notes: "Solicitar estudios prequirurgicos antes de confirmar fecha."
  }
];
