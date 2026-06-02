import { NextResponse } from "next/server";
import {
  isTokenExpiredApiError,
  tokenExpiredResponse,
} from "@/lib/token-expired";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const cookieHeader = request.headers.get("cookie") || "";
    const accessToken = (() => {
      const match = cookieHeader.match(/(?:^|;\s*)accessToken=([^;]+)/);
      return match ? decodeURIComponent(match[1]) : undefined;
    })();
    const resultResponse = await fetch(
      process.env.DATA_API + "/fetchDashboard",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: accessToken
            ? `accessToken=${encodeURIComponent(accessToken)}`
            : "",
        },
        body: JSON.stringify(payload),
      },
    );
    const data = await resultResponse.json();

    if (isTokenExpiredApiError(data)) {
      return tokenExpiredResponse();
    }

    if (!resultResponse.ok) {
      return NextResponse.json(
        {
          error:
            data?.error || "Failed to fetch dashboard data via external API",
        },
        { status: resultResponse.status },
      );
    }

    const response = NextResponse.json(data, { status: resultResponse.status });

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
