import type { Metadata } from "next";
import { TreatmentMenu } from "@/components/treatments/TreatmentMenu";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Tratamientos",
  description: "Masajes, rituales faciales y tratamientos corporales con precio cerrado. Reserva en dos pasos.",
};

export default function TreatmentsPage() {
  return (
    <div className="pb-24 md:pb-36">
      <header className="grain bg-paper pb-10 pt-[calc(var(--header-h)+3rem)] md:pb-16 md:pt-[calc(var(--header-h)+6rem)]">
        <div className="shell grid gap-6 md:grid-cols-12 md:items-end">
          <h1 className="text-h1 md:col-span-8">Tratamientos</h1>
          <p className="max-w-sm text-stone md:col-span-4 md:justify-self-end">
            Toca un tratamiento para ver qué incluye. ¿Dudas?{" "}
            <a
              href={whatsappUrl("Hola, ¿me ayudáis a elegir tratamiento?")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-gold underline-offset-4"
            >
              Te asesoramos por WhatsApp
            </a>
            .
          </p>
        </div>
      </header>
      <TreatmentMenu />
    </div>
  );
}
