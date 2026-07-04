"use client";

import { Minus, Plus, Receipt, ShoppingBag, Trash2 } from "lucide-react";
import type { OrderItem, PaymentMode } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/shared/empty-state";

const PAYMENT_OPTIONS: { mode: PaymentMode; label: string }[] = [
  { mode: "cash", label: "Cash" },
  { mode: "upi", label: "UPI" },
  { mode: "phonepe", label: "PhonePe" },
  { mode: "card", label: "Card" },
];

export interface OrderTotals {
  subtotal: number;
  discountAmount: number;
  taxable: number;
  gst: number;
  grandTotal: number;
}

export function OrderPanel({
  items,
  onQtyChange,
  discountPct,
  onDiscountChange,
  paymentMode,
  onPaymentModeChange,
  totals,
  onPrint,
  onGenerateInvoice,
}: {
  items: OrderItem[];
  onQtyChange: (productId: string, delta: number) => void;
  discountPct: number;
  onDiscountChange: (v: number) => void;
  paymentMode: PaymentMode;
  onPaymentModeChange: (m: PaymentMode) => void;
  totals: OrderTotals;
  onPrint: () => void;
  onGenerateInvoice: () => void;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3.5">
        <ShoppingBag className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-[14px] font-semibold">Current Order</h2>
        <span className="ml-auto text-xs text-muted-foreground">{items.length} items</span>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3">
        {items.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Cart is empty"
            description="Tap a product to add it to the order."
            className="border-none py-10"
          />
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.product.id} className="flex items-center gap-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-foreground">{item.product.name}</p>
                  <p className="font-mono text-[11.5px] text-muted-foreground">
                    {formatCurrency(item.product.price)} × {item.qty}
                  </p>
                </div>
                <div className="flex items-center gap-1 rounded-lg border border-border">
                  <button
                    onClick={() => onQtyChange(item.product.id, -1)}
                    className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground"
                  >
                    {item.qty === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
                  </button>
                  <span className="w-5 text-center font-mono text-[13px]">{item.qty}</span>
                  <button
                    onClick={() => onQtyChange(item.product.id, 1)}
                    className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="w-16 shrink-0 text-right font-mono text-[13px] font-medium">
                  {formatCurrency(item.product.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="border-t border-border px-4 py-3.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="discount" className="text-[12.5px] text-muted-foreground">
            Discount %
          </Label>
          <Input
            id="discount"
            type="number"
            min={0}
            max={100}
            value={discountPct}
            onChange={(e) => onDiscountChange(Math.max(0, Math.min(100, Number(e.target.value))))}
            className="h-8 w-20 text-right font-mono"
          />
        </div>

        <div className="mt-3 space-y-1.5 text-[13px]">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span className="font-mono">{formatCurrency(totals.subtotal)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Discount</span>
            <span className="font-mono text-danger">-{formatCurrency(totals.discountAmount)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>GST (5%)</span>
            <span className="font-mono">{formatCurrency(totals.gst)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between text-[15px] font-semibold text-foreground">
            <span>Grand Total</span>
            <span className="font-mono">{formatCurrency(totals.grandTotal)}</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {PAYMENT_OPTIONS.map((opt) => (
            <button
              key={opt.mode}
              onClick={() => onPaymentModeChange(opt.mode)}
              className={cn(
                "rounded-lg border px-1 py-2 text-[11.5px] font-medium transition-colors",
                paymentMode === opt.mode
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:bg-muted"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button variant="outline" className="rounded-xl" disabled={items.length === 0} onClick={onPrint}>
            Print Bill
          </Button>
          <Button className="gap-1.5 rounded-xl" disabled={items.length === 0} onClick={onGenerateInvoice}>
            <Receipt className="h-4 w-4" />
            Generate Invoice
          </Button>
        </div>
      </div>
    </div>
  );
}
