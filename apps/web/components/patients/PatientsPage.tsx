"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { DashboardHeader } from "../dashboard/DashboardHeader";
import { Sidebar } from "../dashboard/Sidebar";
import { patients, patientStats } from "./data";
import { ClinicalRecordDrawer } from "./ClinicalRecordDrawer";
import { PatientActionDrawer } from "./PatientActionDrawer";
import { AppointmentDrawer } from "./AppointmentDrawer";
import { PatientFilters } from "./PatientFilters";
import { PatientMobileCard } from "./PatientMobileCard";
import { NewPatientDrawer } from "./NewPatientDrawer";
import { PatientSidePanel } from "./PatientSidePanel";
import { PaymentDrawer } from "./PaymentDrawer";
import { PatientStatsCard } from "./PatientStatsCard";
import { PatientsTable } from "./PatientsTable";
import { TreatmentDrawer } from "./TreatmentDrawer";
import type { Patient, PatientAction } from "./types";

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 }
};

export function PatientsPage() {
  const [insuranceFilter, setInsuranceFilter] = useState("Todas");
  const [isClinicalRecordOpen, setIsClinicalRecordOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNewPatientOpen, setIsNewPatientOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isTreatmentOpen, setIsTreatmentOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedAction, setSelectedAction] = useState<null | { action: PatientAction; patient: Patient }>(null);
  const [statusFilter, setStatusFilter] = useState("Todos");

  const visiblePatients = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());

    return patients.filter((patient) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [patient.name, patient.dni, patient.phone, patient.email, patient.id].some((value) =>
          normalizeText(value).includes(normalizedQuery)
        );

      const matchesStatus = statusFilter === "Todos" || patient.clinicalStatus === statusFilter;
      const matchesInsurance = insuranceFilter === "Todas" || patient.insurance === insuranceFilter;

      return matchesQuery && matchesStatus && matchesInsurance;
    });
  }, [insuranceFilter, query, statusFilter]);

  const handlePatientAction = (patient: Patient, action: PatientAction) => {
    setSelectedAction({ action, patient });
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 text-slate-950">
      <div className="mx-auto flex w-full max-w-[1480px] gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <Sidebar activeItem="Pacientes" isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <div className="min-w-0 flex-1 lg:pl-[292px]">
          <DashboardHeader
            actionLabel="Nuevo paciente"
            onActionClick={() => setIsNewPatientOpen(true)}
            onMenuClick={() => setIsSidebarOpen(true)}
            subtitle="Gestiona fichas, historial clinico, alertas y tratamientos."
            title="Pacientes"
          />

          <motion.section
            animate="show"
            className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            initial="hidden"
            variants={stagger}
          >
            {patientStats.map((stat) => (
              <motion.div key={stat.title} variants={fadeUp}>
                <PatientStatsCard {...stat} />
              </motion.div>
            ))}
          </motion.section>

          <section className="mt-6 min-w-0 space-y-5">
            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.12 }}>
              <PatientSidePanel
                onCreateClinicalRecord={() => setIsClinicalRecordOpen(true)}
                onRegisterPayment={() => setIsPaymentOpen(true)}
                onRegisterTreatment={() => setIsTreatmentOpen(true)}
                onScheduleAppointment={() => setIsAppointmentOpen(true)}
              />
            </motion.div>

            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.14 }}>
              <PatientFilters
                insurance={insuranceFilter}
                onInsuranceChange={setInsuranceFilter}
                onQueryChange={setQuery}
                onReset={() => {
                  setQuery("");
                  setStatusFilter("Todos");
                  setInsuranceFilter("Todas");
                }}
                onStatusChange={setStatusFilter}
                query={query}
                status={statusFilter}
              />
            </motion.div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="hidden md:block"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 0.18 }}
            >
              <PatientsTable onPatientAction={handlePatientAction} patients={visiblePatients} />
            </motion.div>

            <motion.div animate="show" className="space-y-3 md:hidden" initial="hidden" variants={stagger}>
              {visiblePatients.length > 0 ? (
                visiblePatients.map((patient) => (
                  <motion.div key={patient.id} variants={fadeUp}>
                    <PatientMobileCard onAction={handlePatientAction} patient={patient} />
                  </motion.div>
                ))
              ) : (
                <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm shadow-slate-200/70">
                  <p className="text-sm font-semibold text-slate-800">No se encontraron pacientes</p>
                  <p className="mt-1 text-sm text-slate-500">Ajusta la busqueda o cambia los filtros aplicados.</p>
                </div>
              )}
            </motion.div>
          </section>
        </div>
      </div>

      {selectedAction ? (
        <PatientActionDrawer
          action={selectedAction.action}
          onClose={() => setSelectedAction(null)}
          patient={selectedAction.patient}
        />
      ) : null}

      {isNewPatientOpen ? (
        <NewPatientDrawer onClose={() => setIsNewPatientOpen(false)} onCreated={() => setIsNewPatientOpen(false)} />
      ) : null}

      {isClinicalRecordOpen ? (
        <ClinicalRecordDrawer
          onClose={() => setIsClinicalRecordOpen(false)}
          onCreated={() => setIsClinicalRecordOpen(false)}
          patients={patients}
        />
      ) : null}

      {isTreatmentOpen ? (
        <TreatmentDrawer
          onClose={() => setIsTreatmentOpen(false)}
          onCreated={() => setIsTreatmentOpen(false)}
          patients={patients}
        />
      ) : null}

      {isPaymentOpen ? (
        <PaymentDrawer
          onClose={() => setIsPaymentOpen(false)}
          onCreated={() => setIsPaymentOpen(false)}
          patients={patients}
        />
      ) : null}

      {isAppointmentOpen ? (
        <AppointmentDrawer
          onClose={() => setIsAppointmentOpen(false)}
          onCreated={() => setIsAppointmentOpen(false)}
          patients={patients}
        />
      ) : null}
    </main>
  );
}

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
