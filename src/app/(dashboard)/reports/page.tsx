"use client";

import * as React from "react";
import { IndianRupee, Receipt, TrendingUp } from "lucide-react";
import { useBranch } from "@/lib/context/branch-context";
import { getMonthlyTrend, getSalesTrend } from "@/lib/data/sales";
import { formatCurrency } from "@/lib/utils";
import { useBranchLoading } from "@/components/shared/use-branch-loading";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { SalesTrendChart } from "@/components/dashboard/sales-trend-chart";
import { ExportButtons } from "@/components/reports/export-buttons";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type ReportPeriod = "daily" | "weekly" | "monthly" | "yearly";

export default function ReportsPage() {
  const { branch, isAll } = useBranch();
  const loading = useBranchLoading();
  const [period, setPeriod] = React.useState<ReportPeriod>("weekly");

  const trend =
    period === "daily"
      ? getSalesTrend(branch, 7)
      : period === "weekly"
      ? getSalesTrend(branch, 30)
      : period === "monthly"
      ? getSalesTrend(branch, 90)
      : getMonthlyTrend(branch, 12);

  const totals = trend.reduce(
    (acc, d) => ({ sales: acc.sales + d.sales, expenses: acc.expenses + d.expenses, profit: acc.profit + d.profit }),
    { sales: 0, expenses: 0, profit: 0 }
  );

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
        title="Reports"
        description={isAll ? "Generate consolidated reports across all branches." : "Generate reports for this branch."}
        actions={<ExportButtons data={trend} filename={`report-${period}-${branch}`} />}
      />

      <Tabs value={period} onValueChange={(v) => setPeriod(v as ReportPeriod)}>
        <TabsList>
          <TabsTrigger value="daily">Daily</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="yearly">Yearly</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Sales" value={formatCurrency(totals.sales)} icon={IndianRupee} />
        <StatCard label="Total Expenses" value={formatCurrency(totals.expenses)} icon={Receipt} tone="danger" />
        <StatCard label="Total Profit" value={formatCurrency(totals.profit)} icon={TrendingUp} tone="success" />
      </div>

      <Card className="mt-4 rounded-2xl">
        <CardHeader>
          <CardTitle className="text-[15px] capitalize">{period} performance</CardTitle>
          <CardDescription>Sales, expenses and profit trend</CardDescription>
        </CardHeader>
        <CardContent>
          <SalesTrendChart data={trend} />
        </CardContent>
      </Card>
    </div>
  );
}
