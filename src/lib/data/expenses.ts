import type { BranchFilter, Expense, PaymentMode } from "@/lib/types";
import { BRANCH_IDS } from "@/lib/data/branches";
import { createRng, isoDate, last, pick, randInt, round2 } from "@/lib/data/seed";

const ITEMS: { category: string; item: string; unit: string; priceRange: [number, number] }[] = [
  { category: "Meat", item: "Chicken", unit: "kg", priceRange: [180, 220] },
  { category: "Meat", item: "Mutton", unit: "kg", priceRange: [650, 780] },
  { category: "Meat", item: "Fish", unit: "kg", priceRange: [280, 360] },
  { category: "Dairy", item: "Eggs", unit: "tray", priceRange: [150, 190] },
  { category: "Dairy", item: "Milk", unit: "litre", priceRange: [56, 64] },
  { category: "Grocery", item: "Rice", unit: "kg", priceRange: [48, 62] },
  { category: "Grocery", item: "Oil", unit: "litre", priceRange: [140, 175] },
  { category: "Produce", item: "Vegetables", unit: "kg", priceRange: [30, 70] },
  { category: "Utilities", item: "LPG Cylinder", unit: "unit", priceRange: [900, 1100] },
  { category: "Utilities", item: "Electricity", unit: "bill", priceRange: [4000, 9000] },
  { category: "Staff", item: "Staff Advance", unit: "payment", priceRange: [1000, 5000] },
  { category: "Maintenance", item: "Equipment Repair", unit: "service", priceRange: [500, 3500] },
];

const PAYMENT_MODES: PaymentMode[] = ["cash", "upi", "phonepe", "card"];
const STAFF = ["Ravi Kumar", "Anitha Reddy", "Suresh Naidu", "Fatima Sheikh", "Manoj Verma", "Lakshmi Devi"];

function generateExpenses(): Expense[] {
  const rng = createRng(777);
  const rows: Expense[] = [];
  let id = 1;
  for (const day of last(30)) {
    for (const branchId of BRANCH_IDS) {
      const count = randInt(rng, 1, 4);
      for (let i = 0; i < count; i++) {
        const spec = pick(rng, ITEMS);
        const qty = spec.unit === "kg" || spec.unit === "litre" ? randInt(rng, 2, 25) : 1;
        const price = randInt(rng, spec.priceRange[0], spec.priceRange[1]);
        rows.push({
          id: `EXP-${String(id).padStart(4, "0")}`,
          date: isoDate(day),
          branchId,
          category: spec.category,
          item: spec.item,
          qty,
          unit: spec.unit,
          price,
          amount: round2(qty * price),
          paymentMode: pick(rng, PAYMENT_MODES),
          createdBy: pick(rng, STAFF),
        });
        id++;
      }
    }
  }
  return rows.reverse();
}

export const EXPENSES: Expense[] = generateExpenses();
export const EXPENSE_CATEGORIES = Array.from(new Set(ITEMS.map((i) => i.category)));

export function getExpenses(filter: BranchFilter) {
  if (filter === "all") return EXPENSES;
  return EXPENSES.filter((e) => e.branchId === filter);
}
