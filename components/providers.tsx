"use client";

import { useEffect } from "react";
import { SessionProvider, signOut, useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { TooltipProvider } from "./ui/tooltip";
import { ThemeProvider as NextThemesProvider } from "next-themes";

function SessionExpiryGuard({ children }: { children: React.ReactNode }) {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const isAuthPage =
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/forgot-password" ||
    pathname?.startsWith("/reset-password");

  useEffect(() => {
    if (isAuthPage) return;

    async function validateSession() {
      try {
        const refreshedSession = await update();

        if (!refreshedSession || (refreshedSession as any)?.error === "SessionExpired") {
          await signOut({ redirect: false });
          router.replace("/login?error=SessionExpired");
        }
      } catch {
        await signOut({ redirect: false });
        router.replace("/login?error=SessionExpired");
      }
    }

    window.addEventListener("online", validateSession);
    window.addEventListener("focus", validateSession);

    return () => {
      window.removeEventListener("online", validateSession);
      window.removeEventListener("focus", validateSession);
    };
  }, [update, router, isAuthPage]);

  useEffect(() => {
    if (isAuthPage) return;
    if (status !== "authenticated") return;

    if ((session as any)?.error === "SessionExpired") {
      signOut({ redirect: false }).then(() => {
        router.replace("/login?error=SessionExpired");
      });
    }
  }, [status, session, router, isAuthPage]);

  return <>{children}</>;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider refetchOnWindowFocus={false} refetchWhenOffline={false}>
      <SessionExpiryGuard>
        <NextThemesProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
        </NextThemesProvider>
      </SessionExpiryGuard>
    </SessionProvider>
  );
}