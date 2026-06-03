// middleware.ts
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default withAuth(
  function middleware(req: NextRequest) {
    const token = (req as any).nextauth.token as {
      isVerified?: boolean;
      backendExp?: number;
    } | null;

    const now = Math.floor(Date.now() / 1000);

    // Respect backend expiry we set on the token
    if (token?.backendExp && token.backendExp <= now) {
      const res = NextResponse.redirect(
        new URL("/login?error=SessionExpired", req.url),
      );

      res.cookies.set("next-auth.session-token", "", { maxAge: 0, path: "/" });
      res.cookies.set("__Secure-next-auth.session-token", "", {
        maxAge: 0,
        path: "/",
      });
      res.cookies.set("accessToken", "", { maxAge: 0, path: "/" });
      res.cookies.set("refreshToken", "", { maxAge: 0, path: "/" });

      return res;
    }

    // Unverified users -> verify page (avoid loop)
    const pathname = req.nextUrl.pathname;
    if (
      token &&
      token.isVerified === false &&
      !pathname.startsWith("/verify-email")
    ) {
      return NextResponse.redirect(new URL("/verify-email", req.url));
    }

    const res = NextResponse.next();
    res.headers.set("x-pathname", pathname);
    return res;
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        if (!token) return false;
        const backendExp = (token as any).backendExp;
        if (typeof backendExp === "number") {
          const now = Math.floor(Date.now() / 1000);
          if (backendExp <= now) return false;
        }
        return true;
      },
    },
  },
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/search/:path*",
    "/scanning/:path*",
    "/weekly-report",
    "/report",
  ],
};
