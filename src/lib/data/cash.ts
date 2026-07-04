import type { BranchId, CashMovement, CashRegisterSummary } from "@/lib/types";
import { BRANCH_IDS } from "@/lib/data/branches";
import { createRng, randInt, round2 } from "@/lib/data/seed";

function generateSummary(branchId: BranchId, seed: number): CashRegisterSummary {
  const rng = createRng(seed);
  const opening = randInt(rng, 4000, 9000);
  const cashSales = randInt(rng, 14000, 32000);
  const cashExpenses = randInt(rng, 2000, 8000);
  const withdrawals = randInt(rng, 1000, 6000);
  const closing = opening + cashSales - cashExpenses - withdrawals;

  const movements: CashMovement[] = [
    { id: `${branchId}-cm-1`, branchId, time: "09:00 AM", type: "opening", amount: opening, note: "Opening float" },
  ];
  const expenseNotes = ["Vegetable purchase", "LPG refill", "Milk delivery", "Ice delivery"];
  const saleSlots = ["11:30 AM", "01:15 PM", "03:00 PM", "06:30 PM", "08:45 PM"];
  let remainingSales = cashSales;
  let remainingExpenses = cashExpenses;
  saleSlots.forEach((time, i) => {
    const chunk = i === saleSlots.length - 1 ? remainingSales : round2(cashSales * randInt(rng, 12, 28) / 100);
    remainingSales -= chunk;
    movements.push({ id: `${branchId}-cm-sale-${i}`, branchId, time, type: "cash_sale", amount: Math.max(chunk, 0), note: "POS cash settlement" });
    if (i < 2) {
      const exp = i === 1 ? remainingExpenses : round2(cashExpenses * randInt(rng, 30, 50) / 100);
      remainingExpenses -= exp;
      movements.push({ id: `${branchId}-cm-exp-${i}`, branchId, time, type: "expense", amount: Math.max(exp, 0), note: expenseNotes[randInt(rng, 0, expenseNotes.length - 1)] });
    }
  });
  movements.push({ id: `${branchId}-cm-wd`, branchId, time: "09:30 PM", type: "withdrawal", amount: withdrawals, note: "Owner withdrawal to bank" });
  movements.push({ id: `${branchId}-cm-close`, branchId, time: "10:30 PM", type: "closing", amount: closing, note: "Closing balance" });

  return { branchId, opening, cashSales, cashExpenses, withdrawals, closing, movements };
}

export const CASH_SUMMARIES: Record<BranchId, CashRegisterSummary> = {
  b1: generateSummary("b1", 301),
  b2: generateSummary("b2", 302),
  b3: generateSummary("b3", 303),
  b4: generateSummary("b4", 304),
};

export function getCashSummary(branchId: BranchId) {
  return CASH_SUMMARIES[branchId];
}

export function getCashSummaryAll(): CashRegisterSummary {
  const all = BRANCH_IDS.map((id) => CASH_SUMMARIES[id]);
  return {
    branchId: "b1",
    opening: all.reduce((s, c) => s + c.opening, 0),
    cashSales: all.reduce((s, c) => s + c.cashSales, 0),
    cashExpenses: all.reduce((s, c) => s + c.cashExpenses, 0),
    withdrawals: all.reduce((s, c) => s + c.withdrawals, 0),
    closing: all.reduce((s, c) => s + c.closing, 0),
    movements: all.flatMap((c) => c.movements).sort((a, b) => a.time.localeCompare(b.time)),
  };
}
