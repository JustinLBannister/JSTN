"use client";

import { usePathname } from "next/navigation";

// The address that was not found, shown in the 404 strip.
export default function RequestedPath() {
  return <>{usePathname()}</>;
}
