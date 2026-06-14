"use client";

import type { ClinicStat } from "./types";

export function ClinicStatCard({ title, value, description, trend, icon: Icon }: ClinicStat) {
  return (
    <article className="group rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-sm shadow-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
          {trend}
        </span>
      </div>
      <p className="mt-5 text-sm font-semibold text-slate-600">{title}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
      <p className="mt-3 text-sm text-slate-500">{description}</p>
    </article>
  );
}
