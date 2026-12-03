import type { Treatment } from "@/content/treatments";

const euro = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function formatEuro(value: number) {
  return euro.format(value);
}

export function formatPrice(t: Pick<Treatment, "price" | "priceTo">) {
  if (t.priceTo) return `${t.price}–${formatEuro(t.priceTo)}`;
  return formatEuro(t.price);
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}
