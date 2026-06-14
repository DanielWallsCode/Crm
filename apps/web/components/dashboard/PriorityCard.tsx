"use client";

import type { LucideIcon } from "lucide-react";

type PriorityCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  level: string;
};

const priorityClasses: Record<string, { badge: string; icon: string; dot: string }> = {
  Alta: {
    badge: "bg-red-50 text-red-700 ring-red-100",
    icon: "bg-red-50 text-red-600",
    dot: "bg-red-500"
  },
  Media: {
    badge: "bg-amber-50 text-amber-700 ring-amber-100",
    icon: "bg-amber-50 text-amber-600",
    dot: "bg-amber-500"
  },
  Baja: {
    badge: "bg-sky-50 text-sky-700 ring-sky-100",
    icon: "bg-sky-50 text-sky-600",
    dot: "bg-sky-500"
  }
};

export function PriorityCard({ icon: Icon, title, description, level }: PriorityCardProps) {
  const classes = priorityClasses[level];

  return (
    <article className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-200/60 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg hover:shadow-slate-200/80">
      <div className="flex items-start gap-3">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${classes.icon}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
            <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${classes.badge}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${classes.dot}`} />
              {level}
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
        </div>
      </div>
    </article>
  );
}
