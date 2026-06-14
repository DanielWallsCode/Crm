"use client";

import { AlertTriangle, Clock3, MapPin } from "lucide-react";
import { AppointmentStatusBadge } from "./AppointmentStatusBadge";
import type { Appointment } from "./types";

type AppointmentCardProps = {
  appointment: Appointment;
  onOpen: (appointment: Appointment) => void;
};

export function AppointmentCard({ appointment, onOpen }: AppointmentCardProps) {
  return (
    <button
      className="group w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm shadow-slate-200/60 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg"
      onClick={() => onOpen(appointment)}
      type="button"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
            <Clock3 className="h-4 w-4 text-teal-700" />
            {appointment.startTime} · {appointment.duration}
          </div>
          <h3 className="mt-2 truncate text-lg font-semibold text-slate-950">{appointment.patientName}</h3>
          <p className="mt-1 text-sm text-slate-500">{appointment.reason}</p>
        </div>
        <AppointmentStatusBadge status={appointment.status} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-500">
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 ring-1 ring-slate-200">
          <MapPin className="h-3.5 w-3.5" />
          {appointment.box}
        </span>
        <span className="rounded-full bg-slate-50 px-2.5 py-1 ring-1 ring-slate-200">{appointment.professional}</span>
        {appointment.clinicalAlert ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-amber-700 ring-1 ring-amber-100">
            <AlertTriangle className="h-3.5 w-3.5" />
            {appointment.clinicalAlert}
          </span>
        ) : null}
      </div>
    </button>
  );
}
