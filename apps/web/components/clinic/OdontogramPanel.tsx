"use client";

import { ScanLine } from "lucide-react";
import type { ToothSummary } from "./types";

const styles: Record<ToothSummary["status"], string> = {
  Sano: "border-slate-200 bg-white text-slate-500",
  Control: "border-sky-200 bg-sky-50 text-sky-700",
  Tratamiento: "border-teal-200 bg-teal-50 text-teal-800",
  Alerta: "border-red-200 bg-red-50 text-red-700"
};

export function OdontogramPanel({ teeth }: { teeth: ToothSummary[] }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
          <ScanLine className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-medium text-teal-700">Odontograma</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">Estado por pieza</h2>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
        {teeth.map((tooth) => (
          <button
            className={`h-14 rounded-2xl border text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${styles[tooth.status]}`}
            key={tooth.id}
            type="button"
          >
            {tooth.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-500">
        {(["Sano", "Control", "Tratamiento", "Alerta"] as ToothSummary["status"][]).map((item) => (
          <span className={`rounded-full border px-3 py-1 ${styles[item]}`} key={item}>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
