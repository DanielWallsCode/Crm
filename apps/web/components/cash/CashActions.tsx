"use client";

import { Banknote, ClipboardList, CreditCard, ReceiptText } from "lucide-react";

type CashActionsProps = {
  onCloseCash: () => void;
  onCreatePlan: () => void;
  onCreateQuote: () => void;
  onRegisterPayment: () => void;
};

const actions = [
  { title: "Registrar pago", description: "Cobrar tratamiento o saldo", icon: CreditCard, key: "payment" },
  { title: "Nuevo presupuesto", description: "Crear propuesta de tratamiento", icon: ClipboardList, key: "quote" },
  { title: "Plan de pago", description: "Financiar tratamiento", icon: ReceiptText, key: "plan" },
  { title: "Cierre de caja", description: "Cerrar jornada", icon: Banknote, key: "close" }
];

export function CashActions({ onCloseCash, onCreatePlan, onCreateQuote, onRegisterPayment }: CashActionsProps) {
  const handlers: Record<string, () => void> = {
    close: onCloseCash,
    payment: onRegisterPayment,
    plan: onCreatePlan,
    quote: onCreateQuote
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="grid gap-3 lg:grid-cols-[190px_repeat(4,1fr)]">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
            <Banknote className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-950">Acciones de caja</p>
            <p className="text-sm text-slate-500">Operacion diaria</p>
          </div>
        </div>

        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-teal-50/50 hover:shadow-md"
              key={action.title}
              onClick={handlers[action.key]}
              type="button"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-200 transition group-hover:bg-white group-hover:text-teal-700">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-slate-950">{action.title}</span>
                <span className="block text-sm text-slate-500">{action.description}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
