"use client";

import { FileDown, Printer } from "lucide-react";
import { toast } from "sonner";
import type { DayPoint } from "@/lib/types";
import { Button } from "@/components/ui/button";

function toCsv(data: DayPoint[]) {
  const header = "Date,Label,Sales,Expenses,Profit";
  const rows = data.map((d) => `${d.date},${d.label},${d.sales},${d.expenses},${d.profit}`);
  return [header, ...rows].join("\n");
}

export function ExportButtons({ data, filename }: { data: DayPoint[]; filename: string }) {
  function exportExcel() {
    const csv = toCsv(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Report exported", { description: `${filename}.csv downloaded` });
  }

  function exportPdf() {
    toast.info("Opening print dialog", { description: "Choose \"Save as PDF\" as the destination." });
    setTimeout(() => window.print(), 300);
  }

  return (
    <div className="flex gap-2">
      <Button variant="outline" className="gap-1.5 rounded-xl" onClick={exportPdf}>
        <Printer className="h-4 w-4" />
        Download PDF
      </Button>
      <Button className="gap-1.5 rounded-xl" onClick={exportExcel}>
        <FileDown className="h-4 w-4" />
        Export Excel
      </Button>
    </div>
  );
}
