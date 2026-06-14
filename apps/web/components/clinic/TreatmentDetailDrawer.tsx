"use client";

import { CalendarDays, ClipboardPlus, FilePlus2, MapPin, ScanLine, UserRound, X } from "lucide-react";
import { TreatmentStatusBadge } from "./TreatmentStatusBadge";
import type { ClinicEvolution, ClinicTreatment } from "./types";

const priorityStyles: Record<ClinicTreatment["priority"], string> = {
  Alta: "bg-red-50 text-red-700 ring-red-600/20",
  Media: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Baja: "bg-sky-50 text-sky-700 ring-sky-600/20"
};

type TreatmentDetailDrawerProps = {
  evolutions: ClinicEvolution[];
  onAddEvolution: (treatment: ClinicTreatment) => void;
  onClose: () => void;
  treatment: ClinicTreatment;
};

export function TreatmentDetailDrawer({ evolutions, onAddEvolution, onClose, treatment }: TreatmentDetailDrawerProps) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/30 p-3 backdrop-blur-sm">
      <aside className="flex h-full w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20">
        <div className="flex items-start justify-between border-b border-slate-100 p-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <TreatmentStatusBadge status={treatment.status} />
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${priorityStyles[treatment.priority]}`}>
                Prioridad {treatment.priority}
              </span>
            </div>
            <h2 className="mt-3 truncate text-2xl font-semibold text-slate-950">{treatment.treatment}</h2>
            <p className="mt-1 text-sm font-medium text-slate-500">{treatment.patientName}</p>
          </div>
          <button
            className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <section className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <MapPin className="h-4 w-4 text-teal-700" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Pieza o zona</p>
              <p className="mt-1 text-sm font-semibold text-slate-950">{treatment.toothOrArea}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <UserRound className="h-4 w-4 text-teal-700" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Profesional</p>
              <p className="mt-1 text-sm font-semibold text-slate-950">{treatment.professional}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <CalendarDays className="h-4 w-4 text-teal-700" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Inicio</p>
              <p className="mt-1 text-sm font-semibold text-slate-950">{treatment.startDate}</p>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-950">Resumen clinico</p>
                <p className="mt-1 text-sm text-slate-500">Estado actual y proximo paso del tratamiento.</p>
              </div>
              <button
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 hover:shadow-md"
                onClick={() => onAddEvolution(treatment)}
                type="button"
              >
                <ClipboardPlus className="h-4 w-4" />
                Evolucion
              </button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Ultima evolucion</p>
                <p className="mt-2 text-sm font-medium text-slate-700">{treatment.lastEvolution}</p>
              </div>
              <div className="rounded-2xl bg-teal-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700/70">Proxima accion</p>
                <p className="mt-2 text-sm font-semibold text-teal-900">{treatment.nextAction}</p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-950">Acciones del tratamiento</p>
            <p className="mt-1 text-sm text-slate-500">Herramientas especificas para este caso clinico.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-teal-50/50 hover:shadow-md"
                type="button"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-200 transition group-hover:bg-white group-hover:text-teal-700">
                  <ScanLine className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-950">Odontograma</span>
                  <span className="block text-sm text-slate-500">Actualizar piezas asociadas</span>
                </span>
              </button>

              <button
                className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-teal-50/50 hover:shadow-md"
                type="button"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-200 transition group-hover:bg-white group-hover:text-teal-700">
                  <FilePlus2 className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-950">Adjuntar archivo</span>
                  <span className="block text-sm text-slate-500">Radiografia, foto o estudio</span>
                </span>
              </button>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-950">Historial de evoluciones</p>
            <div className="mt-4 space-y-3">
              {evolutions.length ? (
                evolutions.map((evolution) => (
                  <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4" key={evolution.id}>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm font-semibold text-slate-950">{evolution.treatment}</p>
                      <p className="text-xs font-semibold text-slate-400">{evolution.date}</p>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{evolution.note}</p>
                    <p className="mt-3 text-xs font-semibold text-slate-400">{evolution.professional}</p>
                  </article>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-sm font-medium text-slate-400">
                  Todavia no hay evoluciones cargadas para este tratamiento.
                </div>
              )}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
