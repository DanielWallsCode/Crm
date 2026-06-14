"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { DashboardHeader } from "../dashboard/DashboardHeader";
import { Sidebar } from "../dashboard/Sidebar";
import { ClinicFilters } from "./ClinicFilters";
import { ClinicStatCard } from "./ClinicStatCard";
import { EvolutionDrawer } from "./EvolutionDrawer";
import { EvolutionTimeline } from "./EvolutionTimeline";
import { OdontogramPanel } from "./OdontogramPanel";
import { TreatmentBoard } from "./TreatmentBoard";
import { TreatmentDetailDrawer } from "./TreatmentDetailDrawer";
import { clinicEvolutions, clinicStats, clinicTreatments, teethSummary } from "./data";
import type { ClinicTreatment } from "./types";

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

export function ClinicPage() {
  const [isEvolutionOpen, setIsEvolutionOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [priority, setPriority] = useState("Todas");
  const [query, setQuery] = useState("");
  const [selectedTreatment, setSelectedTreatment] = useState<ClinicTreatment | null>(null);
  const [selectedTreatmentDetail, setSelectedTreatmentDetail] = useState<ClinicTreatment | null>(null);
  const [status, setStatus] = useState("Todos");

  const visibleTreatments = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());

    return clinicTreatments.filter((treatment) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          treatment.patientName,
          treatment.patientId,
          treatment.treatment,
          treatment.toothOrArea,
          treatment.professional,
          treatment.nextAction
        ].some((value) => normalizeText(value).includes(normalizedQuery));

      const matchesStatus = status === "Todos" || treatment.status === status;
      const matchesPriority = priority === "Todas" || treatment.priority === priority;

      return matchesQuery && matchesStatus && matchesPriority;
    });
  }, [priority, query, status]);

  const openEvolution = (treatment: ClinicTreatment | null = null) => {
    setSelectedTreatment(treatment);
    setSelectedTreatmentDetail(null);
    setIsEvolutionOpen(true);
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 text-slate-950">
      <div className="mx-auto flex w-full max-w-[1480px] gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <Sidebar activeItem="Clinica" isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <div className="min-w-0 flex-1 lg:pl-[292px]">
          <DashboardHeader
            onMenuClick={() => setIsSidebarOpen(true)}
            subtitle="Gestiona tratamientos, evoluciones, alertas y odontograma."
            title="Clinica"
          />

          <motion.section
            animate="show"
            className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            initial="hidden"
            variants={stagger}
          >
            {clinicStats.map((stat) => (
              <motion.div key={stat.title} variants={fadeUp}>
                <ClinicStatCard {...stat} />
              </motion.div>
            ))}
          </motion.section>

          <section className="mt-6 min-w-0 space-y-5">
            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.12 }}>
              <ClinicFilters
                onPriorityChange={setPriority}
                onQueryChange={setQuery}
                onReset={() => {
                  setQuery("");
                  setStatus("Todos");
                  setPriority("Todas");
                }}
                onStatusChange={setStatus}
                priority={priority}
                query={query}
                status={status}
              />
            </motion.div>

            <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
              <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.16 }}>
                <TreatmentBoard
                  onAddEvolution={openEvolution}
                  onOpenTreatment={setSelectedTreatmentDetail}
                  treatments={visibleTreatments}
                />
              </motion.div>

              <div className="space-y-5">
                <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.18 }}>
                  <EvolutionTimeline evolutions={clinicEvolutions} />
                </motion.div>
                <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.2 }}>
                  <OdontogramPanel teeth={teethSummary} />
                </motion.div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {isEvolutionOpen ? (
        <EvolutionDrawer
          onClose={() => setIsEvolutionOpen(false)}
          onCreated={() => setIsEvolutionOpen(false)}
          treatment={selectedTreatment}
        />
      ) : null}

      {selectedTreatmentDetail ? (
        <TreatmentDetailDrawer
          evolutions={clinicEvolutions.filter((evolution) => evolution.patientName === selectedTreatmentDetail.patientName)}
          onAddEvolution={openEvolution}
          onClose={() => setSelectedTreatmentDetail(null)}
          treatment={selectedTreatmentDetail}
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
