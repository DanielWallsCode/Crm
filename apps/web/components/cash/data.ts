import { Banknote, ChartNoAxesCombined, Clock3, CreditCard, ReceiptText, WalletCards } from "lucide-react";
import type { CashMovement, CashStat, PaymentPlan, PendingCharge, Quote } from "./types";

export const cashStats: CashStat[] = [
  {
    title: "Ingresos hoy",
    value: "$ 320.000",
    description: "Cobros registrados en el dia",
    trend: "+18% vs ayer",
    icon: ChartNoAxesCombined
  },
  {
    title: "Cobros pendientes",
    value: "$ 420.000",
    description: "Saldo por cobrar",
    trend: "8 pacientes",
    icon: Clock3
  },
  {
    title: "Pagos recibidos",
    value: "18",
    description: "Movimientos confirmados",
    trend: "12 con comprobante",
    icon: ReceiptText
  },
  {
    title: "Caja del dia",
    value: "$ 180.000",
    description: "Efectivo disponible",
    trend: "Caja abierta",
    icon: Banknote
  },
  {
    title: "Ticket promedio",
    value: "$ 48.500",
    description: "Promedio por cobro",
    trend: "+7% mensual",
    icon: CreditCard
  },
  {
    title: "Planes activos",
    value: "11",
    description: "Tratamientos en cuotas",
    trend: "$ 1.280.000 total",
    icon: WalletCards
  }
];

export const cashMovements: CashMovement[] = [
  {
    id: "MOV-001",
    date: "31/05/2026",
    patientName: "Mariana Lopez",
    concept: "Cuota mensual",
    treatment: "Ortodoncia",
    method: "Tarjeta",
    amount: 80000,
    status: "Pagado",
    professional: "Dra. Martinez"
  },
  {
    id: "MOV-002",
    date: "31/05/2026",
    patientName: "Diego Perez",
    concept: "Limpieza dental",
    treatment: "Profilaxis",
    method: "Transferencia",
    amount: 42000,
    status: "Parcial",
    professional: "Dr. Gomez"
  },
  {
    id: "MOV-003",
    date: "30/05/2026",
    patientName: "Ana Torres",
    concept: "Endodoncia",
    treatment: "Pieza 16",
    method: "Mercado Pago",
    amount: 135000,
    status: "Pendiente",
    professional: "Dr. Romero"
  },
  {
    id: "MOV-004",
    date: "30/05/2026",
    patientName: "Carlos Medina",
    concept: "Reserva quirurgica",
    treatment: "Implante",
    method: "Efectivo",
    amount: 200000,
    status: "Pagado",
    professional: "Dr. Romero"
  },
  {
    id: "MOV-005",
    date: "29/05/2026",
    patientName: "Lucia Fernandez",
    concept: "Consulta general",
    treatment: "Control",
    method: "Obra social",
    amount: 18000,
    status: "Vencido",
    professional: "Dra. Martinez"
  }
];

export const pendingCharges: PendingCharge[] = [
  {
    id: "PEN-001",
    patientName: "Ana Torres",
    treatment: "Endodoncia pieza 16",
    amount: 135000,
    daysPending: 9,
    priority: "Alta"
  },
  {
    id: "PEN-002",
    patientName: "Diego Perez",
    treatment: "Limpieza dental",
    amount: 85000,
    daysPending: 4,
    priority: "Media"
  },
  {
    id: "PEN-003",
    patientName: "Lucia Fernandez",
    treatment: "Consulta general",
    amount: 18000,
    daysPending: 21,
    priority: "Baja"
  }
];

export const paymentPlans: PaymentPlan[] = [
  {
    id: "PLN-001",
    patientName: "Carlos Medina",
    treatment: "Implante pieza 36",
    total: 680000,
    paid: 200000,
    installments: "2/6",
    nextDueDate: "10/06/2026"
  },
  {
    id: "PLN-002",
    patientName: "Mariana Lopez",
    treatment: "Ortodoncia",
    total: 520000,
    paid: 180000,
    installments: "3/8",
    nextDueDate: "05/06/2026"
  }
];

export const quotes: Quote[] = [
  {
    id: "PRE-001",
    patientName: "Ana Torres",
    treatment: "Endodoncia pieza 16",
    professional: "Dr. Romero",
    createdAt: "31/05/2026",
    validUntil: "15/06/2026",
    total: 135000,
    status: "Enviado",
    notes: "Incluye control radiografico posterior."
  },
  {
    id: "PRE-002",
    patientName: "Carlos Medina",
    treatment: "Implante pieza 36",
    professional: "Dr. Romero",
    createdAt: "30/05/2026",
    validUntil: "14/06/2026",
    total: 680000,
    status: "Aprobado",
    notes: "Aprobado con plan de pago en 6 cuotas."
  },
  {
    id: "PRE-003",
    patientName: "Lucia Fernandez",
    treatment: "Blanqueamiento dental",
    professional: "Dra. Martinez",
    createdAt: "29/05/2026",
    validUntil: "08/06/2026",
    total: 120000,
    status: "Borrador",
    notes: "Pendiente confirmar disponibilidad del paciente."
  }
];
