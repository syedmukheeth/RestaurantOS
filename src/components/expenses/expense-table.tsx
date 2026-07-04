"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import type { Expense } from "@/lib/types";
import { branchById } from "@/lib/data/branches";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DataTable } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const PAYMENT_LABEL: Record<string, string> = { cash: "Cash", upi: "UPI", phonepe: "PhonePe", card: "Card" };

export function ExpenseTable({ data, showBranch }: { data: Expense[]; showBranch: boolean }) {
  const columns: ColumnDef<Expense>[] = [
    { accessorKey: "date", header: "Date", cell: ({ row }) => formatDate(row.original.date) },
    ...(showBranch
      ? [
          {
            accessorKey: "branchId",
            header: "Branch",
            cell: ({ row }: { row: { original: Expense } }) => branchById(row.original.branchId).name,
          } as ColumnDef<Expense>,
        ]
      : []),
    { accessorKey: "category", header: "Category" },
    { accessorKey: "item", header: "Item" },
    { accessorKey: "qty", header: "Qty" },
    { accessorKey: "unit", header: "Unit" },
    { accessorKey: "price", header: "Price", cell: ({ row }) => formatCurrency(row.original.price) },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ row }) => <span className="font-mono font-medium">{formatCurrency(row.original.amount)}</span>,
    },
    {
      accessorKey: "paymentMode",
      header: "Payment",
      cell: ({ row }) => <Badge variant="outline">{PAYMENT_LABEL[row.original.paymentMode]}</Badge>,
    },
    { accessorKey: "createdBy", header: "Created By" },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => toast.info(`Viewing ${row.original.id}`)}>
              View details
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={() => toast.success("Expense removed")}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={data}
      emptyTitle="No expenses recorded"
      emptyDescription="Try a different filter, or add your first expense for this period."
    />
  );
}
