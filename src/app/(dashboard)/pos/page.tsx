"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES, PRODUCTS, productsByCategory } from "@/lib/data/products";
import type { OrderItem, PaymentMode, Product } from "@/lib/types";
import { PageHeader } from "@/components/shared/page-header";
import { CategoryRail } from "@/components/pos/category-rail";
import { ProductGrid } from "@/components/pos/product-grid";
import { OrderPanel, type OrderTotals } from "@/components/pos/order-panel";
import { InvoiceDialog } from "@/components/pos/invoice-dialog";
import { Input } from "@/components/ui/input";

let invoiceCounter = 1042;

export default function PosPage() {
  const [category, setCategory] = React.useState("All");
  const [search, setSearch] = React.useState("");
  const [cart, setCart] = React.useState<Record<string, number>>({});
  const [discountPct, setDiscountPct] = React.useState(0);
  const [paymentMode, setPaymentMode] = React.useState<PaymentMode>("cash");
  const [invoiceOpen, setInvoiceOpen] = React.useState(false);
  const [invoiceNo, setInvoiceNo] = React.useState("");

  const base = category === "All" ? PRODUCTS : productsByCategory(category);
  const products = base.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  const items: OrderItem[] = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([productId, qty]) => ({ product: PRODUCTS.find((p) => p.id === productId)!, qty }));

  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const discountAmount = Math.round((subtotal * discountPct) / 100);
  const taxable = subtotal - discountAmount;
  const gst = Math.round(taxable * 0.05);
  const grandTotal = taxable + gst;
  const totals: OrderTotals = { subtotal, discountAmount, taxable, gst, grandTotal };

  function addToCart(p: Product) {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }));
  }

  function changeQty(productId: string, delta: number) {
    setCart((c) => {
      const next = Math.max(0, (c[productId] ?? 0) + delta);
      return { ...c, [productId]: next };
    });
  }

  function resetOrder() {
    setCart({});
    setDiscountPct(0);
    setPaymentMode("cash");
  }

  function handlePrint() {
    toast.success("Bill sent to printer");
  }

  function handleGenerateInvoice() {
    invoiceCounter += 1;
    setInvoiceNo(`INV-2026-${invoiceCounter}`);
    setInvoiceOpen(true);
  }

  return (
    <div className="flex h-[calc(100dvh-8rem)] flex-col">
      <PageHeader title="Billing (POS)" description="Fast point-of-sale billing for walk-in orders." className="mb-4" />

      <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
        <CategoryRail categories={[...CATEGORIES]} active={category} onSelect={setCategory} />

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search menu items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 rounded-xl pl-9"
            />
          </div>
          <div className="flex-1 overflow-y-auto pr-1">
            <ProductGrid products={products} quantities={cart} onAdd={addToCart} />
          </div>
        </div>

        <div className="lg:w-[360px] lg:shrink-0">
          <OrderPanel
            items={items}
            onQtyChange={changeQty}
            discountPct={discountPct}
            onDiscountChange={setDiscountPct}
            paymentMode={paymentMode}
            onPaymentModeChange={setPaymentMode}
            totals={totals}
            onPrint={handlePrint}
            onGenerateInvoice={handleGenerateInvoice}
          />
        </div>
      </div>

      <InvoiceDialog
        open={invoiceOpen}
        onOpenChange={setInvoiceOpen}
        items={items}
        totals={totals}
        paymentMode={paymentMode}
        invoiceNo={invoiceNo}
        onNewOrder={() => {
          setInvoiceOpen(false);
          resetOrder();
        }}
      />
    </div>
  );
}
