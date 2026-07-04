"use client";

import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type Period = "today" | "yesterday" | "week" | "month";

const PERIODS: { value: Period; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
];

export function ExpenseFilterBar({
  period,
  onPeriodChange,
  category,
  onCategoryChange,
  categories,
  onQuickAdd,
}: {
  period: Period;
  onPeriodChange: (p: Period) => void;
  category: string;
  onCategoryChange: (c: string) => void;
  categories: string[];
  onQuickAdd: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-1.5">
        {PERIODS.map((p) => (
          <button
            key={p.value}
            onClick={() => onPeriodChange(p.value)}
            className={cn(
              "rounded-xl border px-3 py-1.5 text-[13px] font-medium transition-colors",
              period === p.value
                ? "border-primary/20 bg-accent text-accent-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-muted"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Select value={category} onValueChange={onCategoryChange}>
          <SelectTrigger className="h-9 w-40 rounded-xl">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={onQuickAdd} className="gap-1.5 rounded-xl">
          <Plus className="h-4 w-4" />
          Add Expense
        </Button>
      </div>
    </div>
  );
}
