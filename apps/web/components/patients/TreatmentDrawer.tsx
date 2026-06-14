"use client";

import { HeartPulse, ListChecks, ReceiptText, Smile, X } from "lucide-react";
import type { Patient } from "./types";

type TreatmentDrawerProps = {
  onClose: () => void;
  onCreated: () => void;
  patients: Patient[];
};

export function TreatmentDrawer({ onClose, onCreated, patients }: TreatmentDrawerProps) {
  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm" onClick={onClose} type="button" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl shadow-slate-950/20">
        <header className="border-b border-slate-200 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                <HeartPulse className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-slate-950">Registrar tratamiento</h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Crea un tratamiento asociado a un paciente y deja definida la proxima accion.
                </p>
              </div>
            </div>
            <button
              aria-label="Cerrar panel"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-950"
              onClick={onClose}
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        <form className="custom-scrollbar flex-1 space-y-5 overflow-y-auto p-5">
          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-4 flex items-center gap-2">
              <ListChecks className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold text-slate-950">Datos del tratamiento</h3>
            </div>
            <div className="grid gap-4">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Paciente *</span>
                <select className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10">
                  <option value="">Seleccionar paciente</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name} - {patient.dni}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Tratamiento" placeholder="Ej. Endodoncia, implante, ortodoncia" />
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Estado</span>
                  <select className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10">
                    <option>Planificado</option>
                    <option>En curso</option>
                    <option>En observacion</option>
                    <option>Finalizado</option>
                  </select>
                </label>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-4 flex items-center gap-2">
              <Smile className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold text-slate-950">Pieza y plan clinico</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Pieza o zona" placeholder="Ej. 16, 21, sector superior" />
              <FormField label="Prioridad" placeholder="Ej. Alta, media, baja" />
            </div>
            <TextArea className="mt-4" label="Descripcion clinica" placeholder="Detalle del diagnostico, procedimiento indicado y consideraciones..." />
            <TextArea className="mt-4" label="Proxima accion" placeholder="Ej. Solicitar radiografia, control en 7 dias, presupuestar..." />
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-4 flex items-center gap-2">
              <ReceiptText className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold text-slate-950">Presupuesto y pagos</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Importe estimado" placeholder="Ej. 180000" type="number" />
              <FormField label="Seña sugerida" placeholder="Ej. 50000" type="number" />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <CheckOption label="Requiere autorizacion" />
              <CheckOption label="Generar saldo pendiente" />
            </div>
          </section>

          <footer className="sticky bottom-0 -mx-5 border-t border-slate-200 bg-white/95 px-5 py-4 backdrop-blur">
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                className="h-11 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                onClick={onClose}
                type="button"
              >
                Cancelar
              </button>
              <button
                className="h-11 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-lg shadow-teal-700/20 transition hover:bg-teal-600"
                onClick={onCreated}
                type="button"
              >
                Registrar tratamiento
              </button>
            </div>
          </footer>
        </form>
      </aside>
    </div>
  );
}

function FormField({
  label,
  placeholder,
  type = "text"
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
        placeholder={placeholder}
        type={type}
      />
    </label>
  );
}

function TextArea({ className = "", label, placeholder }: { className?: string; label: string; placeholder: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <textarea
        className="mt-2 min-h-24 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
        placeholder={placeholder}
      />
    </label>
  );
}

function CheckOption({ label }: { label: string }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
      <input className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-500" type="checkbox" />
      {label}
    </label>
  );
}
