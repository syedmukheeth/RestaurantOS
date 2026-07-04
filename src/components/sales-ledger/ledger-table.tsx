"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { LedgerEntry } from "@/lib/types";
import { branchById } from "@/lib/data/branches";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DataTable } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

export function LedgerTable({ data, showBranch }: { data: LedgerEntry[]; showBranch: boolean }) {
  const columns: ColumnDef<LedgerEntry>[] = [
    { accessorKey: "date", header: "Date", cell: ({ row }) => formatDate(row.original.date) },
    ...(showBranch
      ? [
          {
            accessorKey: "branchId",
            header: "Branch",
            cell: ({ row }: { row: { original: LedgerEntry } }) => branchById(row.original.branchId).name,
          } as ColumnDef<LedgerEntry>,
        ]
      : []),
    { accessorKey: "description", header: "Description" },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => (
        <Badge className={row.original.type === "credit" ? "bg-success/10 text-success" : "bg-danger/10 text-danger"}>
          {row.original.type === "credit" ? "Credit" : "Debit"}
        </Badge>
      ),
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ row }) => (
        <span className={`font-mono font-medium ${row.original.type === "credit" ? "text-success" : "text-danger"}`}>
          {row.original.type === "credit" ? "+" : "-"}
          {formatCurrency(row.original.amount)}
        </span>
      ),
    },
    {
      accessorKey: "balance",
      header: "Balance",
      cell: ({ row }) => <span className="font-mono">{formatCurrency(row.original.balance)}</span>,
    },
  ];

  return <DataTable columns={columns} data={data} emptyTitle="No ledger entries" emptyDescription="Nothing recorded for this branch yet." />;
}
