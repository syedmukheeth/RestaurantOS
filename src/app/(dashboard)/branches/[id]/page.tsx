import { notFound } from "next/navigation";
import { IndianRupee, Phone, Receipt, TrendingUp, Users } from "lucide-react";
import { BRANCH_IDS, branchById } from "@/lib/data/branches";
import { getEmployees } from "@/lib/data/employees";
import { getBranchComparison, getSalesTrend, getTopItems } from "@/lib/data/sales";
import { formatCurrency, formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { SalesTrendChart } from "@/components/dashboard/sales-trend-chart";
import { TopItemsList } from "@/components/dashboard/top-items-list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BranchId } from "@/lib/types";

export function generateStaticParams() {
  return BRANCH_IDS.map((id) => ({ id }));
}

export default async function BranchDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!BRANCH_IDS.includes(id as BranchId)) notFound();

  const branch = branchById(id as BranchId);
  const stat = getBranchComparison().find((c) => c.branchId === branch.id)!;
  const trend = getSalesTrend(branch.id, 14);
  const topItems = getTopItems(branch.id);
  const employees = getEmployees(branch.id);

  return (
    <div>
      <PageHeader
        title={branch.name}
        description={`${branch.area}, ${branch.city}`}
        actions={
          <Badge className={branch.status === "online" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}>
            {branch.status}
          </Badge>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Today's Sales" value={formatCurrency(stat.sales)} icon={IndianRupee} />
        <StatCard label="Today's Expenses" value={formatCurrency(stat.expenses)} icon={Receipt} tone="danger" />
        <StatCard label="Today's Profit" value={formatCurrency(stat.profit)} icon={TrendingUp} tone="success" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="rounded-2xl xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-[15px]">Sales Trend</CardTitle>
            <CardDescription>Last 14 days for {branch.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <SalesTrendChart data={trend} />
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
            <CardTitle className="text-[15px]">Branch Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-[13px]">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Manager</span>
              <span className="font-medium">{branch.manager}</span>
            </div>
            <div className="flex justify-between">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Phone className="h-3.5 w-3.5" /> Manager phone
              </span>
              <span className="font-mono">{branch.managerPhone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Opened on</span>
              <span className="font-medium">{formatDate(branch.openedOn)}</span>
            </div>
            <div className="flex justify-between">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Users className="h-3.5 w-3.5" /> Staff strength
              </span>
              <span className="font-medium">{employees.length} employees</span>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-[15px]">Team</CardTitle>
            <CardDescription>Employees at this branch</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {employees.map((e) => (
                <li key={e.id} className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-foreground">{e.name}</span>
                  <span className="text-muted-foreground">{e.role}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
