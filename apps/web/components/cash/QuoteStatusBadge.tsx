"use client";

import type { QuoteStatus } from "./types";

const styles: Record<QuoteStatus, string> = {
  Aprobado: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Borrador: "bg-slate-100 text-slate-600 ring-slate-500/20",
  Enviado: "bg-blue-50 text-blue-700 ring-blue-600/20",
  Rechazado: "bg-red-50 text-red-700 ring-red-600/20",
  Vencido: "bg-amber-50 text-amber-700 ring-amber-600/20"
};

export function QuoteStatusBadge({ status }: { status: QuoteStatus }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${styles[status]}`}>{status}</span>;
}
