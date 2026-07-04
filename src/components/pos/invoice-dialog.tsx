"use client";

import { CheckCircle2 } from "lucide-react";
import type { OrderItem, PaymentMode } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { OrderTotals } from "@/components/pos/order-panel";

const PAYMENT_LABEL: Record<PaymentMode, string> = {
  cash: "Cash",
  upi: "UPI",
  phonepe: "PhonePe",
  card: "Card",
};

export function InvoiceDialog({
  open,
  onOpenChange,
  items,
  totals,
  paymentMode,
  invoiceNo,
  onNewOrder,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  items: OrderItem[];
  totals: OrderTotals;
  paymentMode: PaymentMode;
  invoiceNo: string;
  onNewOrder: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-2xl p-0">
        <div className="flex flex-col items-center gap-1.5 border-b border-border px-6 py-6 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-success/10 text-success">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <DialogHeader className="items-center">
            <DialogTitle className="text-[16px]">Invoice Generated</DialogTitle>
            <DialogDescription className="font-mono text-[12px]">{invoiceNo}</DialogDescription>
          </DialogHeader>
        </div>

        <div className="max-h-64 overflow-y-auto px-6 py-4">
          <ul className="space-y-2 text-[13px]">
            {items.map((item) => (
              <li key={item.product.id} className="flex justify-between">
                <span className="text-muted-foreground">
                  {item.product.name} × {item.qty}
                </span>
                <span className="font-mono">{formatCurrency(item.product.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <Separator className="my-3" />
          <div className="space-y-1 text-[13px]">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="font-mono">{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Discount</span>
              <span className="font-mono">-{formatCurrency(totals.discountAmount)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>GST (5%)</span>
              <span className="font-mono">{formatCurrency(totals.gst)}</span>
            </div>
            <div className="flex justify-between font-semibold text-foreground">
              <span>Grand Total</span>
              <span className="font-mono">{formatCurrency(totals.grandTotal)}</span>
            </div>
            <div className="flex justify-between pt-1 text-muted-foreground">
              <span>Payment mode</span>
              <span>{PAYMENT_LABEL[paymentMode]}</span>
            </div>
          </div>
        </div>

        <DialogFooter className="border-t border-border px-6 py-4">
          <Button variant="outline" className="flex-1 rounded-xl" onClick={() => window.print()}>
            Print
          </Button>
          <Button className="flex-1 rounded-xl" onClick={onNewOrder}>
            New Order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
