"use client";

import { Calendar, Menu, Plus } from "lucide-react";
import { motion } from "framer-motion";

type DashboardHeaderProps = {
  actionLabel?: string;
  onActionClick?: () => void;
  onMenuClick: () => void;
  subtitle?: string;
  title?: string;
};

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  weekday: "long",
  day: "numeric",
  month: "long"
});

export function DashboardHeader({
  actionLabel,
  onActionClick,
  onMenuClick,
  subtitle,
  title = "Dashboard"
}: DashboardHeaderProps) {
  const currentDate = dateFormatter.format(new Date());

  return (
    <motion.header
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-sm shadow-slate-200/70 backdrop-blur md:flex-row md:items-center md:justify-between md:p-5"
      initial={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
    >
      <div className="flex min-w-0 items-center gap-3">
        <button
          aria-label="Abrir menu"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-300 hover:border-teal-200 hover:text-teal-700 lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold tracking-normal text-slate-950 md:text-3xl">{title}</h1>
          <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-500">
            {subtitle ? null : <Calendar className="h-4 w-4" />}
            <span className={subtitle ? "" : "capitalize"}>{subtitle ?? currentDate}</span>
          </p>
        </div>
      </div>

      {onActionClick && actionLabel ? (
        <button
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-lg shadow-teal-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-600 hover:shadow-xl hover:shadow-teal-700/25"
          onClick={onActionClick}
          type="button"
        >
          <Plus className="h-4 w-4" />
          {actionLabel}
        </button>
      ) : null}
    </motion.header>
  );
}
