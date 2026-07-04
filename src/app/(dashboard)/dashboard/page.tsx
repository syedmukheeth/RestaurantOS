"use client";

import { IndianRupee, Receipt, TrendingUp, Wallet, FileClock, ShoppingBag } from "lucide-react";
import { useBranch } from "@/lib/context/branch-context";
import { getBranchComparison, getPaymentMix, getSalesTrend, getTodayStats, getTopItems } from "@/lib/data/sales";
import { getRecentActivity } from "@/lib/data/audit";
import { formatCurrency } from "@/lib/utils";
import { useBranchLoading } from "@/components/shared/use-branch-loading";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { SalesTrendChart } from "@/components/dashboard/sales-trend-chart";
import { BranchComparisonChart } from "@/components/dashboard/branch-comparison-chart";
import { PaymentMixChart } from "@/components/dashboard/payment-mix-chart";
import { TopItemsList } from "@/components/dashboard/top-items-list";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { BranchStatusStrip } from "@/components/dashboard/branch-status-strip";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
  const { branch, isAll } = useBranch();
  const loading = useBranchLoading();

  const stats = getTodayStats(branch);
  const trend = getSalesTrend(branch, 14);
  const comparison = getBranchComparison();
  const topItems = getTopItems(branch);
  const paymentMix = getPaymentMix(branch);
  const activity = getRecentActivity(branch, 6);

  if (loading) return <DashboardSkeleton />;

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description={
          isAll
            ? "Live performance across all 4 branches — today at a glance."
            : "Live branch performance — today at a glance."
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Today's Sales" value={formatCurrency(stats.sales)} delta={stats.deltaSales} icon={IndianRupee} tone="default" />
        <StatCard label="Today's Expenses" value={formatCurrency(stats.expenses)} delta={stats.deltaExpenses} icon={Receipt} tone="danger" invert />
        <StatCard label="Today's Profit" value={formatCurrency(stats.profit)} delta={stats.deltaProfit} icon={TrendingUp} tone="success" />
        <StatCard label="Cash in Hand" value={formatCurrency(stats.cashInHand)} icon={Wallet} tone="default" />
        <StatCard label="Pending Bills" value={String(stats.pendingBills)} icon={FileClock} tone="warning" />
        <StatCard label="Today's Orders" value={String(stats.orders)} icon={ShoppingBag} tone="default" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="rounded-2xl xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-[15px]">Sales, Expense &amp; Profit Trend</CardTitle>
            <CardDescription>Last 14 days{!isAll ? " · this branch" : " · all branches combined"}</CardDescription>
          </CardHeader>
          <CardContent>
            <SalesTrendChart data={trend} />
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-[15px]">Payment Mode Distribution</CardTitle>
            <CardDescription>Share of today&apos;s collections</CardDescription>
          </CardHeader>
          <CardContent>
            <PaymentMixChart data={paymentMix} />
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="rounded-2xl xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-[15px]">Branch Comparison</CardTitle>
            <CardDescription>Today&apos;s sales vs profit by branch</CardDescription>
          </CardHeader>
          <CardContent>
            <BranchComparisonChart data={comparison.map((c) => ({ name: c.name, sales: c.sales, profit: c.profit }))} />
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-[15px]">Top Selling Items</CardTitle>
            <CardDescription>By revenue, today</CardDescription>
          </CardHeader>
          <CardContent>
            <TopItemsList items={topItems} />
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-[15px]">Latest Activity</CardTitle>
            <CardDescription>What&apos;s happening across your teams</CardDescription>
          </CardHeader>
          <CardContent>
            <ActivityFeed items={activity} />
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-[15px]">Branch Status</CardTitle>
            <CardDescription>Real-time connectivity</CardDescription>
          </CardHeader>
          <CardContent>
            <BranchStatusStrip />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div>
      <Skeleton className="mb-6 h-9 w-56 rounded-xl" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-31 rounded-2xl" />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Skeleton className="h-90 rounded-2xl xl:col-span-2" />
        <Skeleton className="h-90 rounded-2xl" />
      </div>
    </div>
  );
}
