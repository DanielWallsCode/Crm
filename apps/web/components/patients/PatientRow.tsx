"use client";

import type { Patient, PatientAction } from "./types";
import { PatientActionsMenu } from "./PatientActionsMenu";
import { PatientStatusBadge } from "./PatientStatusBadge";
import { formatBalance } from "./utils";

type PatientRowProps = {
  onAction: (patient: Patient, action: PatientAction) => void;
  patient: Patient;
};

export function PatientRow({ onAction, patient }: PatientRowProps) {
  return (
    <tr className="group transition-all duration-300 hover:bg-teal-50/30">
      <td className="px-5 py-4">
        <div className="max-w-[190px]">
          <p className="truncate font-semibold text-slate-950" title={patient.name}>
            {patient.name}
          </p>
        </div>
      </td>
      <td className="px-5 py-4 text-sm font-medium text-slate-600">{patient.dni}</td>
      <td className="px-5 py-4">
        <p className="text-sm font-medium text-slate-700">{patient.phone}</p>
        <p className="text-sm text-slate-500">{patient.email}</p>
      </td>
      <td className="px-5 py-4">
        <span className="inline-flex rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
          {patient.insurance}
        </span>
      </td>
      <td className="px-5 py-4">
        <p className="text-sm font-medium text-slate-700">{patient.lastVisit}</p>
        <p className="text-sm text-slate-500">{patient.lastReason}</p>
      </td>
      <td className="px-5 py-4">
        <PatientStatusBadge status={patient.clinicalStatus} />
      </td>
      <td className="px-5 py-4">
        <span className={`text-sm font-semibold ${patient.balance >= 120000 ? "text-red-600" : patient.balance > 0 ? "text-amber-600" : "text-slate-600"}`}>
          {formatBalance(patient.balance)}
        </span>
      </td>
      <td className="px-5 py-4 text-right">
        <PatientActionsMenu onAction={(action) => onAction(patient, action)} />
      </td>
    </tr>
  );
}
