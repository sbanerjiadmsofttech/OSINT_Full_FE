import { cookies } from "next/headers";
import { NextResponse } from "next/server";

/** Backend shape: { error: { error, code, status_code } } */
export function isTokenExpiredApiError(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;

  const root = data as Record<string, unknown>;
  const err = root.error;

  if (typeof err === "string") {
    return (
      err === "Access token expired" ||
      err === "TOKEN_EXPIRED" ||
      err === "SessionExpired"
    );
  }

  if (err && typeof err === "object") {
    const nested = err as Record<string, unknown>;
    return (
      nested.code === "TOKEN_EXPIRED" ||
      nested.error === "Access token expired" ||
      (nested.status_code === 401 && nested.code === "TOKEN_EXPIRED")
    );
  }

  return root.code === "TOKEN_EXPIRED";
}

const AUTH_COOKIE_NAMES = [
  "accessToken",
  "refreshToken",
  "next-auth.session-token",
  "__Secure-next-auth.session-token",
  "next-auth.csrf-token",
  "__Host-next-auth.csrf-token",
  "next-auth.callback-url",
  "__Secure-next-auth.callback-url",
] as const;

export function clearAuthCookies(): void {
  const cookieStore = cookies();
  for (const name of AUTH_COOKIE_NAMES) {
    cookieStore.delete(name);
  }
}

/** Clears auth cookies and returns a 401 the client treats as session expiry. */
export function tokenExpiredResponse(): NextResponse {
  clearAuthCookies();
  return NextResponse.json(
    {
      error: "SessionExpired",
      code: "TOKEN_EXPIRED",
      message: "Access token expired",
    },
    { status: 401 },
  );
}
