"use client";

import { useState } from "react";
import { productLines, products, type ProductLine } from "@/content/products";
import { ProductCard } from "./ProductCard";

type Filter = ProductLine | "todo";

export function ShopGrid() {
  const [filter, setFilter] = useState<Filter>("todo");
  const list = filter === "todo" ? products : products.filter((p) => p.line === filter);
  const options: { id: Filter; label: string }[] = [{ id: "todo", label: "Todo" }, ...productLines];

  return (
    <div className="shell">
      <div role="group" aria-label="Filtrar productos" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)]">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={filter === o.id}
            onClick={() => setFilter(o.id)}
            className="h-10 shrink-0 rounded-full border border-sand-300 px-4 text-sm transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {o.label}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        {list.length} productos
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
        {list.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw" />
          </li>
        ))}
      </ul>
    </div>
  );
}
