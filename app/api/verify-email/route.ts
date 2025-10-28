import { NextResponse } from "next/server";
// import { encode } from "next-auth/jwt";
// import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    const AUTH_API =
      process.env.NODE_ENV === "development"
        ? "http://localhost:4000"
        : process.env.AUTH_API;

    if (!AUTH_API) {
      return NextResponse.json(
        { error: "AUTH_API is not configured in environment variables." },
        { status: 500 }
      );
    }
    const origin = request.headers.get("origin");
    if (!origin) {
      return NextResponse.json(
        { error: "Origin is not configured in request headers." },
        { status: 400 }
      );
    }

    // Get cookies from incoming request headers and send with outgoing fetch
    const cookieHeader = request.headers.get("cookie");
    const fetchHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      Origin: origin,
    };
    if (cookieHeader) {
      fetchHeaders["Cookie"] = cookieHeader;
    }

    const authResponse = await fetch(AUTH_API + "/verify-email", {
      method: "POST",
      headers: fetchHeaders,
      body: JSON.stringify(payload),
    });

    const data = await authResponse.json();

    if (!authResponse.ok) {
      return NextResponse.json(
        {
          error: data?.error || "Failed to register user via external API",
        },
        { status: authResponse.status }
      );
    }

    const setCookie = authResponse.headers.get("set-cookie");
    const response = NextResponse.json(data, { status: authResponse.status });

    if (setCookie) {
      // If the API returns multiple Set-Cookie headers, split and append each one
      const cookieHeaders = setCookie
        .split(",")
        .map((cookieStr) => cookieStr.trim());
      for (const cookie of cookieHeaders) {
        response.headers.append("Set-Cookie", cookie);
      }
    }

    return response;
  } catch (error: unknown) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}
