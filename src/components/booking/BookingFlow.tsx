"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { buttonClasses } from "@/components/ui/Button";
import { categories, findTreatment, fullName, treatmentsBy, type CategoryId, type Treatment } from "@/content/treatments";
import { formatMeta, formatPrice } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

type Slot = "mañana" | "tarde";
const SLOTS: { id: Slot; label: string; hours: string }[] = [
  { id: "mañana", label: "Mañana", hours: "10:00 – 14:00" },
  { id: "tarde", label: "Tarde", hours: "16:00 – 20:00" },
];

// Fecha de hoy solo en cliente (el HTML es estático): sin desajustes de hidratación.
const noopSubscribe = () => () => {};
const todayKey = () => new Date().toDateString();

function upcomingDays(fromKey: string, count = 14) {
  const start = new Date(fromKey);
  const days: Date[] = [];
  for (let i = 1; days.length < count; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    if (d.getDay() !== 0) days.push(d); // domingo cerrado
  }
  return days;
}

const dayFmt = new Intl.DateTimeFormat("es-ES", { weekday: "short" });
const longFmt = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long" });

/**
 * Reserva en 3 pasos. Sin backend: compone un mensaje de WhatsApp.
 * Fase 2: sustituir el envío por una Server Action con disponibilidad real.
 */
export function BookingFlow() {
  const params = useSearchParams();
  const preselected = findTreatment(params.get("t"));

  const [treatmentId, setTreatmentId] = useState<string | null>(preselected?.id ?? null);
  const [categoryId, setCategoryId] = useState<CategoryId>(preselected?.category ?? categories[0].id);
  const category = categories.find((c) => c.id === categoryId) ?? categories[0];
  const [step, setStep] = useState<1 | 2 | 3>(preselected ? 2 : 1);
  const [dateKey, setDateKey] = useState<string | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  const today = useSyncExternalStore(noopSubscribe, todayKey, () => null);
  const days = useMemo(() => (today ? upcomingDays(today) : []), [today]);

  const treatment = findTreatment(treatmentId);
  const date = dateKey ? new Date(dateKey) : null;
  const saturday = date?.getDay() === 6;

  function chooseTreatment(id: string) {
    setTreatmentId(id);
    setStep(2);
  }

  function chooseDate(d: Date) {
    setDateKey(d.toDateString());
    if (d.getDay() === 6 && slot === "tarde") setSlot(null);
  }

  function chooseSlot(s: Slot) {
    setSlot(s);
    if (dateKey) setStep(3);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!treatment || !date || !slot || !name.trim()) return;
    const message = [
      `Hola, soy ${name.trim()}.`,
      `Me gustaría reservar ${describe(treatment)}`,
      `el ${longFmt.format(date)} por la ${slot}.`,
      note.trim() ? `Nota: ${note.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" ");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="grid min-w-0 gap-4">
      {/* Paso 1 */}
      <Step
        n={1}
        title="Tratamiento"
        current={step === 1}
        done={!!treatment}
        summary={treatment && describe(treatment)}
        onEdit={() => setStep(1)}
      >
        <div
          role="group"
          aria-label="Tipo de tratamiento"
          data-lenis-prevent-horizontal
          className="no-scrollbar -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0"
        >
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={categoryId === c.id}
              onClick={() => setCategoryId(c.id)}
              className="flex h-11 shrink-0 items-center rounded-full border border-sand-300 px-4 text-sm transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="grid gap-8">
          {(category.groups ?? [{ id: undefined, name: category.name }]).map((g) => (
            <fieldset key={g.id ?? category.id}>
              <legend className="mb-2 font-display text-2xl italic text-gold-deep">{g.name}</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {treatmentsBy(category.id, g.id).map((t) => (
                  <label
                    key={t.id}
                    className="flex min-h-16 cursor-pointer items-center justify-between gap-4 rounded-2xl border border-sand-300 bg-paper px-4 py-3 transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-sand-50 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-gold-deep"
                  >
                    <input
                      type="radio"
                      name="treatment"
                      value={t.id}
                      checked={treatmentId === t.id}
                      onChange={() => chooseTreatment(t.id)}
                      className="sr-only"
                    />
                    <span className="min-w-0">
                      <span className="block font-display text-lg leading-tight">{t.name}</span>
                      <span className="text-sm text-stone">{formatMeta(t)}</span>
                    </span>
                    <span className="shrink-0 font-display text-lg tabular-nums">{formatPrice(t)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      </Step>

      {/* Paso 2 */}
      <Step
        n={2}
        title="Día y franja"
        current={step === 2}
        done={!!date && !!slot}
        summary={date && slot && `${longFmt.format(date)}, por la ${slot}`}
        onEdit={() => setStep(2)}
        locked={!treatment}
      >
        <fieldset>
          <legend className="mb-3 text-sm text-stone">Elige un día (cerramos los domingos)</legend>
          <div data-lenis-prevent-horizontal className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 md:mx-0 md:flex-wrap md:px-0">
            {days.length === 0 && <p className="text-sm text-stone">Cargando calendario…</p>}
            {days.map((d) => {
              const selected = dateKey === d.toDateString();
              return (
                <button
                  key={d.toISOString()}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => chooseDate(d)}
                  className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-full border border-sand-300 transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
                >
                  <span className="text-xs capitalize opacity-70">{dayFmt.format(d).replace(".", "")}</span>
                  <span className="font-display text-2xl leading-none">{d.getDate()}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-8">
          <legend className="mb-3 text-sm text-stone">¿Mañana o tarde?</legend>
          <div className="grid grid-cols-2 gap-2 md:max-w-md">
            {SLOTS.map((s) => {
              const disabled = !date || (saturday && s.id === "tarde");
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={disabled}
                  aria-pressed={slot === s.id}
                  onClick={() => chooseSlot(s.id)}
                  className="flex min-h-16 flex-col items-start justify-center rounded-2xl border border-sand-300 px-4 text-left transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
                >
                  <span className="font-display text-lg">{s.label}</span>
                  <span className="text-xs opacity-70">{saturday && s.id === "tarde" ? "Sábado cerrado" : s.hours}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </Step>

      {/* Paso 3 */}
      <Step n={3} title="Tus datos" current={step === 3} done={false} locked={!treatment || !date || !slot}>
        <form onSubmit={submit} className="grid gap-5 md:max-w-lg">
          <label className="grid gap-2">
            <span className="text-sm text-stone">Nombre</span>
            <input
              required
              autoComplete="given-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 rounded-xl border border-sand-300 bg-paper px-4 outline-none transition-colors focus:border-ink"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm text-stone">Algo que debamos saber (opcional)</span>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="rounded-xl border border-sand-300 bg-paper px-4 py-3 outline-none transition-colors focus:border-ink"
            />
          </label>
          <button type="submit" disabled={!name.trim()} className={buttonClasses("solid", "md", "w-full md:w-auto")}>
            <WhatsAppIcon /> Enviar solicitud por WhatsApp
          </button>
          <p className="text-xs text-stone">
            Te confirmamos la hora exacta por WhatsApp. Muy pronto podrás reservar y pagar aquí mismo.
          </p>
        </form>
      </Step>
    </div>
  );
}

/** “Ritual de Oro (1 h, 55 €)” para el resumen y el mensaje de WhatsApp. */
function describe(t: Treatment) {
  const meta = formatMeta(t);
  const inline = meta ? `${meta.charAt(0).toLowerCase()}${meta.slice(1)}, ` : "";
  return `${fullName(t)} (${inline}${formatPrice(t)})`;
}

type StepProps = {
  n: number;
  title: string;
  current: boolean;
  done: boolean;
  locked?: boolean;
  summary?: ReactNode;
  onEdit?: () => void;
  children: ReactNode;
};

function Step({ n, title, current, done, locked, summary, onEdit, children }: StepProps) {
  return (
    <section
      aria-labelledby={`paso-${n}`}
      data-current={current || undefined}
      className="min-w-0 rounded-[1.75rem] border border-sand-200 bg-paper p-5 transition-shadow duration-500 data-[current]:shadow-[0_24px_60px_-30px_rgb(30_26_21/0.25)] md:p-8"
    >
      <header className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className={`grid size-9 shrink-0 place-items-center rounded-full border font-display text-lg ${
            done && !current ? "border-gold bg-gold text-paper" : current ? "border-ink" : "border-sand-300 text-stone"
          }`}
        >
          {n}
        </span>
        <div className="min-w-0 flex-1">
          <h2 id={`paso-${n}`} className="font-display text-2xl leading-tight">
            {title}
          </h2>
          {!current && summary && <p className="truncate text-sm text-stone first-letter:uppercase">{summary}</p>}
        </div>
        {!current && done && onEdit && (
          <button type="button" onClick={onEdit} className="h-11 px-2 text-sm underline underline-offset-4">
            Cambiar
          </button>
        )}
      </header>
      {current && !locked && <div className="mt-6">{children}</div>}
    </section>
  );
}
