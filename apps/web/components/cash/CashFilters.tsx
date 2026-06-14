"use client";

import { RotateCcw, Search } from "lucide-react";

const statuses = ["Todos", "Pagado", "Pendiente", "Parcial", "Vencido", "Anulado"];
const methods = ["Todos", "Efectivo", "Transferencia", "Tarjeta", "Mercado Pago", "Obra social"];

type CashFiltersProps = {
  method: string;
  onMethodChange: (value: string) => void;
  onQueryChange: (value: string) => void;
  onReset: () => void;
  onStatusChange: (value: string) => void;
  query: string;
  status: string;
};

export function CashFilters({ method, onMethodChange, onQueryChange, onReset, onStatusChange, query, status }: CashFiltersProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70 backdrop-blur">
      <div className="grid gap-3 lg:grid-cols-[1fr_190px_190px_auto]">
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Buscar paciente, concepto, tratamiento o profesional..."
            value={query}
          />
        </label>

        <select
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
          onChange={(event) => onStatusChange(event.target.value)}
          value={status}
        >
          {statuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <select
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
          onChange={(event) => onMethodChange(event.target.value)}
          value={method}
        >
          {methods.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
          onClick={onReset}
          type="button"
        >
          <RotateCcw className="h-4 w-4" />
          Limpiar
        </button>
      </div>
    </section>
  );
}
