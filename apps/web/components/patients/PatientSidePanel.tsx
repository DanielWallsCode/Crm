"use client";

import { CalendarPlus, CreditCard, FilePlus2, HeartPulse, Sparkles } from "lucide-react";

const shortcuts = [
  { id: "clinical-record", label: "Crear ficha clinica", icon: FilePlus2 },
  { id: "treatment", label: "Registrar tratamiento", icon: HeartPulse },
  { id: "payment", label: "Registrar pago", icon: CreditCard },
  { id: "appointment", label: "Agendar turno", icon: CalendarPlus }
] as const;

type PatientSidePanelProps = {
  onCreateClinicalRecord: () => void;
  onScheduleAppointment: () => void;
  onRegisterPayment: () => void;
  onRegisterTreatment: () => void;
};

export function PatientSidePanel({
  onCreateClinicalRecord,
  onRegisterPayment,
  onRegisterTreatment,
  onScheduleAppointment
}: PatientSidePanelProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex min-w-[190px] items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-slate-950">Accesos rapidos</h2>
            <p className="text-sm text-slate-500">Acciones frecuentes</p>
          </div>
        </div>

        <div className="grid flex-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {shortcuts.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <button
                className="group flex min-h-24 items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-teal-50/50 hover:shadow-md"
                key={shortcut.id}
                onClick={
                  shortcut.id === "clinical-record"
                    ? onCreateClinicalRecord
                    : shortcut.id === "treatment"
                      ? onRegisterTreatment
                      : shortcut.id === "payment"
                        ? onRegisterPayment
                        : shortcut.id === "appointment"
                          ? onScheduleAppointment
                        : undefined
                }
                type="button"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-200 transition-all duration-300 group-hover:bg-white group-hover:text-teal-700">
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-800 transition group-hover:text-teal-900">
                    {shortcut.label}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">Abrir modulo</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
