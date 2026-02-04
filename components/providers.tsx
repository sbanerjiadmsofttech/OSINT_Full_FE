"use client";

import { SessionProvider } from "next-auth/react";
import { TooltipProvider } from "./ui/tooltip";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <NextThemesProvider
        attribute="class" // gives you <html class="dark"> for Tailwind
        defaultTheme="system" // first visit follows OS setting
        enableSystem
        disableTransitionOnChange
      >
        <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
      </NextThemesProvider>
    </SessionProvider>
  );
}
