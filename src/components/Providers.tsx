"use client";

import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";
import { CloudDataProvider } from "@/lib/cloud-store";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <CloudDataProvider>{children}</CloudDataProvider>
    </SessionProvider>
  );
}
