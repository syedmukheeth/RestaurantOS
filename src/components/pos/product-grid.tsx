"use client";

import { Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/shared/empty-state";
import { Search } from "lucide-react";

export function ProductGrid({
  products,
  quantities,
  onAdd,
}: {
  products: Product[];
  quantities: Record<string, number>;
  onAdd: (p: Product) => void;
}) {
  if (products.length === 0) {
    return <EmptyState icon={Search} title="No items found" description="Try a different search term or category." />;
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => {
        const qty = quantities[p.id] ?? 0;
        return (
          <button
            key={p.id}
            onClick={() => onAdd(p)}
            className="group relative flex flex-col items-start gap-1 rounded-2xl border border-border bg-card p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
          >
            {qty > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground shadow-sm">
                {qty}
              </span>
            )}
            <span className="text-[13px] font-medium leading-snug text-foreground">{p.name}</span>
            <span className="text-[11px] text-muted-foreground">{p.category} · per {p.unit}</span>
            <div className="mt-2 flex w-full items-center justify-between">
              <span className="font-mono text-[13.5px] font-semibold text-foreground">
                {formatCurrency(p.price)}
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Plus className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
