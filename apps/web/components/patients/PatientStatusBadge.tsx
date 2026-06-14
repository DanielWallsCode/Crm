"use client";

import type { ClinicalStatus } from "./types";

const statusClasses: Record<ClinicalStatus, string> = {
  Activo: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  "En tratamiento": "bg-blue-50 text-blue-700 ring-blue-600/20",
  "Con deuda": "bg-amber-50 text-amber-700 ring-amber-600/20",
  Inactivo: "bg-slate-100 text-slate-600 ring-slate-500/20"
};

type PatientStatusBadgeProps = {
  status: ClinicalStatus;
};

export function PatientStatusBadge({ status }: PatientStatusBadgeProps) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusClasses[status]}`}>
      {status}
    </span>
  );
}
