import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    const AUTH_URL =
      process.env.NODE_ENV === "development"
        ? "http://localhost:4000"
        : process.env.AUTH_URL;

    if (!AUTH_URL) {
      return NextResponse.json(
        { error: "AUTH_URL is not configured in environment variables." },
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

    const authResponse = await fetch(AUTH_URL + "/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: origin, // add here domain from where we are sending this
      },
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

    // Forward any set-cookie headers from the API response to the frontend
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
