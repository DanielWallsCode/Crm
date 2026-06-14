"use client";

import type { ClinicTreatmentStatus } from "./types";

const styles: Record<ClinicTreatmentStatus, string> = {
  "En curso": "bg-blue-50 text-blue-700 ring-blue-600/20",
  Planificado: "bg-slate-100 text-slate-700 ring-slate-500/20",
  "En observacion": "bg-amber-50 text-amber-700 ring-amber-600/20",
  Finalizado: "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
};

export function TreatmentStatusBadge({ status }: { status: ClinicTreatmentStatus }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${styles[status]}`}>{status}</span>;
}
