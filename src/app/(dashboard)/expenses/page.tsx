"use client";

import * as React from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useBranch } from "@/lib/context/branch-context";
import { EXPENSE_CATEGORIES, getExpenses } from "@/lib/data/expenses";
import { TODAY } from "@/lib/data/seed";
import type { Expense } from "@/lib/types";
import { PageHeader } from "@/components/shared/page-header";
import { ExpenseFilterBar, type Period } from "@/components/expenses/filter-bar";
import { ExpenseTable } from "@/components/expenses/expense-table";
import { QuickAddExpenseDialog } from "@/components/expenses/quick-add-dialog";
import { useBranchLoading } from "@/components/shared/use-branch-loading";
import { Skeleton } from "@/components/ui/skeleton";

function daysAgo(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return Math.round((TODAY.getTime() - d.getTime()) / 86400000);
}

function withinPeriod(dateStr: string, period: Period) {
  const diff = daysAgo(dateStr);
  if (period === "today") return diff === 0;
  if (period === "yesterday") return diff === 1;
  if (period === "week") return diff >= 0 && diff <= 6;
  return diff >= 0 && diff <= 29;
}

function ExpensesContent() {
  const { branch, isAll } = useBranch();
  const loading = useBranchLoading();
  const searchParams = useSearchParams();

  const [period, setPeriod] = React.useState<Period>("week");
  const [category, setCategory] = React.useState("all");
  const [quickAddOpen, setQuickAddOpen] = React.useState(false);
  const [extra, setExtra] = React.useState<Expense[]>([]);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing dialog open state from the URL query string
    if (searchParams.get("quickAdd") === "1") setQuickAddOpen(true);
  }, [searchParams]);

  const baseExpenses = getExpenses(branch);
  const all = [...extra.filter((e) => branch === "all" || e.branchId === branch), ...baseExpenses];
  const filtered = all.filter(
    (e) => withinPeriod(e.date, period) && (category === "all" || e.category === category)
  );

  const total = filtered.reduce((s, e) => s + e.amount, 0);

  if (loading) {
    return (
      <div>
        <Skeleton className="mb-6 h-9 w-56 rounded-xl" />
        <Skeleton className="h-96 rounded-2xl" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Expenses"
        description={`${filtered.length} entries · ${new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(total)} total`}
      />

      <div className="mb-4">
        <ExpenseFilterBar
          period={period}
          onPeriodChange={setPeriod}
          category={category}
          onCategoryChange={setCategory}
          categories={EXPENSE_CATEGORIES}
          onQuickAdd={() => setQuickAddOpen(true)}
        />
      </div>

      <ExpenseTable data={filtered} showBranch={isAll} />

      <QuickAddExpenseDialog
        open={quickAddOpen}
        onOpenChange={setQuickAddOpen}
        branchId={branch === "all" ? "b1" : branch}
        onAdd={(expense) => setExtra((prev) => [expense, ...prev])}
      />
    </div>
  );
}

export default function ExpensesPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 rounded-2xl" />}>
      <ExpensesContent />
    </Suspense>
  );
}
