// import { NextResponse } from "next/server";
// import { encode } from "next-auth/jwt";
// import { cookies } from "next/headers";

// export async function POST(request: Request) {
//   try {
//     const payload = await request.json();

//     const AUTH_API = process.env.AUTH_API || "http://localhost:4000";

//     if (!AUTH_API) {
//       return NextResponse.json(
//         { error: "AUTH_API is not configured in environment variables." },
//         { status: 500 }
//       );
//     }
//     const origin = request.headers.get("origin");
//     if (!origin) {
//       return NextResponse.json(
//         { error: "Origin is not configured in request headers." },
//         { status: 400 }
//       );
//     }

//     const authResponse = await fetch(AUTH_API + "/signup", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Origin: origin, // add here domain from where we are sending this
//       },
//       body: JSON.stringify(payload),
//     });

//     const data = await authResponse.json();

//     if (!authResponse.ok) {
//       return NextResponse.json(
//         {
//           error: data?.error || "Failed to register user via external API",
//         },
//         { status: authResponse.status }
//       );
//     }

//     // Create a proper JWT token structure that includes user data
//     const tokenData = {
//       sub: data.id || data.userId || data._id || String(Date.now()), // User ID
//       name: payload.name,
//       email: payload.email,
//       picture: data.image || data.picture || null,
//       isVerified: data.isVerified || false,
//     };

//     const token = await encode({
//       secret: process.env.NEXTAUTH_SECRET!,
//       token: tokenData,
//     });

//     cookies().set("next-auth.session-token", token, {
//       httpOnly: true,
//       path: "/",
//       maxAge: 60 * 60 * 24 * 30, // 30 days
//       // secure: process.env.NODE_ENV === "production", to be reviewed
//       sameSite: "lax",
//     });
//     const setCookie = authResponse.headers.get("set-cookie");

//     const response = NextResponse.json(data, { status: authResponse.status });
//     if (setCookie) {
//       // If the API returns multiple Set-Cookie headers, split and append each one
//       const cookieHeaders = setCookie
//         .split(",")
//         .map((cookieStr) => cookieStr.trim());
//       for (const cookie of cookieHeaders) {
//         response.headers.append("Set-Cookie", cookie);
//       }
//     }

//     return response;
//   } catch (error: unknown) {
//     return NextResponse.json(
//       {
//         error: error instanceof Error ? error.message : "Internal server error",
//       },
//       { status: 500 }
//     );
//   }
// }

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
    const authResponse = await fetch(AUTH_API + "/signup", {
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
        { status: authResponse.status }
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
      { status: 500 }
    );
  }
}
