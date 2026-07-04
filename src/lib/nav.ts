import {
  LayoutDashboard,
  ShoppingCart,
  Receipt,
  Wallet,
  BookOpenText,
  Users,
  FileBarChart2,
  Building2,
  History,
  Bell,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  shortcut?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, shortcut: "D" },
  { label: "Billing (POS)", href: "/pos", icon: ShoppingCart, shortcut: "P" },
  { label: "Expenses", href: "/expenses", icon: Receipt, shortcut: "E" },
  { label: "Cash Register", href: "/cash-register", icon: Wallet, shortcut: "C" },
  { label: "Sales Ledger", href: "/sales-ledger", icon: BookOpenText, shortcut: "L" },
  { label: "Employees", href: "/employees", icon: Users, shortcut: "M" },
  { label: "Reports", href: "/reports", icon: FileBarChart2, shortcut: "R" },
  { label: "Branches", href: "/branches", icon: Building2, shortcut: "B" },
  { label: "Audit Logs", href: "/audit-logs", icon: History, shortcut: "A" },
  { label: "Notifications", href: "/notifications", icon: Bell, shortcut: "N" },
  { label: "Settings", href: "/settings", icon: Settings, shortcut: "S" },
];
