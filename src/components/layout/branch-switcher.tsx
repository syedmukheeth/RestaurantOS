"use client";

import * as React from "react";
import { Building2, Check, ChevronDown, Crown } from "lucide-react";
import { useBranch } from "@/lib/context/branch-context";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function BranchSwitcher() {
  const { branch, setBranch, branches, isAll } = useBranch();
  const current = branches.find((b) => b.id === branch);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-9 gap-2 rounded-xl border-border bg-background pl-2.5 pr-2 text-[13px] font-medium shadow-none"
        >
          <span
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-lg",
              isAll ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"
            )}
          >
            {isAll ? <Crown className="h-3.5 w-3.5" /> : <Building2 className="h-3.5 w-3.5" />}
          </span>
          <span className="max-w-[140px] truncate">
            {isAll ? "All Branches" : current?.name}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Owner view
        </DropdownMenuLabel>
        <DropdownMenuItem onSelect={() => setBranch("all")} className="gap-2">
          <Crown className="h-4 w-4 text-accent-foreground" />
          <span className="flex-1">All Branches</span>
          {isAll && <Check className="h-4 w-4" />}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Branches
        </DropdownMenuLabel>
        {branches.map((b) => (
          <DropdownMenuItem key={b.id} onSelect={() => setBranch(b.id)} className="gap-2">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                b.status === "online" ? "bg-success" : "bg-muted-foreground"
              )}
            />
            <div className="flex flex-1 flex-col">
              <span className="text-[13px] leading-tight">{b.name}</span>
              <span className="text-[11px] text-muted-foreground leading-tight">{b.area}</span>
            </div>
            {branch === b.id && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
