import type { BranchFilter, Employee, EmployeeRole } from "@/lib/types";
import { BRANCH_IDS } from "@/lib/data/branches";
import { createRng, randInt, pick } from "@/lib/data/seed";

const FIRST_NAMES = ["Ravi", "Anitha", "Suresh", "Fatima", "Manoj", "Lakshmi", "Kiran", "Deepa", "Vijay", "Sunitha", "Arjun", "Priya", "Naveen", "Meena", "Sandeep", "Divya"];
const LAST_NAMES = ["Kumar", "Reddy", "Naidu", "Sheikh", "Verma", "Devi", "Rao", "Singh", "Yadav", "Prasad"];

function generateEmployees(): Employee[] {
  const rng = createRng(555);
  const employees: Employee[] = [];
  let idx = 1;
  for (const branchId of BRANCH_IDS) {
    const roleSet: EmployeeRole[] = ["Manager", "Cashier", "Chef", "Waiter", "Waiter", "Delivery Staff"];
    roleSet.forEach((role) => {
      const name = `${pick(rng, FIRST_NAMES)} ${pick(rng, LAST_NAMES)}`;
      const salaryBase: Record<EmployeeRole, [number, number]> = {
        Manager: [38000, 52000],
        Cashier: [16000, 22000],
        Chef: [24000, 34000],
        Waiter: [13000, 17000],
        "Delivery Staff": [12000, 16000],
      };
      const [min, max] = salaryBase[role];
      const statusRoll = rng();
      employees.push({
        id: `EMP-${String(idx).padStart(3, "0")}`,
        name,
        role,
        branchId,
        phone: `+91 9${randInt(rng, 100000000, 999999999)}`,
        salary: randInt(rng, min, max),
        status: statusRoll > 0.9 ? "on-leave" : statusRoll > 0.85 ? "inactive" : "active",
        attendancePct: randInt(rng, 78, 100),
        joinedOn: `202${randInt(rng, 1, 5)}-${String(randInt(rng, 1, 12)).padStart(2, "0")}-${String(randInt(rng, 1, 28)).padStart(2, "0")}`,
      });
      idx++;
    });
  }
  return employees;
}

export const EMPLOYEES: Employee[] = generateEmployees();

export function getEmployees(filter: BranchFilter) {
  if (filter === "all") return EMPLOYEES;
  return EMPLOYEES.filter((e) => e.branchId === filter);
}

export function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}
