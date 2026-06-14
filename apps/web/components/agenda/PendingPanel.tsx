"use client";

import { AlertTriangle, CreditCard, Hourglass, UserX } from "lucide-react";
import type { Appointment } from "./types";

type PendingPanelProps = {
  appointments: Appointment[];
  onOpenAppointment: (appointment: Appointment) => void;
};

export function PendingPanel({ appointments, onOpenAppointment }: PendingPanelProps) {
  const pendingConfirmations = appointments.filter(
    (appointment) => appointment.status === "Programado" || appointment.reminder === "Pendiente"
  );
  const debtAppointments = appointments.filter((appointment) => appointment.hasDebt);
  const clinicalAlerts = appointments.filter((appointment) => appointment.clinicalAlert);
  const criticalStatuses = appointments.filter(
    (appointment) => appointment.status === "Cancelado" || appointment.status === "No asistio"
  );

  const groups = [
    {
      title: "Sin confirmar",
      description: "Turnos que requieren contacto",
      icon: Hourglass,
      tone: "amber",
      items: pendingConfirmations
    },
    {
      title: "Con deuda",
      description: "Pacientes con saldo activo",
      icon: CreditCard,
      tone: "red",
      items: debtAppointments
    },
    {
      title: "Alertas clinicas",
      description: "Revisar antes de atender",
      icon: AlertTriangle,
      tone: "blue",
      items: clinicalAlerts
    },
    {
      title: "Criticos",
      description: "Cancelados o no asistidos",
      icon: UserX,
      tone: "slate",
      items: criticalStatuses
    }
  ] as const;

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-teal-700">Pendientes</p>
          <h2 className="text-xl font-semibold text-slate-950">Tablero operativo del dia</h2>
        </div>
        <span className="w-fit rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
          {pendingConfirmations.length + debtAppointments.length + clinicalAlerts.length + criticalStatuses.length} alertas
        </span>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {groups.map((group) => {
          const Icon = group.icon;
          return (
            <article className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4" key={group.title}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-950">{group.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{group.description}</p>
                </div>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneClasses[group.tone]}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>

              <p className="mt-4 text-3xl font-semibold text-slate-950">{group.items.length}</p>

              <div className="mt-3 space-y-2">
                {group.items.slice(0, 2).map((appointment) => (
                  <button
                    className="w-full rounded-xl bg-white px-3 py-2 text-left text-xs font-medium text-slate-600 shadow-sm ring-1 ring-slate-200 transition hover:text-teal-800 hover:ring-teal-200"
                    key={`${group.title}-${appointment.id}`}
                    onClick={() => onOpenAppointment(appointment)}
                    type="button"
                  >
                    <span className="block truncate font-semibold text-slate-800">{appointment.patientName}</span>
                    <span className="mt-0.5 block truncate">{appointment.startTime} · {appointment.reason}</span>
                  </button>
                ))}
                {group.items.length === 0 ? (
                  <p className="rounded-xl bg-white px-3 py-2 text-xs font-medium text-slate-400 ring-1 ring-slate-200">
                    Sin pendientes
                  </p>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const toneClasses = {
  amber: "bg-amber-50 text-amber-700 ring-1 ring-amber-100",
  blue: "bg-blue-50 text-blue-700 ring-1 ring-blue-100",
  red: "bg-red-50 text-red-700 ring-1 ring-red-100",
  slate: "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
};
