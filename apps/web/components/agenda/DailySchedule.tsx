"use client";

import { AppointmentCard } from "./AppointmentCard";
import { AgendaViewToggle } from "./AgendaViewToggle";
import { ScheduleBlockCard } from "./ScheduleBlockCard";
import type { AgendaView, Appointment, ScheduleBlock } from "./types";

type DailyScheduleProps = {
  agendaView: AgendaView;
  appointments: Appointment[];
  blocks: ScheduleBlock[];
  onAgendaViewChange: (value: AgendaView) => void;
  onOpenAppointment: (appointment: Appointment) => void;
  timeSlots: string[];
};

export function DailySchedule({
  agendaView,
  appointments,
  blocks,
  onAgendaViewChange,
  onOpenAppointment,
  timeSlots
}: DailyScheduleProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-teal-700">Vista dia</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">Agenda diaria</h2>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <AgendaViewToggle agendaView={agendaView} onAgendaViewChange={onAgendaViewChange} />
          <span className="w-fit rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
            {appointments.length} turnos
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {timeSlots.map((slot) => {
          const slotAppointment = appointments.find((appointment) => appointment.startTime === slot);
          const slotBlock = blocks.find((block) => block.startTime === slot);
          return (
            <div className="grid gap-3 md:grid-cols-[76px_1fr]" key={slot}>
              <div className="pt-4 text-sm font-semibold text-slate-500">{slot}</div>
              {slotAppointment ? (
                <AppointmentCard appointment={slotAppointment} onOpen={onOpenAppointment} />
              ) : slotBlock ? (
                <ScheduleBlockCard block={slotBlock} />
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-5 text-sm font-medium text-slate-400">
                  Hueco disponible
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
