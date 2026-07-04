import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";
import type { Branch } from "@/lib/types";
import { formatCurrency, cn } from "@/lib/utils";

export function BranchCard({
  branch,
  sales,
  expenses,
  profit,
}: {
  branch: Branch;
  sales: number;
  expenses: number;
  profit: number;
}) {
  return (
    <Link
      href={`/branches/${branch.id}`}
      className="group block rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <Building2 className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="text-[14px] font-semibold text-foreground">{branch.name}</p>
            <p className="text-[12px] text-muted-foreground">{branch.area}</p>
          </div>
        </div>
        <span
          className={cn(
            "flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
            branch.status === "online" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", branch.status === "online" ? "bg-success" : "bg-muted-foreground")} />
          {branch.status}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="font-mono text-[15px] font-semibold text-foreground">{formatCurrency(sales)}</p>
          <p className="text-[11px] text-muted-foreground">Sales</p>
        </div>
        <div>
          <p className="font-mono text-[15px] font-semibold text-danger">{formatCurrency(expenses)}</p>
          <p className="text-[11px] text-muted-foreground">Expenses</p>
        </div>
        <div>
          <p className="font-mono text-[15px] font-semibold text-success">{formatCurrency(profit)}</p>
          <p className="text-[11px] text-muted-foreground">Profit</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <span className="text-[12.5px] text-muted-foreground">Manager: {branch.manager}</span>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
      </div>
    </Link>
  );
}
