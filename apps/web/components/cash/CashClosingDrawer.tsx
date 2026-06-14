"use client";

import { useState } from "react";
import { Banknote, X } from "lucide-react";

type CashClosingDrawerProps = {
  onClose: () => void;
  onCreated: () => void;
};

export function CashClosingDrawer({ onClose, onCreated }: CashClosingDrawerProps) {
  const [cashCounted, setCashCounted] = useState("");
  const [transfers, setTransfers] = useState("120000");
  const [cards, setCards] = useState("80000");
  const [notes, setNotes] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onCreated();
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
              <Banknote className="h-3.5 w-3.5" />
              Cierre de caja
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">Cerrar jornada</h2>
            <p className="mt-1 text-sm text-slate-500">Revisa efectivo, pagos digitales y diferencias antes de cerrar.</p>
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
          <div className="rounded-3xl border border-teal-100 bg-teal-50/70 p-4">
            <p className="text-sm font-semibold text-slate-950">Total estimado del dia</p>
            <p className="mt-2 text-3xl font-semibold text-teal-900">$ 320.000</p>
            <p className="mt-1 text-sm text-slate-600">Incluye efectivo, tarjetas y transferencias registradas.</p>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Efectivo contado</span>
            <input
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setCashCounted(event.target.value)}
              placeholder="$ 0"
              value={cashCounted}
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Transferencias</span>
              <input
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                onChange={(event) => setTransfers(event.target.value)}
                value={transfers}
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tarjetas</span>
              <input
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                onChange={(event) => setCards(event.target.value)}
                value={cards}
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Observaciones</span>
            <textarea
              className="mt-2 min-h-28 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Diferencias, aclaraciones o movimientos a revisar..."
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
            <Banknote className="h-4 w-4" />
            Confirmar cierre
          </button>
        </div>
      </form>
    </div>
  );
}
