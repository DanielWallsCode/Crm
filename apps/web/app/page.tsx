"use client";

import { useState } from "react";
import {
  Banknote,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Stethoscope,
  TrendingUp,
  UsersRound
} from "lucide-react";
import { motion } from "framer-motion";
import { AppointmentCard } from "../components/dashboard/AppointmentCard";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { KPICard } from "../components/dashboard/KPICard";
import { PriorityCard } from "../components/dashboard/PriorityCard";
import { Sidebar } from "../components/dashboard/Sidebar";

const kpis = [
  {
    icon: CalendarDays,
    label: "Turnos Hoy",
    value: "18",
    trend: "12% respecto a ayer",
    tone: "teal"
  },
  {
    icon: UsersRound,
    label: "Pacientes Activos",
    value: "1.284",
    trend: "8% este mes",
    tone: "blue"
  },
  {
    icon: Banknote,
    label: "Cobros Pendientes",
    value: "$420k",
    trend: "5 pagos por cobrar",
    tone: "amber"
  },
  {
    icon: Stethoscope,
    label: "Tratamientos Abiertos",
    value: "36",
    trend: "4 iniciados hoy",
    tone: "emerald"
  }
];

const appointments = [
  { time: "09:00", patient: "Mariana Lopez", treatment: "Control ortodoncia", status: "Confirmado" },
  { time: "10:30", patient: "Diego Perez", treatment: "Limpieza dental", status: "En espera" },
  { time: "12:00", patient: "Ana Torres", treatment: "Endodoncia", status: "Pendiente" },
  { time: "15:30", patient: "Carlos Medina", treatment: "Implante dental", status: "Confirmado" }
];

const priorities = [
  {
    icon: CheckCircle2,
    title: "Confirmar turnos de manana",
    description: "12 pacientes todavia no respondieron la confirmacion.",
    level: "Alta"
  },
  {
    icon: Banknote,
    title: "Revisar saldos abiertos",
    description: "8 tratamientos activos tienen pagos pendientes.",
    level: "Media"
  },
  {
    icon: FileText,
    title: "Completar historias clinicas",
    description: "5 evoluciones quedaron abiertas en la jornada.",
    level: "Baja"
  }
];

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

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.16),_transparent_34%),linear-gradient(135deg,_#f8fafc_0%,_#eef7f6_48%,_#f8fafc_100%)] text-slate-950">
      <div className="mx-auto flex w-full max-w-[1480px] gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <div className="min-w-0 flex-1 lg:pl-[292px]">
          <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

          <motion.section
            animate="show"
            className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            initial="hidden"
            variants={stagger}
          >
            {kpis.map((kpi) => (
              <motion.div key={kpi.label} variants={fadeUp}>
                <KPICard {...kpi} trendIcon={TrendingUp} />
              </motion.div>
            ))}
          </motion.section>

          <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
            <motion.section
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-sm shadow-slate-200/70 backdrop-blur"
              initial={{ opacity: 0, y: 22 }}
              transition={{ delay: 0.12, duration: 0.45 }}
            >
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-teal-700">
                    <Clock3 className="h-4 w-4" />
                    Agenda del Dia
                  </div>
                  <h2 className="mt-1 text-2xl font-semibold tracking-normal text-slate-950">Turnos programados</h2>
                </div>
                <label className="flex h-12 w-full min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 text-sm text-slate-500 transition-all duration-300 focus-within:border-teal-300 focus-within:bg-white focus-within:shadow-sm md:w-80">
                  <CalendarDays className="h-4 w-4 shrink-0 text-slate-400" />
                  <input className="w-full min-w-0 bg-transparent text-slate-900 outline-none placeholder:text-slate-400" placeholder="Buscar paciente o tratamiento" />
                </label>
              </div>

              <motion.div animate="show" className="custom-scrollbar mt-4 max-h-[520px] space-y-3 overflow-y-auto pr-1" initial="hidden" variants={stagger}>
                {appointments.map((appointment) => (
                  <motion.div key={`${appointment.time}-${appointment.patient}`} variants={fadeUp}>
                    <AppointmentCard {...appointment} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>

            <motion.aside
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-sm shadow-slate-200/70 backdrop-blur"
              initial={{ opacity: 0, y: 22 }}
              transition={{ delay: 0.18, duration: 0.45 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-teal-700">Prioridades</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-950">Operacion diaria</h2>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500">
                  3 abiertas
                </span>
              </div>

              <motion.div animate="show" className="mt-4 space-y-3" initial="hidden" variants={stagger}>
                {priorities.map((priority) => (
                  <motion.div key={priority.title} variants={fadeUp}>
                    <PriorityCard {...priority} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.aside>
          </div>
        </div>
      </div>
    </main>
  );
}
