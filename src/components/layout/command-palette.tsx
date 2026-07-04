"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Building2, Crown, Plus, Search } from "lucide-react";
import { NAV_ITEMS } from "@/lib/nav";
import { useBranch } from "@/lib/context/branch-context";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { branches, setBranch } = useBranch();

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="h-9 w-full max-w-72 justify-start gap-2 rounded-xl border-border bg-background text-[13px] font-normal text-muted-foreground shadow-none sm:flex hidden"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search or jump to...</span>
        <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
          ⌘K
        </kbd>
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setOpen(true)}
        className="h-9 w-9 rounded-xl border-border sm:hidden"
      >
        <Search className="h-4 w-4" />
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Command palette" description="Search pages, branches, and quick actions">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Quick actions">
            <CommandItem onSelect={() => go("/expenses?quickAdd=1")}>
              <Plus className="h-4 w-4" />
              Add Expense
            </CommandItem>
            <CommandItem onSelect={() => go("/pos")}>
              <Plus className="h-4 w-4" />
              New Bill (POS)
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Navigate">
            {NAV_ITEMS.map((item) => (
              <CommandItem key={item.href} onSelect={() => go(item.href)}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Switch branch">
            <CommandItem onSelect={() => { setBranch("all"); setOpen(false); }}>
              <Crown className="h-4 w-4" />
              All Branches (Owner view)
            </CommandItem>
            {branches.map((b) => (
              <CommandItem key={b.id} onSelect={() => { setBranch(b.id); setOpen(false); }}>
                <Building2 className="h-4 w-4" />
                {b.name}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
