"use client";

import { FileClock } from "lucide-react";
import type { ClinicEvolution } from "./types";

export function EvolutionTimeline({ evolutions }: { evolutions: ClinicEvolution[] }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="border-b border-slate-100 pb-4">
        <p className="text-sm font-medium text-teal-700">Pendientes</p>
        <h2 className="mt-1 text-xl font-semibold text-slate-950">Evoluciones por cargar</h2>
      </div>

      <div className="mt-4 space-y-3">
        {evolutions.map((evolution) => (
          <article
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-100 hover:shadow-md"
            key={evolution.id}
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 ring-1 ring-amber-100">
                <FileClock className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-950">{evolution.patientName}</p>
                <p className="mt-1 text-sm text-slate-500">{evolution.treatment}</p>
                <p className="mt-2 text-sm font-medium text-slate-700">{evolution.note}</p>
                <p className="mt-3 text-xs font-semibold text-slate-400">
                  {evolution.date} - {evolution.professional}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
