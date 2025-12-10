import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

export async function GET(request: Request) {
  try {
    const cookieHeader = request.headers.get("cookie") || "";
    const accessToken = (() => {
      const match = cookieHeader.match(/(?:^|;\s*)accessToken=([^;]+)/);
      return match ? decodeURIComponent(match[1]) : undefined;
    })();
    // Get sessionId from query parameters
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("sessionId");
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Cookie: accessToken
          ? `accessToken=${encodeURIComponent(accessToken)}`
          : "",
      },
    };
    // console.log(options);
    const resultResponse = await fetch(
      "http://49.50.99.89:8002/api/v1/emailSources" +
        "/getBreachesByEmail" +
        "?sessionId=" +
        sessionId,
      options
    );
    const data = await resultResponse.json();

    if (!resultResponse.ok) {
      return NextResponse.json(
        {
          error:
            data?.error ||
            "Failed to fetch breaches by email data via external API",
        },
        { status: resultResponse.status }
      );
    }

    // Forward any set-cookie headers from the API response to the frontend
    const response = NextResponse.json(data, { status: resultResponse.status });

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
