import { NextResponse } from "next/server";
import dns from "node:dns/promises";

const DOMAIN_REGEX = /^[a-zA-Z0-9-]{1,63}\.[a-zA-Z]{2,}$/;

const withTimeout = async <T>(promise: Promise<T>, ms: number): Promise<T> => {
  return await Promise.race([
    promise,
    new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error("Timed out")), ms);
    }),
  ]);
};

export async function POST(request: Request) {
  try {
    const { domain } = (await request.json()) as { domain?: string };
    const normalizedDomain = (domain ?? "").trim().toLowerCase();

    if (!DOMAIN_REGEX.test(normalizedDomain)) {
      return NextResponse.json(
        { isLive: false, reason: "Invalid domain format" },
        { status: 400 },
      );
    }

    // DNS resolution is a lightweight way to verify if host is resolvable.
    try {
      const records = await withTimeout(dns.resolveAny(normalizedDomain), 3000);
      if (Array.isArray(records) && records.length > 0) {
        return NextResponse.json({ isLive: true, reason: "DNS records found" });
      }
    } catch {
      // Continue with HTTP probes when DNS lookup does not provide a result.
    }

    const probeUrls = [
      `https://${normalizedDomain}`,
      `http://${normalizedDomain}`,
    ];

    for (const url of probeUrls) {
      try {
        const response = await withTimeout(
          fetch(url, {
            method: "HEAD",
            redirect: "follow",
            cache: "no-store",
          }),
          4000,
        );

        if (response.ok || response.status === 401 || response.status === 403) {
          return NextResponse.json({
            isLive: true,
            reason: "HTTP endpoint reachable",
          });
        }
      } catch {
        // Try next probe URL.
      }
    }

    return NextResponse.json({ isLive: false, reason: "Domain not reachable" });
  } catch (error) {
    return NextResponse.json(
      {
        isLive: false,
        reason:
          error instanceof Error
            ? error.message
            : "Unable to check domain status",
      },
      { status: 500 },
    );
  }
}
