"use client";

import type { AgendaStat } from "./types";

export function AgendaStatCard({ description, icon: Icon, title, value }: AgendaStat) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-md">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-5 text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-2 text-4xl font-semibold tracking-normal text-slate-950">{value}</p>
      <p className="mt-3 text-sm text-slate-500">{description}</p>
    </article>
  );
}
