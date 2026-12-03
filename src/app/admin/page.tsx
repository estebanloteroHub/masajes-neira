import type { Metadata } from "next";
import { adminModules } from "@/content/admin";

export const metadata: Metadata = { title: "Resumen" };

const kpis = [
  { label: "Citas hoy", hint: "Agenda" },
  { label: "Ingresos del mes", hint: "Contabilidad" },
  { label: "Pedidos pendientes", hint: "Tienda" },
  { label: "Productos con stock bajo", hint: "Inventario" },
];

export default function AdminHome() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-12">
      <div className="rounded-2xl border border-gold/40 bg-paper px-5 py-4 text-sm text-gold-deep">
        Vista previa del panel. Sin datos ni acceso real todavía: aquí gestionaremos citas, tienda, inventario,
        contabilidad y turnos.
      </div>

      <h1 className="mt-10 text-[clamp(2.25rem,6vw,3.5rem)] leading-none">Buenos días</h1>
      <p className="mt-2 text-stone">Este es el resumen de hoy.</p>

      <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-sand-200 bg-paper p-5">
            <dt className="text-sm text-stone">{k.label}</dt>
            <dd className="mt-3 font-display text-4xl text-sand-400">—</dd>
            <dd className="mt-1 text-xs text-stone">{k.hint}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-14 font-display text-2xl">Módulos</h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {adminModules.map((m) => (
          <li key={m.id} className="rounded-2xl border border-sand-200 bg-paper p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl">{m.label}</h3>
              <span className="rounded-full bg-sand-100 px-2.5 py-0.5 text-xs text-stone">En diseño</span>
            </div>
            <p className="mt-2 text-sm text-stone">{m.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
