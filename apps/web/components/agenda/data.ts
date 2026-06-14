import { CalendarCheck, Clock3, Hourglass, UsersRound } from "lucide-react";
import type { AgendaStat, Appointment, ScheduleBlock } from "./types";

export const agendaStats: AgendaStat[] = [
  {
    title: "Turnos hoy",
    value: "18",
    description: "Agenda operativa del dia",
    icon: CalendarCheck
  },
  {
    title: "Confirmados",
    value: "12",
    description: "Pacientes ya confirmados",
    icon: UsersRound
  },
  {
    title: "Pendientes",
    value: "4",
    description: "Requieren contacto",
    icon: Hourglass
  },
  {
    title: "Huecos libres",
    value: "6",
    description: "Disponibilidad estimada",
    icon: Clock3
  }
];

export const appointments: Appointment[] = [
  {
    id: "APT-001",
    patientId: "PAC-001",
    patientName: "Mariana Lopez",
    professional: "Dra. Martinez",
    date: "30/05/2026",
    startTime: "09:00",
    duration: "45 min",
    box: "Box 1",
    type: "Ortodoncia",
    reason: "Control ortodoncia",
    status: "Confirmado",
    reminder: "Enviado",
    notes: "Preparar kit de ajuste.",
    hasDebt: false
  },
  {
    id: "APT-002",
    patientId: "PAC-002",
    patientName: "Diego Perez",
    professional: "Dr. Gomez",
    date: "30/05/2026",
    startTime: "10:30",
    duration: "30 min",
    box: "Box 2",
    type: "Limpieza",
    reason: "Limpieza dental",
    status: "En espera",
    reminder: "Pendiente",
    notes: "Consultar sensibilidad posterior.",
    hasDebt: true,
    clinicalAlert: "Saldo pendiente"
  },
  {
    id: "APT-003",
    patientId: "PAC-003",
    patientName: "Ana Torres",
    professional: "Dr. Romero",
    date: "30/05/2026",
    startTime: "12:00",
    duration: "60 min",
    box: "Box 3",
    type: "Endodoncia",
    reason: "Control endodoncia pieza 16",
    status: "Programado",
    reminder: "Pendiente",
    notes: "Revisar radiografia previa.",
    hasDebt: true,
    clinicalAlert: "Control radiografico"
  },
  {
    id: "APT-004",
    patientId: "PAC-004",
    patientName: "Carlos Medina",
    professional: "Dr. Romero",
    date: "30/05/2026",
    startTime: "15:30",
    duration: "90 min",
    box: "Box 1",
    type: "Implante",
    reason: "Planificacion de implante",
    status: "Confirmado",
    reminder: "Enviado",
    notes: "Verificar estudios prequirurgicos.",
    hasDebt: false
  },
  {
    id: "APT-005",
    patientId: "PAC-005",
    patientName: "Lucia Fernandez",
    professional: "Dra. Martinez",
    date: "29/05/2026",
    startTime: "11:15",
    duration: "30 min",
    box: "Box 1",
    type: "Consulta",
    reason: "Consulta general",
    status: "Finalizado",
    reminder: "Enviado",
    notes: "Paciente con control anual completo.",
    hasDebt: false
  },
  {
    id: "APT-006",
    patientId: "PAC-002",
    patientName: "Diego Perez",
    professional: "Dr. Gomez",
    date: "28/05/2026",
    startTime: "09:45",
    duration: "45 min",
    box: "Box 2",
    type: "Blanqueamiento",
    reason: "Evaluacion estetica",
    status: "Finalizado",
    reminder: "Enviado",
    notes: "Enviar presupuesto.",
    hasDebt: true,
    clinicalAlert: "Pago pendiente"
  },
  {
    id: "APT-007",
    patientId: "PAC-001",
    patientName: "Mariana Lopez",
    professional: "Dra. Martinez",
    date: "01/06/2026",
    startTime: "10:30",
    duration: "45 min",
    box: "Box 1",
    type: "Ortodoncia",
    reason: "Ajuste mensual",
    status: "Programado",
    reminder: "Pendiente",
    notes: "Controlar alineadores.",
    hasDebt: false
  }
];

export const scheduleBlocks: ScheduleBlock[] = [
  {
    id: "BLK-001",
    date: "30/05/2026",
    startTime: "13:00",
    duration: "60 min",
    professional: "Todos",
    box: "General",
    reason: "Almuerzo",
    notes: "Pausa operativa del equipo."
  },
  {
    id: "BLK-002",
    date: "30/05/2026",
    startTime: "17:00",
    duration: "45 min",
    professional: "Dra. Martinez",
    box: "Box 1",
    reason: "Urgencia reservada",
    notes: "Bloque reservado para sobreturno clinico."
  },
  {
    id: "BLK-003",
    date: "29/05/2026",
    startTime: "14:00",
    duration: "90 min",
    professional: "Dr. Gomez",
    box: "Box 2",
    reason: "Mantenimiento",
    notes: "Revision de instrumental y equipo."
  },
  {
    id: "BLK-004",
    date: "01/06/2026",
    startTime: "12:00",
    duration: "60 min",
    professional: "Todos",
    box: "General",
    reason: "Almuerzo",
    notes: "Pausa operativa del equipo."
  }
];

export const timeSlots = ["08:30", "09:00", "09:45", "10:30", "11:15", "12:00", "13:00", "15:30", "17:00"];
