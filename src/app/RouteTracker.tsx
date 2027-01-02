"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const STORAGE_KEY = "lastValidPage";

export default function RouteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || !pathname.startsWith("/")) return;
    sessionStorage.setItem(STORAGE_KEY, pathname);
  }, [pathname]);

  return null;
}
