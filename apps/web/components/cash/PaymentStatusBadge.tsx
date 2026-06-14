"use client";

import type { PaymentStatus } from "./types";

const styles: Record<PaymentStatus, string> = {
  Pagado: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Pendiente: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Parcial: "bg-blue-50 text-blue-700 ring-blue-600/20",
  Vencido: "bg-red-50 text-red-700 ring-red-600/20",
  Anulado: "bg-slate-100 text-slate-600 ring-slate-500/20"
};

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${styles[status]}`}>{status}</span>;
}
