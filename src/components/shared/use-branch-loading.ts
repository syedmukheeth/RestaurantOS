"use client";

import * as React from "react";
import { useBranch } from "@/lib/context/branch-context";

export function useBranchLoading(ms = 420) {
  const { branch } = useBranch();
  const [loading, setLoading] = React.useState(false);
  const first = React.useRef(true);

  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setLoading(true);
    const t = setTimeout(() => setLoading(false), ms);
    return () => clearTimeout(t);
  }, [branch, ms]);

  return loading;
}
