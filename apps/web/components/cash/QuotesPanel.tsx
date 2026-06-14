"use client";

import { ClipboardList, CreditCard, FileText, MoreHorizontal } from "lucide-react";
import { formatCurrency } from "./format";
import { QuoteStatusBadge } from "./QuoteStatusBadge";
import type { Quote } from "./types";

type QuotesPanelProps = {
  onCreateQuote: () => void;
  onRegisterPayment: () => void;
  quotes: Quote[];
};

export function QuotesPanel({ onCreateQuote, onRegisterPayment, quotes }: QuotesPanelProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
            <ClipboardList className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-medium text-teal-700">Presupuestos</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-950">Propuestas economicas</h2>
          </div>
        </div>
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 hover:shadow-md"
          onClick={onCreateQuote}
          type="button"
        >
          <FileText className="h-4 w-4" />
          Nuevo presupuesto
        </button>
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        {quotes.map((quote) => (
          <article
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-md"
            key={quote.id}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-950">{quote.patientName}</p>
                <p className="mt-1 text-sm text-slate-500">{quote.treatment}</p>
              </div>
              <button
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-teal-200 hover:text-teal-700"
                type="button"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-xl font-semibold tracking-tight text-slate-950">{formatCurrency(quote.total)}</p>
              <QuoteStatusBadge status={quote.status} />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-semibold text-slate-500">
              <div>
                <p className="uppercase tracking-wide text-slate-400">Creado</p>
                <p className="mt-1 text-slate-600">{quote.createdAt}</p>
              </div>
              <div>
                <p className="uppercase tracking-wide text-slate-400">Valido hasta</p>
                <p className="mt-1 text-slate-600">{quote.validUntil}</p>
              </div>
            </div>

            <p className="mt-4 line-clamp-2 text-sm text-slate-500">{quote.notes}</p>

            {quote.status === "Aprobado" ? (
              <button
                className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 text-sm font-semibold text-white transition hover:bg-teal-800"
                onClick={onRegisterPayment}
                type="button"
              >
                <CreditCard className="h-4 w-4" />
                Registrar pago
              </button>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
