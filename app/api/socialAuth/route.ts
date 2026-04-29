import { NextResponse } from "next/server";
import { encode } from "next-auth/jwt";
import { cookies } from "next/headers";
import { setBrowserCookie } from "@/lib/set_cookie";

export async function POST(request: Request) {
  try {
    const AUTH_API = process.env.AUTH_API || "http://localhost:4000";
    const payload = await request.json();
    if (!AUTH_API) {
      return NextResponse.json(
        { error: "AUTH_API is not configured in environment variables." },
        { status: 500 },
      );
    }
    const origin = request.headers.get("origin");
    if (!origin) {
      return NextResponse.json(
        { error: "Origin is not configured in request headers." },
        { status: 400 },
      );
    }
    const authResponse = await fetch(AUTH_API + "/social-auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: origin, // add here domain from where we are sending this
      },
      body: JSON.stringify(payload),
      credentials: "include",
    });
    const data = await authResponse.json();
    if (!authResponse.ok) {
      return NextResponse.json(
        {
          error: data?.error || "Failed to register user via external API",
        },
        { status: authResponse.status },
      );
    }

    const setCookie = authResponse.headers.get("set-cookie");
    if (setCookie) {
      setBrowserCookie(setCookie);
    }
    const response = NextResponse.json(data, { status: authResponse.status });
    return response;
  } catch (error: unknown) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 },
    );
  }
}
