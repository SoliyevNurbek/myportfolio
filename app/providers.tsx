"use client";

import type { ReactNode } from "react";

import { SiteProvider } from "@/components/providers/site-provider";

export function Providers({ children }: { children: ReactNode }) {
  return <SiteProvider>{children}</SiteProvider>;
}
