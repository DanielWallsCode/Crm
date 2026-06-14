"use client";

import { useState } from "react";
import { Ban, CalendarDays, Clock3, MapPin, UserRound, X } from "lucide-react";
import type { ScheduleBlock, ScheduleBlockReason } from "./types";

const reasons: ScheduleBlockReason[] = ["Almuerzo", "Profesional ausente", "Urgencia reservada", "Mantenimiento"];
const professionals = ["Todos", "Dra. Martinez", "Dr. Gomez", "Dr. Romero"];
const boxes = ["General", "Box 1", "Box 2", "Box 3"];

type ScheduleBlockDrawerProps = {
  defaultDate: string;
  onClose: () => void;
  onCreated: (block: Omit<ScheduleBlock, "id">) => void;
};

export function ScheduleBlockDrawer({ defaultDate, onClose, onCreated }: ScheduleBlockDrawerProps) {
  const [date, setDate] = useState(defaultDate);
  const [duration, setDuration] = useState("60 min");
  const [professional, setProfessional] = useState("Todos");
  const [box, setBox] = useState("General");
  const [reason, setReason] = useState<ScheduleBlockReason>("Almuerzo");
  const [startTime, setStartTime] = useState("13:00");
  const [notes, setNotes] = useState("Horario no disponible para turnos.");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onCreated({ date, duration, professional, box, reason, startTime, notes });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/30 p-3 backdrop-blur-sm">
      <form
        className="flex h-full w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20"
        onSubmit={handleSubmit}
      >
        <div className="flex items-start justify-between border-b border-slate-100 p-5">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-teal-100">
              <Ban className="h-3.5 w-3.5" />
              Bloquear horario
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">Nueva indisponibilidad</h2>
            <p className="mt-1 text-sm text-slate-500">Reserva tiempo para pausas, ausencias, urgencias o mantenimiento.</p>
          </div>
          <button
            className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Motivo</span>
            <select
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setReason(event.target.value as ScheduleBlockReason)}
              value={reason}
            >
              {reasons.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Fecha</span>
              <div className="relative mt-2">
                <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                  onChange={(event) => setDate(event.target.value)}
                  value={date}
                />
              </div>
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Hora inicio</span>
              <div className="relative mt-2">
                <Clock3 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                  onChange={(event) => setStartTime(event.target.value)}
                  value={startTime}
                />
              </div>
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Duracion</span>
              <input
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                onChange={(event) => setDuration(event.target.value)}
                value={duration}
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Consultorio</span>
              <div className="relative mt-2">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                  onChange={(event) => setBox(event.target.value)}
                  value={box}
                >
                  {boxes.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Profesional</span>
            <div className="relative mt-2">
              <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                onChange={(event) => setProfessional(event.target.value)}
                value={professional}
              >
                {professionals.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Notas internas</span>
            <textarea
              className="mt-2 min-h-28 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setNotes(event.target.value)}
              value={notes}
            />
          </label>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 p-5 sm:flex-row sm:justify-end">
          <button
            className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            onClick={onClose}
            type="button"
          >
            Cancelar
          </button>
          <button
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 hover:shadow-md"
            type="submit"
          >
            <Ban className="h-4 w-4" />
            Bloquear horario
          </button>
        </div>
      </form>
    </div>
  );
}
