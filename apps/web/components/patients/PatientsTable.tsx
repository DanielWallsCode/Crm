"use client";

import type { Patient, PatientAction } from "./types";
import { PatientRow } from "./PatientRow";

type PatientsTableProps = {
  onPatientAction: (patient: Patient, action: PatientAction) => void;
  patients: Patient[];
};

export function PatientsTable({ onPatientAction, patients }: PatientsTableProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white/95 shadow-sm shadow-slate-200/70 backdrop-blur">
      <div className="custom-scrollbar overflow-x-auto">
        <table className="w-full min-w-[1080px] border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-4">Paciente</th>
              <th className="px-5 py-4">DNI</th>
              <th className="px-5 py-4">Contacto</th>
              <th className="px-5 py-4">Obra social</th>
              <th className="px-5 py-4">Ultima visita</th>
              <th className="px-5 py-4">Estado clinico</th>
              <th className="px-5 py-4">Saldo</th>
              <th className="px-5 py-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {patients.length > 0 ? (
              patients.map((patient) => (
                <PatientRow key={patient.id} onAction={onPatientAction} patient={patient} />
              ))
            ) : (
              <tr>
                <td className="px-5 py-12 text-center" colSpan={8}>
                  <p className="text-sm font-semibold text-slate-800">No se encontraron pacientes</p>
                  <p className="mt-1 text-sm text-slate-500">Ajusta la busqueda o cambia los filtros aplicados.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
