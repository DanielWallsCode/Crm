import type { LucideIcon } from "lucide-react";

export type PaymentMethod = "Efectivo" | "Transferencia" | "Tarjeta" | "Mercado Pago" | "Obra social";

export type PaymentStatus = "Pagado" | "Pendiente" | "Parcial" | "Vencido" | "Anulado";

export type QuoteStatus = "Borrador" | "Enviado" | "Aprobado" | "Rechazado" | "Vencido";

export type CashStat = {
  title: string;
  value: string;
  description: string;
  trend: string;
  icon: LucideIcon;
};

export type CashMovement = {
  id: string;
  date: string;
  patientName: string;
  concept: string;
  treatment: string;
  method: PaymentMethod;
  amount: number;
  status: PaymentStatus;
  professional: string;
};

export type PendingCharge = {
  id: string;
  patientName: string;
  treatment: string;
  amount: number;
  daysPending: number;
  priority: "Alta" | "Media" | "Baja";
};

export type PaymentPlan = {
  id: string;
  patientName: string;
  treatment: string;
  total: number;
  paid: number;
  installments: string;
  nextDueDate: string;
};

export type Quote = {
  id: string;
  patientName: string;
  treatment: string;
  professional: string;
  createdAt: string;
  validUntil: string;
  total: number;
  status: QuoteStatus;
  notes: string;
};
