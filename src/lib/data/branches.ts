import type { Branch, BranchId } from "@/lib/types";

export const BRANCHES: Branch[] = [
  {
    id: "b1",
    name: "Shapur",
    city: "Hyderabad",
    area: "Shapur, Nizamabad Rd",
    manager: "Ravi Kumar",
    managerPhone: "+91 98765 10001",
    status: "online",
    openedOn: "2021-03-14",
  },
  {
    id: "b2",
    name: "Kukatpally",
    city: "Hyderabad",
    area: "KPHB Colony",
    manager: "Anitha Reddy",
    managerPhone: "+91 98765 10002",
    status: "online",
    openedOn: "2022-01-09",
  },
  {
    id: "b3",
    name: "Gachibowli",
    city: "Hyderabad",
    area: "Financial District",
    manager: "Suresh Naidu",
    managerPhone: "+91 98765 10003",
    status: "online",
    openedOn: "2022-11-20",
  },
  {
    id: "b4",
    name: "Secunderabad",
    city: "Hyderabad",
    area: "SP Road",
    manager: "Fatima Sheikh",
    managerPhone: "+91 98765 10004",
    status: "online",
    openedOn: "2023-06-02",
  },
];

export const BRANCH_IDS: BranchId[] = ["b1", "b2", "b3", "b4"];

export function branchById(id: BranchId) {
  return BRANCHES.find((b) => b.id === id)!;
}
