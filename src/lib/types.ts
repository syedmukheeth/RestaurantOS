export type BranchId = "b1" | "b2" | "b3" | "b4";
export type BranchFilter = BranchId | "all";

export type PaymentMode = "cash" | "upi" | "phonepe" | "card";

export interface Branch {
  id: BranchId;
  name: string;
  city: string;
  area: string;
  manager: string;
  managerPhone: string;
  status: "online" | "offline";
  openedOn: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
}

export interface OrderItem {
  product: Product;
  qty: number;
}

export interface Expense {
  id: string;
  date: string;
  branchId: BranchId;
  category: string;
  item: string;
  qty: number;
  unit: string;
  price: number;
  amount: number;
  paymentMode: PaymentMode;
  createdBy: string;
  notes?: string;
}

export type CashMovementType =
  | "opening"
  | "cash_sale"
  | "expense"
  | "withdrawal"
  | "closing";

export interface CashMovement {
  id: string;
  branchId: BranchId;
  time: string;
  type: CashMovementType;
  amount: number;
  note: string;
}

export interface CashRegisterSummary {
  branchId: BranchId;
  opening: number;
  cashSales: number;
  cashExpenses: number;
  withdrawals: number;
  closing: number;
  movements: CashMovement[];
}

export interface LedgerEntry {
  id: string;
  branchId: BranchId;
  date: string;
  type: "credit" | "debit";
  description: string;
  amount: number;
  balance: number;
}

export type EmployeeRole =
  | "Manager"
  | "Cashier"
  | "Chef"
  | "Waiter"
  | "Delivery Staff";

export interface Employee {
  id: string;
  name: string;
  role: EmployeeRole;
  branchId: BranchId;
  phone: string;
  salary: number;
  status: "active" | "on-leave" | "inactive";
  attendancePct: number;
  joinedOn: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  field?: string;
  before?: string;
  after?: string;
  branchId: BranchId;
  ip: string;
  device: string;
  location: string;
}

export type NotificationCategory = "system" | "branch" | "finance";

export interface AppNotification {
  id: string;
  timestamp: string;
  title: string;
  message: string;
  category: NotificationCategory;
  read: boolean;
}

export interface DayPoint {
  date: string;
  label: string;
  sales: number;
  expenses: number;
  profit: number;
}

export interface TopItem {
  name: string;
  qty: number;
  revenue: number;
}

export interface PaymentMix {
  mode: PaymentMode;
  label: string;
  value: number;
}

export interface ActivityItem {
  id: string;
  time: string;
  actor: string;
  action: string;
  branchId: BranchId;
}
