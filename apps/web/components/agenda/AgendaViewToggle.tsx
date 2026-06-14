"use client";

import type { AgendaView } from "./types";

type AgendaViewToggleProps = {
  agendaView: AgendaView;
  onAgendaViewChange: (value: AgendaView) => void;
};

export function AgendaViewToggle({ agendaView, onAgendaViewChange }: AgendaViewToggleProps) {
  return (
    <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
      {(["Dia", "Semana"] as AgendaView[]).map((item) => (
        <button
          className={`h-9 rounded-lg px-4 text-sm font-semibold transition ${
            agendaView === item ? "bg-white text-teal-800 shadow-sm" : "text-slate-500 hover:text-slate-900"
          }`}
          key={item}
          onClick={() => onAgendaViewChange(item)}
          type="button"
        >
          {item}
        </button>
      ))}
    </div>
  );
}
