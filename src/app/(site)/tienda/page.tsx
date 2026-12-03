import type { Metadata } from "next";
import Image from "next/image";
import { ShopGrid } from "@/components/shop/ShopGrid";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: "Tienda",
  description: "La cosmética que usamos en cabina, para seguir el ritual en casa.",
};

export default function ShopPage() {
  return (
    <div className="pb-24 md:pb-36">
      <header className="grain relative overflow-hidden bg-sand-100 pb-14 pt-[calc(var(--header-h)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+6rem)]">
        <Image
          src={media.shadows.src}
          alt=""
          fill
          sizes="100vw"
          priority
          className="-z-10 object-cover opacity-40 mix-blend-multiply"
        />
        <div className="shell grid gap-6 md:grid-cols-12 md:items-end">
          <h1 className="text-h1 md:col-span-7">Tienda</h1>
          <div className="md:col-span-5 md:justify-self-end">
            <p className="max-w-sm text-stone">
              La cosmética que usamos en cabina, para seguir el ritual en casa. Abrimos la tienda online muy pronto.
            </p>
          </div>
        </div>
      </header>

      <div className="pt-10 md:pt-16">
        <ShopGrid />
      </div>
    </div>
  );
}
