"use client";

import { useBranch } from "@/lib/context/branch-context";
import { getLedger, getLedgerSummary } from "@/lib/data/ledger";
import { useBranchLoading } from "@/components/shared/use-branch-loading";
import { PageHeader } from "@/components/shared/page-header";
import { LedgerDailySummary } from "@/components/sales-ledger/daily-summary";
import { LedgerTable } from "@/components/sales-ledger/ledger-table";
import { Skeleton } from "@/components/ui/skeleton";

export default function SalesLedgerPage() {
  const { branch, isAll } = useBranch();
  const loading = useBranchLoading();

  const entries = getLedger(branch);
  const summary = getLedgerSummary(branch);

  if (loading) {
    return (
      <div>
        <Skeleton className="mb-6 h-9 w-56 rounded-xl" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Sales Ledger"
        description={isAll ? "Consolidated credits and debits across all branches." : "Credits and debits for this branch."}
      />

      <LedgerDailySummary
        opening={summary.opening}
        credits={summary.credits}
        debits={summary.debits}
        closing={summary.closing}
      />

      <div className="mt-6">
        <LedgerTable data={entries} showBranch={isAll} />
      </div>
    </div>
  );
}
