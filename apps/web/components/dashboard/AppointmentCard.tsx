"use client";

type AppointmentCardProps = {
  time: string;
  patient: string;
  treatment: string;
  status: string;
};

const statusClasses: Record<string, string> = {
  Confirmado: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  "En espera": "bg-amber-50 text-amber-700 ring-amber-100",
  Pendiente: "bg-red-50 text-red-700 ring-red-100"
};

export function AppointmentCard({ time, patient, treatment, status }: AppointmentCardProps) {
  return (
    <article className="group grid gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-200/60 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg hover:shadow-slate-200/80 md:grid-cols-[88px_1fr_124px] md:items-center">
      <div className="flex h-14 w-20 items-center justify-center rounded-2xl bg-slate-50 text-lg font-semibold text-slate-950 transition-all duration-300 group-hover:bg-teal-50 group-hover:text-teal-800">
        {time}
      </div>
      <div className="min-w-0">
        <h3 className="truncate text-base font-semibold text-slate-950">{patient}</h3>
        <p className="mt-1 truncate text-sm font-medium text-slate-500">{treatment}</p>
      </div>
      <span className={`inline-flex h-9 items-center justify-center rounded-full px-3 text-xs font-semibold ring-1 ${statusClasses[status]}`}>
        {status}
      </span>
    </article>
  );
}
