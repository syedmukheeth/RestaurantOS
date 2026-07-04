"use client";

import { useBranch } from "@/lib/context/branch-context";
import { getCashSummary, getCashSummaryAll } from "@/lib/data/cash";
import { useBranchLoading } from "@/components/shared/use-branch-loading";
import { PageHeader } from "@/components/shared/page-header";
import { CashSummaryCards } from "@/components/cash-register/summary-cards";
import { CashMovementTimeline } from "@/components/cash-register/movement-timeline";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CashRegisterPage() {
  const { branch, isAll } = useBranch();
  const loading = useBranchLoading();

  const summary = branch === "all" ? getCashSummaryAll() : getCashSummary(branch);

  if (loading) {
    return (
      <div>
        <Skeleton className="mb-6 h-9 w-56 rounded-xl" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Cash Register"
        description={isAll ? "Consolidated cash position across all branches, today." : "Today's cash position for this branch."}
      />

      <CashSummaryCards summary={summary} />

      <Card className="mt-6 rounded-2xl">
        <CardHeader>
          <CardTitle className="text-[15px]">Cash Movements</CardTitle>
          <CardDescription>Chronological register activity for today</CardDescription>
        </CardHeader>
        <CardContent>
          <CashMovementTimeline movements={summary.movements} />
        </CardContent>
      </Card>
    </div>
  );
}
