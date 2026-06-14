"use client";

import { Mail, Phone } from "lucide-react";
import type { Patient, PatientAction } from "./types";
import { PatientActionsMenu } from "./PatientActionsMenu";
import { PatientStatusBadge } from "./PatientStatusBadge";
import { formatBalance } from "./utils";

type PatientMobileCardProps = {
  onAction: (patient: Patient, action: PatientAction) => void;
  patient: Patient;
};

export function PatientMobileCard({ onAction, patient }: PatientMobileCardProps) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-slate-950">{patient.name}</h3>
          <p className="text-sm text-slate-500">{patient.age} anos · {patient.id}</p>
        </div>
        <PatientActionsMenu onAction={(action) => onAction(patient, action)} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <PatientStatusBadge status={patient.clinicalStatus} />
        <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
          {patient.insurance}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p>DNI: <span className="font-medium text-slate-800">{patient.dni}</span></p>
        <p>Ultima visita: <span className="font-medium text-slate-800">{patient.lastVisit}</span> · {patient.lastReason}</p>
        <p>Saldo: <span className={`font-semibold ${patient.balance > 0 ? "text-amber-600" : "text-slate-800"}`}>{formatBalance(patient.balance)}</span></p>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-slate-500">
        <span className="flex min-w-0 items-center gap-2">
          <Phone className="h-4 w-4 shrink-0" />
          <span className="truncate">{patient.phone}</span>
        </span>
        <span className="flex min-w-0 items-center gap-2">
          <Mail className="h-4 w-4 shrink-0" />
          <span className="truncate">{patient.email}</span>
        </span>
      </div>
    </article>
  );
}
