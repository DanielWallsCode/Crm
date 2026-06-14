"use client";

import { useState } from "react";
import { ClipboardPlus, X } from "lucide-react";
import type { ClinicTreatment } from "./types";

type EvolutionDrawerProps = {
  onClose: () => void;
  onCreated: () => void;
  treatment: ClinicTreatment | null;
};

export function EvolutionDrawer({ onClose, onCreated, treatment }: EvolutionDrawerProps) {
  const [patientName, setPatientName] = useState("");
  const [treatmentName, setTreatmentName] = useState("");
  const [date, setDate] = useState("30/05/2026");
  const [note, setNote] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onCreated();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/30 p-3 backdrop-blur-sm">
      <form
        className="flex h-full w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20"
        onSubmit={handleSubmit}
      >
        <div className="flex items-start justify-between border-b border-slate-100 p-5">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-teal-100">
              <ClipboardPlus className="h-3.5 w-3.5" />
              Nueva evolucion
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">Registrar evolucion clinica</h2>
            <p className="mt-1 text-sm text-slate-500">Carga notas clinicas, acciones realizadas y proximo control.</p>
          </div>
          <button
            className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Paciente</span>
            <input
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setPatientName(event.target.value)}
              placeholder="Nombre del paciente"
              value={patientName}
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tratamiento</span>
            <input
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setTreatmentName(event.target.value)}
              placeholder="Tratamiento o pieza"
              value={treatmentName}
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Fecha</span>
            <input
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setDate(event.target.value)}
              value={date}
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Evolucion</span>
            <textarea
              className="mt-2 min-h-36 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setNote(event.target.value)}
              placeholder="Detalle clinico, procedimiento realizado y proximo paso..."
              value={note}
            />
          </label>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 p-5 sm:flex-row sm:justify-end">
          <button
            className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            onClick={onClose}
            type="button"
          >
            Cancelar
          </button>
          <button
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 hover:shadow-md"
            type="submit"
          >
            <ClipboardPlus className="h-4 w-4" />
            Guardar evolucion
          </button>
        </div>
      </form>
    </div>
  );
}
