import { Phone } from "lucide-react";
import type { Employee } from "@/lib/types";
import { branchById } from "@/lib/data/branches";
import { initials } from "@/lib/data/employees";
import { formatCurrency, cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const STATUS_STYLE: Record<Employee["status"], string> = {
  active: "bg-success/10 text-success",
  "on-leave": "bg-warning/15 text-warning",
  inactive: "bg-muted text-muted-foreground",
};

const STATUS_LABEL: Record<Employee["status"], string> = {
  active: "Active",
  "on-leave": "On Leave",
  inactive: "Inactive",
};

export function EmployeeCard({ employee }: { employee: Employee }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-11 w-11">
            <AvatarFallback className="bg-primary text-primary-foreground text-[13px] font-medium">
              {initials(employee.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-[14px] font-medium leading-tight text-foreground">{employee.name}</p>
            <p className="text-[12px] text-muted-foreground">{employee.role}</p>
          </div>
        </div>
        <Badge className={cn("rounded-md font-normal", STATUS_STYLE[employee.status])}>
          {STATUS_LABEL[employee.status]}
        </Badge>
      </div>

      <div className="mt-4 space-y-2 text-[12.5px] text-muted-foreground">
        <div className="flex items-center justify-between">
          <span>Branch</span>
          <span className="font-medium text-foreground">{branchById(employee.branchId).name}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Phone className="h-3 w-3" /> Phone
          </span>
          <span className="font-mono text-foreground">{employee.phone}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Salary</span>
          <span className="font-mono font-medium text-foreground">{formatCurrency(employee.salary)}/mo</span>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-[11.5px] text-muted-foreground">
          <span>Attendance this month</span>
          <span className="font-medium text-foreground">{employee.attendancePct}%</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className={cn(
              "h-full rounded-full",
              employee.attendancePct >= 90 ? "bg-success" : employee.attendancePct >= 80 ? "bg-warning" : "bg-danger"
            )}
            style={{ width: `${employee.attendancePct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
