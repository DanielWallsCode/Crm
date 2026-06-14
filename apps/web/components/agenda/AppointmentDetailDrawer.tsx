"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  CalendarDays,
  CreditCard,
  FileText,
  RefreshCw,
  UserRound,
  UserX,
  X
} from "lucide-react";
import { AppointmentStatusBadge } from "./AppointmentStatusBadge";
import type { Appointment, AppointmentStatus } from "./types";

type AppointmentDetailDrawerProps = {
  appointment: Appointment;
  onClose: () => void;
  onReschedule: (appointmentId: string, values: Pick<Appointment, "date" | "duration" | "startTime">) => void;
  onStatusChange: (appointmentId: string, status: AppointmentStatus) => void;
};

const statusActions: Array<{ label: string; status: AppointmentStatus }> = [
  { label: "Confirmar", status: "Confirmado" },
  { label: "Pasar a espera", status: "En espera" },
  { label: "Iniciar atencion", status: "En atencion" },
  { label: "Finalizar", status: "Finalizado" },
  { label: "Cancelar", status: "Cancelado" },
  { label: "No asistio", status: "No asistio" }
];

export function AppointmentDetailDrawer({
  appointment,
  onClose,
  onReschedule,
  onStatusChange
}: AppointmentDetailDrawerProps) {
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState(appointment.date);
  const [rescheduleDuration, setRescheduleDuration] = useState(appointment.duration);
  const [rescheduleTime, setRescheduleTime] = useState(appointment.startTime);

  const saveReschedule = () => {
    onReschedule(appointment.id, {
      date: rescheduleDate,
      duration: rescheduleDuration,
      startTime: rescheduleTime
    });
    setIsRescheduling(false);
  };

  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm" onClick={onClose} type="button" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl shadow-slate-950/20">
        <header className="border-b border-slate-200 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{appointment.id}</p>
              <h2 className="mt-1 text-2xl font-semibold text-slate-950">{appointment.patientName}</h2>
              <p className="mt-1 text-sm text-slate-500">{appointment.reason}</p>
            </div>
            <button
              aria-label="Cerrar panel"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-950"
              onClick={onClose}
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        <div className="custom-scrollbar flex-1 overflow-y-auto p-5">
          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-950">{appointment.date}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {appointment.startTime} - {appointment.duration} - {appointment.box}
                </p>
              </div>
              <AppointmentStatusBadge status={appointment.status} />
            </div>
          </section>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <InfoCard label="Profesional" value={appointment.professional} />
            <InfoCard label="Tipo" value={appointment.type} />
            <InfoCard label="Recordatorio" value={appointment.reminder} />
            <InfoCard label="Deuda activa" value={appointment.hasDebt ? "Si" : "No"} />
            <InfoCard label="Notas" value={appointment.notes} wide />
          </div>

          <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="font-semibold text-slate-950">Cambiar estado</h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {statusActions.map((action) => (
                <button
                  className={`h-10 rounded-xl border px-3 text-sm font-semibold transition ${
                    appointment.status === action.status
                      ? "border-teal-200 bg-teal-50 text-teal-800"
                      : "border-slate-200 bg-white text-slate-700 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
                  }`}
                  key={action.status}
                  onClick={() => onStatusChange(appointment.id, action.status)}
                  type="button"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </section>

          <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold text-slate-950">Reprogramacion</h3>
              <button
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
                onClick={() => setIsRescheduling((value) => !value)}
                type="button"
              >
                <RefreshCw className="h-4 w-4" />
                Reprogramar
              </button>
            </div>

            {isRescheduling ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <FormField label="Fecha" onChange={setRescheduleDate} value={rescheduleDate} />
                <FormField label="Hora" onChange={setRescheduleTime} value={rescheduleTime} />
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Duracion</span>
                  <select
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                    onChange={(event) => setRescheduleDuration(event.target.value)}
                    value={rescheduleDuration}
                  >
                    <option>30 min</option>
                    <option>45 min</option>
                    <option>60 min</option>
                    <option>90 min</option>
                  </select>
                </label>
                <button
                  className="h-11 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white shadow-lg shadow-teal-700/20 transition hover:bg-teal-600 sm:col-span-3"
                  onClick={saveReschedule}
                  type="button"
                >
                  Guardar reprogramacion
                </button>
              </div>
            ) : null}
          </section>

          <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="font-semibold text-slate-950">Acciones relacionadas</h3>
            <div className="mt-4 grid gap-2">
              <ActionButton icon={UserRound} label="Ir a ficha del paciente" />
              <ActionButton icon={CreditCard} label="Registrar pago" />
              <ActionButton icon={FileText} label="Registrar evolucion clinica" />
              <ActionButton icon={CalendarDays} label="Crear nuevo turno" />
              <ActionButton icon={UserX} label="Ver ausencias del paciente" />
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}

function InfoCard({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return (
    <article className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${wide ? "sm:col-span-2" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-800">{value}</p>
    </article>
  );
}

function FormField({
  label,
  onChange,
  value
}: {
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      />
    </label>
  );
}

function ActionButton({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <button className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800" type="button">
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}
