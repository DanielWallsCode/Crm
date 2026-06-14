"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { DashboardHeader } from "../dashboard/DashboardHeader";
import { Sidebar } from "../dashboard/Sidebar";
import { CashActions } from "./CashActions";
import { CashClosingDrawer } from "./CashClosingDrawer";
import { CashFilters } from "./CashFilters";
import { CashMobileCard } from "./CashMobileCard";
import { CashMovementsTable } from "./CashMovementsTable";
import { CashSidePanel } from "./CashSidePanel";
import { CashStatCard } from "./CashStatCard";
import { PaymentDrawer } from "./PaymentDrawer";
import { QuoteDrawer } from "./QuoteDrawer";
import { QuotesPanel } from "./QuotesPanel";
import { cashMovements, cashStats, paymentPlans, pendingCharges, quotes } from "./data";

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

export function CashPage() {
  const [isClosingOpen, setIsClosingOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [method, setMethod] = useState("Todos");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Todos");

  const visibleMovements = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());

    return cashMovements.filter((movement) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [movement.patientName, movement.concept, movement.treatment, movement.professional, movement.method].some((value) =>
          normalizeText(value).includes(normalizedQuery)
        );
      const matchesStatus = status === "Todos" || movement.status === status;
      const matchesMethod = method === "Todos" || movement.method === method;

      return matchesQuery && matchesStatus && matchesMethod;
    });
  }, [method, query, status]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 text-slate-950">
      <div className="mx-auto flex w-full max-w-[1480px] gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <Sidebar activeItem="Caja" isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <div className="min-w-0 flex-1 lg:pl-[292px]">
          <DashboardHeader
            actionLabel="Registrar pago"
            onActionClick={() => setIsPaymentOpen(true)}
            onMenuClick={() => setIsSidebarOpen(true)}
            subtitle="Gestiona cobros, saldos pendientes, planes de pago y cierre diario."
            title="Caja"
          />

          <motion.section
            animate="show"
            className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            initial="hidden"
            variants={stagger}
          >
            {cashStats.map((stat) => (
              <motion.div key={stat.title} variants={fadeUp}>
                <CashStatCard {...stat} />
              </motion.div>
            ))}
          </motion.section>

          <section className="mt-6 min-w-0 space-y-5">
            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.12 }}>
              <CashActions
                onCloseCash={() => setIsClosingOpen(true)}
                onCreatePlan={() => undefined}
                onCreateQuote={() => setIsQuoteOpen(true)}
                onRegisterPayment={() => setIsPaymentOpen(true)}
              />
            </motion.div>

            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.13 }}>
              <QuotesPanel
                onCreateQuote={() => setIsQuoteOpen(true)}
                onRegisterPayment={() => setIsPaymentOpen(true)}
                quotes={quotes}
              />
            </motion.div>

            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.14 }}>
              <CashFilters
                method={method}
                onMethodChange={setMethod}
                onQueryChange={setQuery}
                onReset={() => {
                  setQuery("");
                  setStatus("Todos");
                  setMethod("Todos");
                }}
                onStatusChange={setStatus}
                query={query}
                status={status}
              />
            </motion.div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="hidden md:block"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 0.18 }}
            >
              <CashMovementsTable movements={visibleMovements} />
            </motion.div>

            <motion.div animate="show" className="space-y-3 md:hidden" initial="hidden" variants={stagger}>
              {visibleMovements.length ? (
                visibleMovements.map((movement) => (
                  <motion.div key={movement.id} variants={fadeUp}>
                    <CashMobileCard movement={movement} />
                  </motion.div>
                ))
              ) : (
                <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm shadow-slate-200/70">
                  <p className="text-sm font-semibold text-slate-800">No se encontraron movimientos</p>
                  <p className="mt-1 text-sm text-slate-500">Ajusta la busqueda o cambia los filtros aplicados.</p>
                </div>
              )}
            </motion.div>

            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} transition={{ delay: 0.2 }}>
              <CashSidePanel
                onCloseCash={() => setIsClosingOpen(true)}
                onRegisterPayment={() => setIsPaymentOpen(true)}
                paymentPlans={paymentPlans}
                pendingCharges={pendingCharges}
              />
            </motion.div>
          </section>
        </div>
      </div>

      {isPaymentOpen ? <PaymentDrawer onClose={() => setIsPaymentOpen(false)} onCreated={() => setIsPaymentOpen(false)} /> : null}

      {isQuoteOpen ? <QuoteDrawer onClose={() => setIsQuoteOpen(false)} onCreated={() => setIsQuoteOpen(false)} /> : null}

      {isClosingOpen ? (
        <CashClosingDrawer onClose={() => setIsClosingOpen(false)} onCreated={() => setIsClosingOpen(false)} />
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
