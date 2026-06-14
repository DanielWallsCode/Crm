"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, LayoutDashboard, Stethoscope, UsersRound, WalletCards, X } from "lucide-react";

type SidebarProps = {
  activeItem?: string;
  isOpen: boolean;
  onClose: () => void;
};

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Pacientes", icon: UsersRound, href: "/pacientes" },
  { label: "Agenda", icon: CalendarDays, href: "/agenda" },
  { label: "Clinica", icon: Stethoscope, href: "/clinica" },
  { label: "Caja", icon: WalletCards, href: "/caja" }
];

export function Sidebar({ activeItem = "Dashboard", isOpen, onClose }: SidebarProps) {
  return (
    <>
      <aside className="fixed left-6 top-6 z-30 hidden h-[calc(100vh-48px)] w-[268px] rounded-3xl border border-slate-200/80 bg-white/95 p-4 shadow-sm shadow-slate-200/70 backdrop-blur lg:block">
        <SidebarContent activeItem={activeItem} />
      </aside>

      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button
              aria-label="Cerrar menu"
              className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              className="fixed left-3 top-3 z-50 h-[calc(100vh-24px)] w-[min(320px,calc(100vw-24px))] rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-950/10 lg:hidden"
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.25 }}
            >
              <button
                aria-label="Cerrar menu"
                className="absolute right-4 top-4 rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
                onClick={onClose}
              >
                <X className="h-4 w-4" />
              </button>
              <SidebarContent activeItem={activeItem} />
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function SidebarContent({ activeItem }: { activeItem: string }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-2 pb-6 pt-1">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600 text-lg font-bold text-white shadow-lg shadow-teal-600/20">
          O
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950">CRM Odontologico</p>
          <p className="text-xs font-medium text-slate-500">Consultorio Pro</p>
        </div>
      </div>

      <nav className="space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = item.label === activeItem;
          return (
            <a
              className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-teal-50 text-teal-800 shadow-sm shadow-teal-900/5"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
              href={item.href}
              key={item.label}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 ${
                  isActive ? "bg-white text-teal-700 shadow-sm" : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-teal-700"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              {item.label}
            </a>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-teal-100 bg-teal-50/70 p-4">
        <p className="text-sm font-semibold text-slate-950">Plan Profesional</p>
        <p className="mt-1 text-xs leading-5 text-slate-600">Gestion integral para equipos odontologicos.</p>
      </div>
    </div>
  );
}
