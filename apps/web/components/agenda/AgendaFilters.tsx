"use client";

import { CalendarDays, RotateCcw } from "lucide-react";

const professionals = ["Todos", "Dra. Martinez", "Dr. Gomez", "Dr. Romero"];
const statuses = ["Todos", "Programado", "Confirmado", "En espera", "En atencion", "Finalizado", "Cancelado", "No asistio"];

type AgendaFiltersProps = {
  date: string;
  onDateChange: (value: string) => void;
  onProfessionalChange: (value: string) => void;
  onReset: () => void;
  onStatusChange: (value: string) => void;
  professional: string;
  status: string;
};

export function AgendaFilters({
  date,
  onDateChange,
  onProfessionalChange,
  onReset,
  onStatusChange,
  professional,
  status
}: AgendaFiltersProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70 backdrop-blur">
      <div className="grid gap-3 lg:grid-cols-[190px_220px_190px_1fr_auto]">
        <label className="relative">
          <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
            onChange={(event) => onDateChange(event.target.value)}
            value={date}
          />
        </label>

        <select
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
          onChange={(event) => onProfessionalChange(event.target.value)}
          value={professional}
        >
          {professionals.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <select
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
          onChange={(event) => onStatusChange(event.target.value)}
          value={status}
        >
          {statuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <div className="hidden items-center rounded-xl bg-slate-50 px-4 text-sm font-medium text-slate-500 lg:flex">
          Filtros de agenda
        </div>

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
