"use client";

import { getBranchComparison } from "@/lib/data/sales";
import { BRANCHES } from "@/lib/data/branches";
import { PageHeader } from "@/components/shared/page-header";
import { BranchCard } from "@/components/branches/branch-card";

export default function BranchesPage() {
  const comparison = getBranchComparison();

  return (
    <div>
      <PageHeader title="Branches" description="Performance snapshot across all locations, today." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {BRANCHES.map((branch) => {
          const stat = comparison.find((c) => c.branchId === branch.id)!;
          return (
            <BranchCard key={branch.id} branch={branch} sales={stat.sales} expenses={stat.expenses} profit={stat.profit} />
          );
        })}
      </div>
    </div>
  );
}
