import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Reservar cita",
  description: "Elige tratamiento, día y franja. Te confirmamos por WhatsApp.",
};

export default function BookingPage() {
  return (
    <div className="grain bg-sand-50 pb-24 pt-[calc(var(--header-h)+2.5rem)] md:pb-36 md:pt-[calc(var(--header-h)+5rem)]">
      <div className="shell grid gap-10 md:grid-cols-12">
        <header className="md:col-span-4">
          <h1 className="text-h1">Reservar</h1>
          <p className="mt-4 max-w-xs text-stone">Tres pasos y listo. Te confirmamos la hora por WhatsApp.</p>
          <dl className="mt-8 hidden space-y-1 text-sm text-stone md:block">
            {site.hours.map((h) => (
              <div key={h.days} className="flex gap-2">
                <dt>{h.days}:</dt>
                <dd className="tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
        </header>
        <div className="min-w-0 md:col-span-8">
          <Suspense fallback={<p className="text-stone">Cargando…</p>}>
            <BookingFlow />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
