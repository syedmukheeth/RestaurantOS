"use client";

import { ShieldCheck } from "lucide-react";
import { useBranch } from "@/lib/context/branch-context";
import { getAuditLogs } from "@/lib/data/audit";
import { useBranchLoading } from "@/components/shared/use-branch-loading";
import { PageHeader } from "@/components/shared/page-header";
import { AuditTimeline } from "@/components/audit-logs/audit-timeline";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";

export default function AuditLogsPage() {
  const { branch, isAll } = useBranch();
  const loading = useBranchLoading();
  const logs = getAuditLogs(branch).slice(0, 40);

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
        title="Audit Logs"
        description={
          isAll
            ? "Every change, everywhere — nothing ever disappears."
            : "Every change at this branch — nothing ever disappears."
        }
      />
      {logs.length === 0 ? (
        <EmptyState icon={ShieldCheck} title="No audit entries yet" description="Actions across branches will appear here as an immutable history." />
      ) : (
        <AuditTimeline logs={logs} />
      )}
    </div>
  );
}
