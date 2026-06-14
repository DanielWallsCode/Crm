"use client";

import type { PatientStat } from "./types";

export function PatientStatsCard({ description, icon: Icon, title, trend, value }: PatientStat) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
          {trend}
        </span>
      </div>
      <p className="mt-5 text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-2 text-4xl font-semibold tracking-normal text-slate-950">{value}</p>
      <p className="mt-3 text-sm text-slate-500">{description}</p>
    </article>
  );
}
