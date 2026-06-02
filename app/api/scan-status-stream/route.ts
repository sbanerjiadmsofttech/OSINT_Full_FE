import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const statusIndicators = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
};

function getAccessTokenFromCookie(cookieHeader: string) {
  const match = cookieHeader.match(/(?:^|;\s*)accessToken=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : undefined;
}

async function fetchScanStatus(sessionId: string, accessToken?: string) {
  const resultResponse = await fetch(`${process.env.DATA_API}/getScanStatus`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: accessToken
        ? `accessToken=${encodeURIComponent(accessToken)}`
        : "",
    },
    body: JSON.stringify({ sessionId }),
    cache: "no-store",
  });

  const data = await resultResponse.json();

  if (!resultResponse.ok) {
    throw new Error(data?.error || "Failed to get scan status");
  }

  return data;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("sessionId");

  if (!sessionId) {
    return new Response("sessionId is required", {
      status: 400,
    });
  }

  const cookieHeader = request.headers.get("cookie") || "";
  const accessToken = getAccessTokenFromCookie(cookieHeader);

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      let isClosed = false;
      let intervalId: NodeJS.Timeout | undefined;

      const sendEvent = (data: unknown) => {
        if (isClosed) return;

        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      };

      const closeStream = () => {
        if (isClosed) return;

        isClosed = true;

        if (intervalId) {
          clearInterval(intervalId);
        }

        try {
          controller.close();
        } catch {
          // stream already closed
        }
      };

      const sendScanStatus = async () => {
        try {
          const data = await fetchScanStatus(sessionId, accessToken);

          sendEvent(data);

          if (
            data?.status === statusIndicators.COMPLETED ||
            data?.status === statusIndicators.FAILED
          ) {
            closeStream();
          }
        } catch (error) {
          sendEvent({
            status: statusIndicators.FAILED,
            error:
              error instanceof Error
                ? error.message
                : "Failed to get scan status",
          });

          closeStream();
        }
      };

      await sendScanStatus();

      if (!isClosed) {
        intervalId = setInterval(sendScanStatus, 5000);
      }

      request.signal.addEventListener("abort", () => {
        closeStream();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
