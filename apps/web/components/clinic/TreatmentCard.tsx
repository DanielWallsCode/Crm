"use client";

import { CalendarDays, ClipboardPlus, MapPin, UserRound } from "lucide-react";
import { TreatmentStatusBadge } from "./TreatmentStatusBadge";
import type { ClinicTreatment } from "./types";

const priorityStyles: Record<ClinicTreatment["priority"], string> = {
  Alta: "bg-red-50 text-red-700 ring-red-600/20",
  Media: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Baja: "bg-sky-50 text-sky-700 ring-sky-600/20"
};

type TreatmentCardProps = {
  onAddEvolution: (treatment: ClinicTreatment) => void;
  onOpenTreatment: (treatment: ClinicTreatment) => void;
  treatment: ClinicTreatment;
};

export function TreatmentCard({ onAddEvolution, onOpenTreatment, treatment }: TreatmentCardProps) {
  return (
    <article
      className="group cursor-pointer rounded-3xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg"
      onClick={() => onOpenTreatment(treatment)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpenTreatment(treatment);
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <TreatmentStatusBadge status={treatment.status} />
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${priorityStyles[treatment.priority]}`}>
              {treatment.priority}
            </span>
          </div>
          <h3 className="mt-3 truncate text-lg font-semibold text-slate-950">{treatment.patientName}</h3>
          <p className="mt-1 text-sm font-medium text-slate-600">{treatment.treatment}</p>
        </div>
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-teal-700 px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 hover:shadow-md"
          onClick={(event) => {
            event.stopPropagation();
            onAddEvolution(treatment);
          }}
          type="button"
        >
          <ClipboardPlus className="h-4 w-4" />
          Evolucion
        </button>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-slate-500 sm:grid-cols-2">
        <span className="inline-flex items-center gap-2">
          <MapPin className="h-4 w-4 text-slate-400" />
          {treatment.toothOrArea}
        </span>
        <span className="inline-flex items-center gap-2">
          <UserRound className="h-4 w-4 text-slate-400" />
          {treatment.professional}
        </span>
        <span className="inline-flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-slate-400" />
          Inicio {treatment.startDate}
        </span>
      </div>

      <div className="mt-4 rounded-2xl bg-slate-50 p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Ultima evolucion</p>
        <p className="mt-1 text-sm font-medium text-slate-700">{treatment.lastEvolution}</p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Proxima accion</p>
        <p className="mt-1 text-sm font-medium text-teal-800">{treatment.nextAction}</p>
      </div>
    </article>
  );
}
