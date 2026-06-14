"use client";

import { formatCurrency } from "./format";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import type { CashMovement } from "./types";

export function CashMobileCard({ movement }: { movement: CashMovement }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/70">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-950">{movement.patientName}</p>
          <p className="mt-1 text-sm text-slate-500">{movement.concept}</p>
        </div>
        <PaymentStatusBadge status={movement.status} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Monto</p>
          <p className="mt-1 font-semibold text-slate-950">{formatCurrency(movement.amount)}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Metodo</p>
          <p className="mt-1 font-medium text-slate-600">{movement.method}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Fecha</p>
          <p className="mt-1 font-medium text-slate-600">{movement.date}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Tratamiento</p>
          <p className="mt-1 truncate font-medium text-slate-600">{movement.treatment}</p>
        </div>
      </div>
    </article>
  );
}
