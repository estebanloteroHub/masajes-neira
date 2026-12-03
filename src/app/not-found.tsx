import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="grain flex min-h-svh flex-col items-center justify-center gap-6 bg-sand-50 px-6 text-center">
      <Logo weight="fine" tone="gold" className="h-32" />
      <h1 className="text-h2 italic">Esta página se ha relajado demasiado.</h1>
      <p className="max-w-sm text-stone">No la encontramos. Vuelve al inicio o mira nuestros tratamientos.</p>
      <div className="flex gap-2">
        <Link href="/" className={buttonClasses("solid")}>
          Ir al inicio
        </Link>
        <Link href="/tratamientos/" className={buttonClasses("outline")}>
          Tratamientos
        </Link>
      </div>
    </main>
  );
}
