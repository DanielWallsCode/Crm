"use client";

import type { LucideIcon } from "lucide-react";

type KPICardProps = {
  icon: LucideIcon;
  trendIcon: LucideIcon;
  label: string;
  value: string;
  trend: string;
  tone: string;
};

const toneClasses: Record<string, string> = {
  teal: "bg-teal-50 text-teal-700 ring-teal-100",
  blue: "bg-sky-50 text-sky-700 ring-sky-100",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100"
};

export function KPICard({ icon: Icon, trendIcon: TrendIcon, label, value, trend, tone }: KPICardProps) {
  return (
    <article className="group rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-sm shadow-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg hover:shadow-slate-200/80">
      <div className="flex items-start justify-between gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${toneClasses[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
          <TrendIcon className="h-3.5 w-3.5" />
          Up
        </span>
      </div>
      <p className="mt-5 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-4xl font-semibold tracking-normal text-slate-950">{value}</p>
      <p className="mt-3 text-sm font-medium text-slate-500">
        <span className="text-emerald-600">↑</span> {trend}
      </p>
    </article>
  );
}
