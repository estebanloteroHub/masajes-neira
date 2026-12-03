import Link from "next/link";
import { ProductCard } from "@/components/shop/ProductCard";
import { products } from "@/content/products";

/** Avance de la tienda: tira deslizable en móvil, rejilla en escritorio. */
export function ShopTeaser() {
  const featured = products.slice(0, 4);

  return (
    <section aria-labelledby="tienda-title" className="bg-paper py-24 md:py-36">
      <div className="shell flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="tienda-title" className="text-h2">
            El ritual, en casa
          </h2>
          <p className="mt-4 max-w-sm text-stone">La cosmética que usamos en cabina, muy pronto en nuestra tienda.</p>
        </div>
        <Link
          href="/tienda/"
          className="self-start text-[0.9375rem] underline decoration-ink/25 underline-offset-[6px] hover:decoration-ink md:self-auto"
        >
          Ver la tienda
        </Link>
      </div>

      <div
        data-lenis-prevent-horizontal
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] lg:mx-auto lg:grid lg:max-w-[90rem] lg:grid-cols-4 lg:gap-8 lg:overflow-visible"
      >
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} className="w-[68vw] max-w-[20rem] shrink-0 snap-start lg:w-auto lg:max-w-none" />
        ))}
      </div>
    </section>
  );
}
