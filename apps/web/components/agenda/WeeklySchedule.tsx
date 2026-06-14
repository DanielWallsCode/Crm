"use client";

import { Ban, Clock3, MapPin } from "lucide-react";
import { AgendaViewToggle } from "./AgendaViewToggle";
import { AppointmentStatusBadge } from "./AppointmentStatusBadge";
import type { AgendaView, Appointment, ScheduleBlock } from "./types";

type WeekDay = {
  date: string;
  label: string;
  shortLabel: string;
};

type WeeklyScheduleProps = {
  agendaView: AgendaView;
  appointments: Appointment[];
  blocks: ScheduleBlock[];
  onAgendaViewChange: (value: AgendaView) => void;
  onOpenAppointment: (appointment: Appointment) => void;
  weekDays: WeekDay[];
};

const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export function WeeklySchedule({
  agendaView,
  appointments,
  blocks,
  onAgendaViewChange,
  onOpenAppointment,
  weekDays
}: WeeklyScheduleProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-teal-700">Vista semana</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">Agenda semanal</h2>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <AgendaViewToggle agendaView={agendaView} onAgendaViewChange={onAgendaViewChange} />
          <span className="w-fit rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
            {appointments.length} turnos
          </span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto pb-2">
        <div className="grid min-w-[980px] grid-cols-7 gap-3">
          {weekDays.map((day) => {
            const dayAppointments = appointments
              .filter((appointment) => appointment.date === day.date)
              .sort((first, second) => timeToMinutes(first.startTime) - timeToMinutes(second.startTime));
            const dayBlocks = blocks
              .filter((block) => block.date === day.date)
              .sort((first, second) => timeToMinutes(first.startTime) - timeToMinutes(second.startTime));
            const entries = [
              ...dayAppointments.map((appointment) => ({ kind: "appointment" as const, time: appointment.startTime, value: appointment })),
              ...dayBlocks.map((block) => ({ kind: "block" as const, time: block.startTime, value: block }))
            ].sort((first, second) => timeToMinutes(first.time) - timeToMinutes(second.time));

            return (
              <div className="min-h-[420px] rounded-2xl border border-slate-200 bg-slate-50/60 p-3" key={day.date}>
                <div className="border-b border-slate-200 pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{day.shortLabel}</p>
                  <h3 className="mt-1 text-sm font-semibold text-slate-950">{day.label}</h3>
                </div>

                <div className="mt-3 space-y-2">
                  {entries.length ? (
                    entries.map((entry) =>
                      entry.kind === "appointment" ? (
                        <button
                          className="w-full rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-100 hover:shadow-md"
                          key={entry.value.id}
                          onClick={() => onOpenAppointment(entry.value)}
                          type="button"
                        >
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                            <Clock3 className="h-3.5 w-3.5" />
                            {entry.value.startTime}
                          </div>
                          <p className="mt-2 truncate text-sm font-semibold text-slate-950">{entry.value.patientName}</p>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-500">{entry.value.reason}</p>
                          <div className="mt-3">
                            <AppointmentStatusBadge status={entry.value.status} />
                          </div>
                        </button>
                      ) : (
                        <div
                          className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-3 text-left"
                          key={entry.value.id}
                        >
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                            <Ban className="h-3.5 w-3.5" />
                            {entry.value.startTime} - {entry.value.duration}
                          </div>
                          <p className="mt-2 text-sm font-semibold text-slate-950">{entry.value.reason}</p>
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                            <MapPin className="h-3 w-3" />
                            {entry.value.box}
                          </p>
                        </div>
                      )
                    )
                  ) : (
                    <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-3 py-6 text-center text-xs font-medium text-slate-400">
                      Sin actividad
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
