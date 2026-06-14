"use client";

import type { AppointmentStatus } from "./types";

const statusClasses: Record<AppointmentStatus, string> = {
  Programado: "bg-slate-100 text-slate-700 ring-slate-500/20",
  Confirmado: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  "En espera": "bg-amber-50 text-amber-700 ring-amber-600/20",
  "En atencion": "bg-blue-50 text-blue-700 ring-blue-600/20",
  Finalizado: "bg-teal-50 text-teal-700 ring-teal-600/20",
  Cancelado: "bg-red-50 text-red-700 ring-red-600/20",
  "No asistio": "bg-rose-50 text-rose-700 ring-rose-600/20"
};

export function AppointmentStatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusClasses[status]}`}>
      {status}
    </span>
  );
}
