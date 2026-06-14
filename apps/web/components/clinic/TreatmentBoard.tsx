"use client";

import type { ClinicTreatment } from "./types";
import { TreatmentCard } from "./TreatmentCard";

type TreatmentBoardProps = {
  onAddEvolution: (treatment: ClinicTreatment) => void;
  onOpenTreatment: (treatment: ClinicTreatment) => void;
  treatments: ClinicTreatment[];
};

export function TreatmentBoard({ onAddEvolution, onOpenTreatment, treatments }: TreatmentBoardProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <p className="text-sm font-medium text-teal-700">Seguimiento</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">Tratamientos clinicos</h2>
        </div>
        <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
          {treatments.length} casos
        </span>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        {treatments.length ? (
          treatments.map((treatment) => (
            <TreatmentCard
              key={treatment.id}
              onAddEvolution={onAddEvolution}
              onOpenTreatment={onOpenTreatment}
              treatment={treatment}
            />
          ))
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center text-sm font-medium text-slate-400 xl:col-span-2">
            No hay tratamientos con esos filtros.
          </div>
        )}
      </div>
    </section>
  );
}
