import { NextResponse } from "next/server";
import {
  isTokenExpiredApiError,
  tokenExpiredResponse,
} from "@/lib/token-expired";

export async function GET(request: Request) {
  try {
    const cookieHeader = request.headers.get("cookie") || "";
    const accessToken = (() => {
      const match = cookieHeader.match(/(?:^|;\s*)accessToken=([^;]+)/);
      return match ? decodeURIComponent(match[1]) : undefined;
    })();

    const resultResponse = await fetch(
      process.env.DATA_API + "/getScheduledScans",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Cookie: accessToken
            ? `accessToken=${encodeURIComponent(accessToken)}`
            : "",
        },
      }
    );

    const data = await resultResponse.json();

    if (isTokenExpiredApiError(data)) {
      return tokenExpiredResponse();
    }

    if (!resultResponse.ok) {
      return NextResponse.json(
        {
          error: data?.error || "Failed to fetch scheduled scans",
        },
        { status: resultResponse.status }
      );
    }

    return NextResponse.json(data, { status: resultResponse.status });
  } catch (error: unknown) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}
