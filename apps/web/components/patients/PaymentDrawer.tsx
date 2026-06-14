"use client";

import { Banknote, CalendarDays, CreditCard, ReceiptText, X } from "lucide-react";
import type { Patient } from "./types";
import { formatBalance } from "./utils";

type PaymentDrawerProps = {
  onClose: () => void;
  onCreated: () => void;
  patients: Patient[];
};

export function PaymentDrawer({ onClose, onCreated, patients }: PaymentDrawerProps) {
  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm" onClick={onClose} type="button" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl shadow-slate-950/20">
        <header className="border-b border-slate-200 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                <CreditCard className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-slate-950">Registrar pago</h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Carga un pago administrativo y deja registro del medio utilizado.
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
              <ReceiptText className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold text-slate-950">Paciente y saldo</h3>
            </div>
            <div className="grid gap-4">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Paciente *</span>
                <select className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10">
                  <option value="">Seleccionar paciente</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name} - saldo {formatBalance(patient.balance)}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid gap-3 sm:grid-cols-3">
                <SummaryCard label="Total pendiente" value={formatBalance(patients.reduce((total, patient) => total + patient.balance, 0))} />
                <SummaryCard label="Con deuda" value={String(patients.filter((patient) => patient.balance > 0).length)} />
                <SummaryCard label="Sin deuda" value={String(patients.filter((patient) => patient.balance === 0).length)} />
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-4 flex items-center gap-2">
              <Banknote className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold text-slate-950">Datos del pago</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Monto" placeholder="Ej. 85000" type="number" />
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Medio de pago</span>
                <select className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10">
                  <option>Efectivo</option>
                  <option>Transferencia</option>
                  <option>Tarjeta de debito</option>
                  <option>Tarjeta de credito</option>
                  <option>Mercado Pago</option>
                </select>
              </label>
              <FormField label="Numero de comprobante" placeholder="Opcional" />
              <FormField label="Concepto" placeholder="Ej. Seña implante, cuota ortodoncia" />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-4 flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold text-slate-950">Fecha y observaciones</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Fecha de pago" placeholder="30/05/2026" />
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Estado</span>
                <select className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10">
                  <option>Confirmado</option>
                  <option>Pendiente de acreditacion</option>
                  <option>Parcial</option>
                </select>
              </label>
            </div>
            <TextArea className="mt-4" label="Notas internas" placeholder="Detalle administrativo, referencia bancaria o aclaraciones..." />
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
                Registrar pago
              </button>
            </div>
          </footer>
        </form>
      </aside>
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold text-slate-950">{value}</p>
    </article>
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
