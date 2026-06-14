"use client";

import { Ban } from "lucide-react";

type AgendaAvailabilityActionsProps = {
  onCreateBlock: () => void;
};

export function AgendaAvailabilityActions({ onCreateBlock }: AgendaAvailabilityActionsProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-950">Disponibilidad del dia</p>
          <p className="mt-1 text-sm text-slate-500">Bloquea horarios para almuerzo, ausencias, urgencias o mantenimiento.</p>
        </div>
        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 text-sm font-semibold text-teal-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-100 hover:shadow-md"
          onClick={onCreateBlock}
          type="button"
        >
          <Ban className="h-4 w-4" />
          Bloquear horario
        </button>
      </div>
    </section>
  );
}
