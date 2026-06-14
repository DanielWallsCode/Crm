"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { DashboardHeader } from "../dashboard/DashboardHeader";
import { Sidebar } from "../dashboard/Sidebar";
import { AppointmentDrawer } from "../patients/AppointmentDrawer";
import { patients } from "../patients/data";
import { AgendaAvailabilityActions } from "./AgendaAvailabilityActions";
import { AgendaFilters } from "./AgendaFilters";
import { AgendaStatCard } from "./AgendaStatCard";
import { AppointmentDetailDrawer } from "./AppointmentDetailDrawer";
import { DailySchedule } from "./DailySchedule";
import { PendingPanel } from "./PendingPanel";
import { ScheduleBlockDrawer } from "./ScheduleBlockDrawer";
import { WeeklySchedule } from "./WeeklySchedule";
import { agendaStats, appointments as initialAppointments, scheduleBlocks as initialScheduleBlocks, timeSlots } from "./data";
import type { AgendaView, Appointment, AppointmentStatus, ScheduleBlock } from "./types";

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

const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const dayLabels = ["Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"];

const parseAgendaDate = (value: string) => {
  const [day, month, year] = value.split("/").map(Number);
  const parsedDate = new Date(year, month - 1, day);
  return Number.isNaN(parsedDate.getTime()) ? new Date(2026, 4, 30) : parsedDate;
};

const formatAgendaDate = (value: Date) => {
  const day = String(value.getDate()).padStart(2, "0");
  const month = String(value.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${value.getFullYear()}`;
};

const getWeekDays = (dateValue: string) => {
  const selectedDate = parseAgendaDate(dateValue);
  const weekStart = new Date(selectedDate);
  const day = selectedDate.getDay();
  const daysFromMonday = day === 0 ? 6 : day - 1;
  weekStart.setDate(selectedDate.getDate() - daysFromMonday);

  return Array.from({ length: 7 }, (_, index) => {
    const currentDate = new Date(weekStart);
    currentDate.setDate(weekStart.getDate() + index);

    return {
      date: formatAgendaDate(currentDate),
      label: `${String(currentDate.getDate()).padStart(2, "0")}/${String(currentDate.getMonth() + 1).padStart(2, "0")}`,
      shortLabel: dayLabels[currentDate.getDay()]
    };
  });
};

export function AgendaPage() {
  const [agendaView, setAgendaView] = useState<AgendaView>("Dia");
  const [agendaAppointments, setAgendaAppointments] = useState<Appointment[]>(initialAppointments);
  const [agendaBlocks, setAgendaBlocks] = useState<ScheduleBlock[]>(initialScheduleBlocks);
  const [date, setDate] = useState("30/05/2026");
  const [isBlockDrawerOpen, setIsBlockDrawerOpen] = useState(false);
  const [isNewAppointmentOpen, setIsNewAppointmentOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [professional, setProfessional] = useState("Todos");
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [status, setStatus] = useState("Todos");

  const weekDays = useMemo(() => getWeekDays(date), [date]);
  const visibleDates = useMemo(() => {
    return agendaView === "Dia" ? [date] : weekDays.map((day) => day.date);
  }, [agendaView, date, weekDays]);

  const visibleAppointments = useMemo(() => {
    return agendaAppointments.filter((appointment) => {
      const matchesDate = visibleDates.includes(appointment.date);
      const matchesProfessional = professional === "Todos" || appointment.professional === professional;
      const matchesStatus = status === "Todos" || appointment.status === status;

      return matchesDate && matchesProfessional && matchesStatus;
    });
  }, [agendaAppointments, professional, status, visibleDates]);

  const visibleBlocks = useMemo(() => {
    return agendaBlocks.filter((block) => {
      const matchesDate = visibleDates.includes(block.date);
      const matchesProfessional = professional === "Todos" || block.professional === "Todos" || block.professional === professional;

      return matchesDate && matchesProfessional;
    });
  }, [agendaBlocks, professional, visibleDates]);

  const scheduleSlots = useMemo(() => {
    return Array.from(
      new Set([
        ...timeSlots,
        ...visibleAppointments.map((appointment) => appointment.startTime),
        ...visibleBlocks.map((block) => block.startTime)
      ])
    ).sort((firstTime, secondTime) => timeToMinutes(firstTime) - timeToMinutes(secondTime));
  }, [visibleAppointments, visibleBlocks]);

  const updateAppointment = (appointmentId: string, patch: Partial<Appointment>) => {
    setAgendaAppointments((currentAppointments) =>
      currentAppointments.map((appointment) =>
        appointment.id === appointmentId ? { ...appointment, ...patch } : appointment
      )
    );
    setSelectedAppointment((currentAppointment) =>
      currentAppointment?.id === appointmentId ? { ...currentAppointment, ...patch } : currentAppointment
    );
  };

  const handleStatusChange = (appointmentId: string, nextStatus: AppointmentStatus) => {
    updateAppointment(appointmentId, { status: nextStatus });
  };

  const handleCreateBlock = (block: Omit<ScheduleBlock, "id">) => {
    setAgendaBlocks((currentBlocks) => [{ ...block, id: `BLK-${Date.now()}` }, ...currentBlocks]);
    setIsBlockDrawerOpen(false);
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 text-slate-950">
      <div className="mx-auto flex w-full max-w-[1480px] gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <Sidebar activeItem="Agenda" isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <div className="min-w-0 flex-1 lg:pl-[292px]">
          <DashboardHeader
            actionLabel="Nuevo turno"
            onActionClick={() => setIsNewAppointmentOpen(true)}
            onMenuClick={() => setIsSidebarOpen(true)}
            subtitle="Gestiona turnos, confirmaciones y disponibilidad diaria."
            title="Agenda"
          />

          <motion.section
            animate="show"
            className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            initial="hidden"
            variants={stagger}
          >
            {agendaStats.map((stat) => (
              <motion.div key={stat.title} variants={fadeUp}>
                <AgendaStatCard {...stat} />
              </motion.div>
            ))}
          </motion.section>

          <section className="mt-6 space-y-5">
            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.12 }}>
              <AgendaFilters
                date={date}
                onDateChange={setDate}
                onProfessionalChange={setProfessional}
                onReset={() => {
                  setDate("30/05/2026");
                  setAgendaView("Dia");
                  setProfessional("Todos");
                  setStatus("Todos");
                }}
                onStatusChange={setStatus}
                professional={professional}
                status={status}
              />
            </motion.div>

            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.16 }}>
              <AgendaAvailabilityActions onCreateBlock={() => setIsBlockDrawerOpen(true)} />
            </motion.div>

            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.2 }}>
              <PendingPanel appointments={visibleAppointments} onOpenAppointment={setSelectedAppointment} />
            </motion.div>

            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.24 }}>
              {agendaView === "Dia" ? (
                <DailySchedule
                  agendaView={agendaView}
                  appointments={visibleAppointments}
                  blocks={visibleBlocks}
                  onAgendaViewChange={setAgendaView}
                  onOpenAppointment={setSelectedAppointment}
                  timeSlots={scheduleSlots}
                />
              ) : (
                <WeeklySchedule
                  agendaView={agendaView}
                  appointments={visibleAppointments}
                  blocks={visibleBlocks}
                  onAgendaViewChange={setAgendaView}
                  onOpenAppointment={setSelectedAppointment}
                  weekDays={weekDays}
                />
              )}
            </motion.div>
          </section>
        </div>
      </div>

      {selectedAppointment ? (
        <AppointmentDetailDrawer
          appointment={selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
          onReschedule={(appointmentId, values) => updateAppointment(appointmentId, values)}
          onStatusChange={handleStatusChange}
        />
      ) : null}

      {isNewAppointmentOpen ? (
        <AppointmentDrawer
          onClose={() => setIsNewAppointmentOpen(false)}
          onCreated={() => setIsNewAppointmentOpen(false)}
          patients={patients}
        />
      ) : null}

      {isBlockDrawerOpen ? (
        <ScheduleBlockDrawer defaultDate={date} onClose={() => setIsBlockDrawerOpen(false)} onCreated={handleCreateBlock} />
      ) : null}
    </main>
  );
}
