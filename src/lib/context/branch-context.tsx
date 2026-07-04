"use client";

import * as React from "react";
import type { BranchFilter } from "@/lib/types";
import { BRANCHES } from "@/lib/data/branches";

interface BranchContextValue {
  branch: BranchFilter;
  setBranch: (b: BranchFilter) => void;
  branches: typeof BRANCHES;
  isAll: boolean;
}

const BranchContext = React.createContext<BranchContextValue | null>(null);

const STORAGE_KEY = "restaurantos.branch";

export function BranchProvider({ children }: { children: React.ReactNode }) {
  const [branch, setBranchState] = React.useState<BranchFilter>("all");

  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as BranchFilter | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating from localStorage, an external system
    if (stored) setBranchState(stored);
  }, []);

  const setBranch = React.useCallback((b: BranchFilter) => {
    setBranchState(b);
    window.localStorage.setItem(STORAGE_KEY, b);
  }, []);

  const value = React.useMemo(
    () => ({ branch, setBranch, branches: BRANCHES, isAll: branch === "all" }),
    [branch, setBranch]
  );

  return <BranchContext.Provider value={value}>{children}</BranchContext.Provider>;
}

export function useBranch() {
  const ctx = React.useContext(BranchContext);
  if (!ctx) throw new Error("useBranch must be used within BranchProvider");
  return ctx;
}
