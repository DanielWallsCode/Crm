"use client";

import { ClipboardPlus, FileText, ShieldCheck, Smile, X } from "lucide-react";
import type { Patient } from "./types";

type ClinicalRecordDrawerProps = {
  onClose: () => void;
  onCreated: () => void;
  patients: Patient[];
};

export function ClinicalRecordDrawer({ onClose, onCreated, patients }: ClinicalRecordDrawerProps) {
  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm" onClick={onClose} type="button" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl shadow-slate-950/20">
        <header className="border-b border-slate-200 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                <ClipboardPlus className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-slate-950">Crear ficha clinica</h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Completa antecedentes, motivo de consulta y datos clinicos iniciales.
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
              <FileText className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold text-slate-950">Paciente y motivo</h3>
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
              <TextArea label="Motivo de consulta" placeholder="Ej. Dolor, control, derivacion, inicio de ortodoncia..." />
              <FormField label="Profesional responsable" placeholder="Ej. Dra. Martinez" />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold text-slate-950">Antecedentes medicos</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextArea label="Alergias" placeholder="Medicamentos, anestesia, latex..." />
              <TextArea label="Medicacion actual" placeholder="Indicar dosis si corresponde..." />
              <TextArea label="Enfermedades relevantes" placeholder="Hipertension, diabetes, cardiopatias..." />
              <TextArea label="Observaciones clinicas" placeholder="Notas importantes para la atencion..." />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-4 flex items-center gap-2">
              <Smile className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold text-slate-950">Odontograma inicial</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Pieza o zona" placeholder="Ej. 16, 21, sector inferior" />
              <FormField label="Estado inicial" placeholder="Ej. sano, caries, restaurado, ausente" />
            </div>
            <TextArea label="Detalle odontologico" placeholder="Registrar hallazgos iniciales del odontograma..." className="mt-4" />
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-semibold text-slate-950">Consentimientos y alertas</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <CheckOption label="Consentimiento informado pendiente" />
              <CheckOption label="Requiere autorizacion de obra social" />
              <CheckOption label="Paciente con alerta medica" />
              <CheckOption label="Adjuntar radiografias luego" />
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
                Crear ficha clinica
              </button>
            </div>
          </footer>
        </form>
      </aside>
    </div>
  );
}

function FormField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
        placeholder={placeholder}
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
