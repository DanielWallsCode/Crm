"use client";

import { UserPlus, X } from "lucide-react";

type NewPatientDrawerProps = {
  onClose: () => void;
  onCreated: () => void;
};

export function NewPatientDrawer({ onClose, onCreated }: NewPatientDrawerProps) {
  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm" onClick={onClose} type="button" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl shadow-slate-950/20">
        <header className="border-b border-slate-200 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                <UserPlus className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-slate-950">Nuevo paciente</h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Carga la ficha administrativa inicial del paciente.
                </p>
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

        <form className="custom-scrollbar flex-1 space-y-5 overflow-y-auto p-5">
          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-semibold text-slate-950">Datos personales</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <FormField label="Nombre" placeholder="Ej. Mariana" required />
              <FormField label="Apellido" placeholder="Ej. Lopez" required />
              <FormField label="DNI" placeholder="31.456.789" required />
              <FormField label="Edad" placeholder="34" type="number" />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-semibold text-slate-950">Contacto</h3>
            <div className="mt-4 grid gap-4">
              <FormField label="Telefono" placeholder="+54 9 221 555-1234" required />
              <FormField label="Email" placeholder="paciente@email.com" type="email" />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-semibold text-slate-950">Cobertura y estado</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Obra social</span>
                <select className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10">
                  <option>Particular</option>
                  <option>OSDE</option>
                  <option>Swiss Medical</option>
                  <option>Galeno</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Estado inicial</span>
                <select className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10">
                  <option>Activo</option>
                  <option>En tratamiento</option>
                  <option>Con deuda</option>
                  <option>Inactivo</option>
                </select>
              </label>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-semibold text-slate-950">Notas internas</h3>
            <textarea
              className="mt-4 min-h-28 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              placeholder="Alergias, derivacion, motivo inicial o informacion relevante..."
            />
          </section>

          <footer className="sticky bottom-0 -mx-5 border-t border-slate-200 bg-white/95 px-5 py-4 backdrop-blur">
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                className="h-11 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                onClick={onClose}
                type="button"
              >
                Cancelar
              </button>
              <button
                className="h-11 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-lg shadow-teal-700/20 transition hover:bg-teal-600"
                onClick={onCreated}
                type="button"
              >
                Crear paciente
              </button>
            </div>
          </footer>
        </form>
      </aside>
    </div>
  );
}

function FormField({
  label,
  placeholder,
  required = false,
  type = "text"
}: {
  label: string;
  placeholder: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">
        {label}
        {required ? <span className="text-teal-700"> *</span> : null}
      </span>
      <input
        className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
        placeholder={placeholder}
        type={type}
      />
    </label>
  );
}
