import type { BranchFilter, BranchId, LedgerEntry } from "@/lib/types";
import { BRANCH_IDS } from "@/lib/data/branches";
import { createRng, isoDate, last, randInt, round2 } from "@/lib/data/seed";

const CREDIT_DESCRIPTIONS = ["POS sales settlement", "Swiggy payout", "Zomato payout", "UPI collections"];
const DEBIT_DESCRIPTIONS = ["Supplier payment", "Staff salary", "Rent", "Electricity bill", "Maintenance"];

function generateLedger(branchId: BranchId, seed: number): LedgerEntry[] {
  const rng = createRng(seed);
  let balance = randInt(rng, 40000, 90000);
  const entries: LedgerEntry[] = [];
  let id = 1;
  for (const day of last(20)) {
    const creditCount = randInt(rng, 1, 3);
    for (let i = 0; i < creditCount; i++) {
      const amount = randInt(rng, 8000, 26000);
      balance = round2(balance + amount);
      entries.push({
        id: `${branchId}-led-${id++}`,
        branchId,
        date: isoDate(day),
        type: "credit",
        description: CREDIT_DESCRIPTIONS[randInt(rng, 0, CREDIT_DESCRIPTIONS.length - 1)],
        amount,
        balance,
      });
    }
    const debitCount = randInt(rng, 0, 2);
    for (let i = 0; i < debitCount; i++) {
      const amount = randInt(rng, 2000, 15000);
      balance = round2(balance - amount);
      entries.push({
        id: `${branchId}-led-${id++}`,
        branchId,
        date: isoDate(day),
        type: "debit",
        description: DEBIT_DESCRIPTIONS[randInt(rng, 0, DEBIT_DESCRIPTIONS.length - 1)],
        amount,
        balance,
      });
    }
  }
  return entries;
}

export const LEDGER: Record<BranchId, LedgerEntry[]> = {
  b1: generateLedger("b1", 401),
  b2: generateLedger("b2", 402),
  b3: generateLedger("b3", 403),
  b4: generateLedger("b4", 404),
};

export function getLedger(filter: BranchFilter) {
  if (filter === "all") return BRANCH_IDS.flatMap((id) => LEDGER[id]).sort((a, b) => a.date.localeCompare(b.date));
  return LEDGER[filter];
}

export function getLedgerSummary(filter: BranchFilter) {
  const entries = getLedger(filter);
  const opening = entries.length ? round2(entries[0].balance - (entries[0].type === "credit" ? entries[0].amount : -entries[0].amount)) : 0;
  const closing = entries.length ? entries[entries.length - 1].balance : 0;
  const credits = entries.filter((e) => e.type === "credit").reduce((s, e) => s + e.amount, 0);
  const debits = entries.filter((e) => e.type === "debit").reduce((s, e) => s + e.amount, 0);
  return { opening, closing, credits: round2(credits), debits: round2(debits) };
}
