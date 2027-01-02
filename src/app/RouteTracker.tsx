"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function RouteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // save last valid page to session storage
    sessionStorage.setItem("lastValidPage", pathname);
  }, [pathname]);

  return null;
}