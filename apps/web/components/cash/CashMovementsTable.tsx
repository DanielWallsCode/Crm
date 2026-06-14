"use client";

import { MoreHorizontal } from "lucide-react";
import { formatCurrency } from "./format";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import type { CashMovement } from "./types";

type CashMovementsTableProps = {
  movements: CashMovement[];
};

export function CashMovementsTable({ movements }: CashMovementsTableProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white/95 shadow-sm shadow-slate-200/70">
      <div className="flex items-center justify-between border-b border-slate-100 p-4">
        <div>
          <p className="text-sm font-medium text-teal-700">Movimientos</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">Caja y cobros</h2>
        </div>
        <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
          {movements.length} movimientos
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[980px] w-full text-left">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-4">Fecha</th>
              <th className="px-5 py-4">Paciente</th>
              <th className="px-5 py-4">Concepto</th>
              <th className="px-5 py-4">Metodo</th>
              <th className="px-5 py-4">Monto</th>
              <th className="px-5 py-4">Estado</th>
              <th className="px-5 py-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {movements.length ? (
              movements.map((movement) => (
                <tr className="transition hover:bg-slate-50/70" key={movement.id}>
                  <td className="px-5 py-4 text-sm font-medium text-slate-600">{movement.date}</td>
                  <td className="px-5 py-4">
                    <p className="max-w-[190px] truncate text-sm font-semibold text-slate-950">{movement.patientName}</p>
                    <p className="mt-1 text-xs text-slate-500">{movement.professional}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-700">{movement.concept}</p>
                    <p className="mt-1 text-xs text-slate-500">{movement.treatment}</p>
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-slate-600">{movement.method}</td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-950">{formatCurrency(movement.amount)}</td>
                  <td className="px-5 py-4">
                    <PaymentStatusBadge status={movement.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-teal-200 hover:text-teal-700"
                      type="button"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-5 py-10 text-center text-sm font-medium text-slate-400" colSpan={7}>
                  No hay movimientos con esos filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
