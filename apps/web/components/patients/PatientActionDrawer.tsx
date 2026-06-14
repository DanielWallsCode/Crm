"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  ClipboardList,
  CreditCard,
  Edit3,
  FileText,
  HeartPulse,
  History,
  ShieldCheck,
  Smile,
  X
} from "lucide-react";
import type { Patient, PatientAction } from "./types";
import { patientTreatments } from "./data";
import { PatientStatusBadge } from "./PatientStatusBadge";
import { formatBalance } from "./utils";

type PatientActionDrawerProps = {
  action: PatientAction;
  onClose: () => void;
  patient: Patient;
};

const actionContent = {
  view: {
    icon: FileText,
    title: "Ficha del paciente",
    description: "Resumen administrativo, antecedentes y seguimiento clinico."
  },
  edit: {
    icon: Edit3,
    title: "Editar paciente",
    description: "Actualiza datos personales, contacto y cobertura."
  },
  history: {
    icon: History,
    title: "Historial clinico",
    description: "Ultimas visitas, motivos y eventos relevantes."
  },
  payment: {
    icon: CreditCard,
    title: "Registrar pago",
    description: "Carga un pago y actualiza el saldo pendiente."
  }
} satisfies Record<PatientAction, { icon: LucideIcon; title: string; description: string }>;

export function PatientActionDrawer({ action, onClose, patient }: PatientActionDrawerProps) {
  const [currentAction, setCurrentAction] = useState(action);
  const content = actionContent[currentAction];
  const Icon = content.icon;

  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm" onClick={onClose} type="button" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl shadow-slate-950/20">
        <header className="border-b border-slate-200 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-slate-950">{content.title}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">{content.description}</p>
              </div>
            </div>
            <button
              aria-label="Cerrar panel"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-950"
              onClick={onClose}
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        <div className="custom-scrollbar flex-1 overflow-y-auto p-5">
          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{patient.id}</p>
                <h3 className="mt-1 text-2xl font-semibold text-slate-950">{patient.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{patient.age} anos - DNI {patient.dni}</p>
              </div>
              <PatientStatusBadge status={patient.clinicalStatus} />
            </div>
          </section>

          {currentAction === "view" ? <ViewPanel onEdit={() => setCurrentAction("edit")} patient={patient} /> : null}
          {currentAction === "edit" ? <EditPanel onSaved={() => setCurrentAction("view")} patient={patient} /> : null}
          {currentAction === "history" ? <HistoryPanel patient={patient} /> : null}
          {currentAction === "payment" ? <PaymentPanel patient={patient} /> : null}
        </div>
      </aside>
    </div>
  );
}

function ViewPanel({ onEdit, patient }: { onEdit: () => void; patient: Patient }) {
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string | null>(null);
  const clinicalAlerts = [
    "Sin alergias registradas",
    patient.balance > 0 ? "Saldo administrativo pendiente" : "Cuenta al dia",
    "Consentimiento pendiente de firma"
  ];

  const treatments = patientTreatments.filter((treatment) => treatment.patientId === patient.id);
  const selectedTreatment = treatments.find((treatment) => treatment.id === selectedTreatmentId);

  const teeth = [
    { piece: "16", status: "Control" },
    { piece: "21", status: "Sano" },
    { piece: "26", status: "Observar" },
    { piece: "36", status: "Tratado" },
    { piece: "46", status: "Sano" }
  ];

  return (
    <>
      <div className="mt-5 flex justify-end">
        <button
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800 hover:shadow-md"
          onClick={onEdit}
          type="button"
        >
          <Edit3 className="h-4 w-4" />
          Editar ficha
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <InfoCard label="Telefono" value={patient.phone} />
        <InfoCard label="Email" value={patient.email} />
        <InfoCard label="Obra social" value={patient.insurance} />
        <InfoCard label="Saldo" value={formatBalance(patient.balance)} />
        <InfoCard label="Ultima visita" value={`${patient.lastVisit} - ${patient.lastReason}`} wide />
      </div>

      <SectionCard icon={ShieldCheck} title="Antecedentes medicos" description="Informacion clinica sensible para la atencion.">
        <div className="grid gap-3 sm:grid-cols-2">
          <InfoCard label="Alergias" value="No registradas" />
          <InfoCard label="Medicacion actual" value="No informada" />
          <InfoCard label="Condiciones relevantes" value="Hipertension: no - Diabetes: no" wide />
        </div>
      </SectionCard>

      <SectionCard icon={AlertTriangle} title="Alertas clinicas" description="Puntos a revisar antes de atender.">
        <div className="space-y-2">
          {clinicalAlerts.map((alert) => (
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700" key={alert}>
              {alert}
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon={HeartPulse} title="Tratamientos activos" description="Planes clinicos abiertos o en seguimiento.">
        <div className="space-y-3">
          {treatments.length > 0 ? (
            treatments.map((treatment) => (
              <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" key={treatment.id}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h4 className="truncate font-semibold text-slate-950">{treatment.name}</h4>
                    <p className="mt-1 text-sm text-slate-500">{treatment.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-teal-100">
                      {treatment.status}
                    </span>
                    <button
                      className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
                      onClick={() => setSelectedTreatmentId(treatment.id)}
                      type="button"
                    >
                      Ver detalle
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <article className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500 shadow-sm">
              Este paciente no tiene tratamientos registrados.
            </article>
          )}
        </div>
      </SectionCard>

      {selectedTreatment ? (
        <section className="mt-4 rounded-3xl border border-teal-100 bg-teal-50/60 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Detalle de tratamiento</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-950">{selectedTreatment.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{selectedTreatment.date} - {selectedTreatment.toothOrArea}</p>
            </div>
            <button
              className="rounded-xl border border-teal-200 bg-white px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-50"
              onClick={() => setSelectedTreatmentId(null)}
              type="button"
            >
              Cerrar
            </button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <InfoCard label="Profesional" value={selectedTreatment.professional} />
            <InfoCard label="Estado" value={selectedTreatment.status} />
            <InfoCard label="Presupuesto" value={formatBalance(selectedTreatment.estimatedAmount)} />
            <InfoCard label="Pagado" value={formatBalance(selectedTreatment.paidAmount)} />
            <InfoCard label="Proxima accion" value={selectedTreatment.nextAction} wide />
            <InfoCard label="Notas" value={selectedTreatment.notes} wide />
          </div>
        </section>
      ) : null}

      <SectionCard icon={Smile} title="Odontograma simple" description="Resumen inicial por piezas destacadas.">
        <div className="grid grid-cols-5 gap-2">
          {teeth.map((tooth) => (
            <div className="rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-sm" key={tooth.piece}>
              <p className="text-sm font-semibold text-slate-950">{tooth.piece}</p>
              <p className="mt-1 text-xs text-slate-500">{tooth.status}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon={ClipboardList} title="Ultima evolucion" description="Nota clinica mas reciente.">
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{patient.lastVisit}</p>
          <h4 className="mt-1 font-semibold text-slate-950">{patient.lastReason}</h4>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Paciente evaluado en consulta. Se indica seguimiento y actualizacion del plan clinico segun evolucion.
          </p>
        </article>
      </SectionCard>
    </>
  );
}

function EditPanel({ onSaved, patient }: { onSaved: () => void; patient: Patient }) {
  return (
    <form className="mt-5 space-y-4">
      <FormField label="Nombre completo" value={patient.name} />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="DNI" value={patient.dni} />
        <FormField label="Edad" value={String(patient.age)} />
      </div>
      <FormField label="Telefono" value={patient.phone} />
      <FormField label="Email" value={patient.email} />
      <button
        className="h-11 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-lg shadow-teal-700/20 transition hover:bg-teal-600"
        onClick={onSaved}
        type="button"
      >
        Guardar cambios
      </button>
    </form>
  );
}

function HistoryPanel({ patient }: { patient: Patient }) {
  const items = [
    { date: patient.lastVisit, title: patient.lastReason, detail: "Ultima atencion registrada." },
    { date: "12/05/2026", title: "Control general", detail: "Revision clinica y seguimiento." },
    { date: "28/04/2026", title: "Presupuesto entregado", detail: "Plan de tratamiento compartido." }
  ];

  return (
    <div className="mt-5 space-y-3">
      {items.map((item) => (
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" key={`${item.date}-${item.title}`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{item.date}</p>
          <h4 className="mt-1 font-semibold text-slate-950">{item.title}</h4>
          <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
        </article>
      ))}
    </div>
  );
}

function PaymentPanel({ patient }: { patient: Patient }) {
  return (
    <form className="mt-5 space-y-4">
      <InfoCard label="Saldo actual" value={formatBalance(patient.balance)} />
      <FormField label="Monto a registrar" value={patient.balance > 0 ? String(patient.balance) : ""} />
      <FormField label="Medio de pago" value="Transferencia" />
      <button className="h-11 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-lg shadow-teal-700/20 transition hover:bg-teal-600" type="button">
        Registrar pago
      </button>
    </form>
  );
}

function InfoCard({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return (
    <article className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${wide ? "sm:col-span-2" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-800">{value}</p>
    </article>
  );
}

function SectionCard({
  children,
  description,
  icon: Icon,
  title
}: {
  children: ReactNode;
  description: string;
  icon: LucideIcon;
  title: string;
}) {
  return (
    <section className="mt-5 rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-semibold text-slate-950">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function FormField({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
        defaultValue={value}
      />
    </label>
  );
}
