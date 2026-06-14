"use client";

import { useState } from "react";
import { CreditCard, FileText, History, MoreHorizontal } from "lucide-react";
import type { PatientAction } from "./types";

const actions: Array<{ id: PatientAction; label: string; icon: typeof FileText }> = [
  { id: "view", label: "Ver ficha", icon: FileText },
  { id: "history", label: "Ver historial", icon: History },
  { id: "payment", label: "Registrar pago", icon: CreditCard }
];

type PatientActionsMenuProps = {
  onAction: (action: PatientAction) => void;
};

export function PatientActionsMenu({ onAction }: PatientActionsMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-flex">
      <button
        aria-label="Abrir acciones"
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition-all duration-300 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
        onClick={() => setIsOpen((value) => !value)}
        type="button"
      >
        <MoreHorizontal className="h-5 w-5" />
      </button>

      {isOpen ? (
        <>
          <button className="fixed inset-0 z-10 cursor-default" onClick={() => setIsOpen(false)} type="button" />
          <div className="absolute right-0 top-12 z-20 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1 shadow-xl shadow-slate-950/10">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
                  key={action.id}
                  onClick={() => {
                    onAction(action.id);
                    setIsOpen(false);
                  }}
                  type="button"
                >
                  <Icon className="h-4 w-4 text-slate-400" />
                  {action.label}
                </button>
              );
            })}
          </div>
        </>
      ) : null}
    </div>
  );
}
