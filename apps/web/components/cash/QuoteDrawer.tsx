"use client";

import { useState } from "react";
import { ClipboardList, X } from "lucide-react";

type QuoteDrawerProps = {
  onClose: () => void;
  onCreated: () => void;
};

export function QuoteDrawer({ onClose, onCreated }: QuoteDrawerProps) {
  const [patientName, setPatientName] = useState("");
  const [treatment, setTreatment] = useState("");
  const [professional, setProfessional] = useState("");
  const [total, setTotal] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [notes, setNotes] = useState("");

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
              <ClipboardList className="h-3.5 w-3.5" />
              Nuevo presupuesto
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">Crear propuesta economica</h2>
            <p className="mt-1 text-sm text-slate-500">Carga el tratamiento propuesto, monto y validez para el paciente.</p>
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
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tratamiento propuesto</span>
            <input
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setTreatment(event.target.value)}
              placeholder="Ej: Endodoncia pieza 16"
              value={treatment}
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Profesional</span>
              <input
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                onChange={(event) => setProfessional(event.target.value)}
                placeholder="Dr/a responsable"
                value={professional}
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Valido hasta</span>
              <input
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                onChange={(event) => setValidUntil(event.target.value)}
                placeholder="DD/MM/AAAA"
                value={validUntil}
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total</span>
            <input
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setTotal(event.target.value)}
              placeholder="$ 0"
              value={total}
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Notas</span>
            <textarea
              className="mt-2 min-h-28 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Alcance del presupuesto, controles incluidos, condiciones de pago..."
              value={notes}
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
            <ClipboardList className="h-4 w-4" />
            Guardar presupuesto
          </button>
        </div>
      </form>
    </div>
  );
}
