"use client";

import { Download, RotateCcw, Search } from "lucide-react";

const statusOptions = ["Estado", "Activo", "En tratamiento", "Con deuda", "Inactivo"];
const insuranceOptions = ["Obra Social", "Particular", "OSDE", "Swiss Medical", "Galeno"];

type PatientFiltersProps = {
  insurance: string;
  onInsuranceChange: (value: string) => void;
  onQueryChange: (value: string) => void;
  onReset: () => void;
  onStatusChange: (value: string) => void;
  query: string;
  status: string;
};

export function PatientFilters({
  insurance,
  onInsuranceChange,
  onQueryChange,
  onReset,
  onStatusChange,
  query,
  status
}: PatientFiltersProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70 backdrop-blur">
      <div className="grid gap-3 lg:grid-cols-[minmax(260px,1fr)_190px_190px_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Buscar paciente, DNI, telefono o email..."
            value={query}
          />
        </div>

        <select
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
          onChange={(event) => onStatusChange(event.target.value)}
          value={status}
        >
          {statusOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>

        <select
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
          onChange={(event) => onInsuranceChange(event.target.value)}
          value={insurance}
        >
          {insuranceOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>

        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md">
          <Download className="h-4 w-4" />
          Exportar
        </button>

        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800 hover:shadow-md"
          onClick={onReset}
          type="button"
        >
          <RotateCcw className="h-4 w-4" />
          Limpiar filtros
        </button>
      </div>
    </section>
  );
}
