"use client";

import { Ban, Clock3, MapPin } from "lucide-react";
import type { ScheduleBlock } from "./types";

const reasonStyles: Record<ScheduleBlock["reason"], string> = {
  Almuerzo: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  "Profesional ausente": "bg-red-50 text-red-700 ring-red-600/20",
  "Urgencia reservada": "bg-amber-50 text-amber-700 ring-amber-600/20",
  Mantenimiento: "bg-blue-50 text-blue-700 ring-blue-600/20"
};

type ScheduleBlockCardProps = {
  block: ScheduleBlock;
};

export function ScheduleBlockCard({ block }: ScheduleBlockCardProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/90 p-4 shadow-sm shadow-slate-200/50">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Ban className="h-4 w-4 text-slate-500" />
            Horario bloqueado
          </div>
          <h3 className="mt-2 flex items-center gap-2 text-lg font-semibold text-slate-950">
            <Clock3 className="h-4 w-4 text-teal-700" />
            {block.startTime} - {block.duration}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{block.notes}</p>
        </div>
        <span className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ring-1 ${reasonStyles[block.reason]}`}>
          {block.reason}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-500">
        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">
          <MapPin className="h-3.5 w-3.5" />
          {block.box}
        </span>
        <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">{block.professional}</span>
      </div>
    </div>
  );
}
