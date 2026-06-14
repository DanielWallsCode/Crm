"use client";

import { Banknote, CalendarClock, CircleDollarSign } from "lucide-react";
import { formatCurrency } from "./format";
import type { PaymentPlan, PendingCharge } from "./types";

const priorityStyles: Record<PendingCharge["priority"], string> = {
  Alta: "bg-red-50 text-red-700 ring-red-600/20",
  Media: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Baja: "bg-sky-50 text-sky-700 ring-sky-600/20"
};

type CashSidePanelProps = {
  onCloseCash: () => void;
  onRegisterPayment: () => void;
  paymentPlans: PaymentPlan[];
  pendingCharges: PendingCharge[];
};

export function CashSidePanel({ onCloseCash, onRegisterPayment, paymentPlans, pendingCharges }: CashSidePanelProps) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 ring-1 ring-amber-100">
              <CircleDollarSign className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-950">Cobros pendientes</p>
              <p className="text-sm text-slate-500">Prioridad de seguimiento</p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {pendingCharges.map((charge) => (
              <article className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm" key={charge.id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-950">{charge.patientName}</p>
                    <p className="mt-1 text-sm text-slate-500">{charge.treatment}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${priorityStyles[charge.priority]}`}>
                    {charge.priority}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-950">{formatCurrency(charge.amount)}</span>
                  <span className="text-xs font-medium text-slate-500">{charge.daysPending} dias</span>
                </div>
                <button
                  className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-xl bg-teal-700 text-sm font-semibold text-white transition hover:bg-teal-800"
                  onClick={onRegisterPayment}
                  type="button"
                >
                  Registrar pago
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-100">
              <CalendarClock className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-950">Planes de pago</p>
              <p className="text-sm text-slate-500">Cuotas activas</p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {paymentPlans.map((plan) => {
              const progress = Math.round((plan.paid / plan.total) * 100);
              return (
                <article className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm" key={plan.id}>
                  <p className="text-sm font-semibold text-slate-950">{plan.patientName}</p>
                  <p className="mt-1 text-sm text-slate-500">{plan.treatment}</p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-teal-600" style={{ width: `${progress}%` }} />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{plan.installments} cuotas</span>
                    <span>Vence {plan.nextDueDate}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <section className="rounded-3xl border border-teal-100 bg-teal-50/70 p-4 shadow-sm shadow-teal-900/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm">
              <Banknote className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-950">Cierre del dia</p>
              <p className="text-sm text-slate-600">Caja abierta desde 08:30</p>
            </div>
          </div>
          <button
            className="inline-flex h-10 items-center justify-center rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 hover:shadow-md"
            onClick={onCloseCash}
            type="button"
          >
            Cerrar caja
          </button>
        </div>
      </section>
    </div>
  );
}
