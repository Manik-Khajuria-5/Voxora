"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { authClient } from "@/lib/auth-client";

export function SessionKeeper() {
  const pathname = usePathname();
  const checkedPath = useRef<string | null>(null);

  useEffect(() => {
    if (checkedPath.current === pathname) return;
    checkedPath.current = pathname;
    void authClient.getSession();
  }, [pathname]);

  return null;
}
