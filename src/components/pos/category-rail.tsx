"use client";

import { Drumstick, Beef, Fish, UtensilsCrossed, CupSoda, Croissant, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<string, typeof Drumstick> = {
  All: LayoutGrid,
  Chicken: Drumstick,
  Mutton: Beef,
  Fish: Fish,
  Rice: UtensilsCrossed,
  Beverages: CupSoda,
  Breakfast: Croissant,
};

export function CategoryRail({
  categories,
  active,
  onSelect,
}: {
  categories: string[];
  active: string;
  onSelect: (c: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 lg:w-40 lg:flex-col lg:overflow-visible lg:pb-0">
      {["All", ...categories].map((c) => {
        const Icon = ICONS[c] ?? LayoutGrid;
        const isActive = active === c;
        return (
          <button
            key={c}
            onClick={() => onSelect(c)}
            className={cn(
              "flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13px] font-medium transition-colors lg:w-full",
              isActive
                ? "border-primary/20 bg-accent text-accent-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-muted"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {c}
          </button>
        );
      })}
    </div>
  );
}
