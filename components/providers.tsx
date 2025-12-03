"use client";

import { SessionProvider } from "next-auth/react";
import { TooltipProvider } from "./ui/tooltip";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
    </SessionProvider>
  );
}
