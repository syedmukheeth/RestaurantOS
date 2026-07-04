"use client";

import * as React from "react";
import { Search, Users } from "lucide-react";
import { useBranch } from "@/lib/context/branch-context";
import { getEmployees } from "@/lib/data/employees";
import type { EmployeeRole } from "@/lib/types";
import { useBranchLoading } from "@/components/shared/use-branch-loading";
import { PageHeader } from "@/components/shared/page-header";
import { EmployeeCard } from "@/components/employees/employee-card";
import { EmptyState } from "@/components/shared/empty-state";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const ROLES: (EmployeeRole | "All")[] = ["All", "Manager", "Cashier", "Chef", "Waiter", "Delivery Staff"];

export default function EmployeesPage() {
  const { branch } = useBranch();
  const loading = useBranchLoading();
  const [search, setSearch] = React.useState("");
  const [role, setRole] = React.useState<EmployeeRole | "All">("All");

  const employees = getEmployees(branch).filter(
    (e) => (role === "All" || e.role === role) && e.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div>
        <Skeleton className="mb-6 h-9 w-56 rounded-xl" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Employees" description={`${employees.length} team members`} />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {ROLES.map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-[13px] font-medium transition-colors",
                role === r
                  ? "border-primary/20 bg-accent text-accent-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-muted"
              )}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 rounded-xl pl-9"
          />
        </div>
      </div>

      {employees.length === 0 ? (
        <EmptyState icon={Users} title="No employees found" description="Try a different role or search term." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {employees.map((e) => (
            <EmployeeCard key={e.id} employee={e} />
          ))}
        </div>
      )}
    </div>
  );
}
