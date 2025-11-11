// import { NextResponse } from "next/server";
// // import { cookies } from "next/headers";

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

//     const authResponse = await fetch(AUTH_API + "/login", {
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
//           error: data?.error || "Failed to login user via external API",
//         },
//         { status: authResponse.status }
//       );
//     }

//     // Forward any set-cookie headers from the API response to the frontend
//     const setCookie = authResponse.headers.get("set-cookie");
//     const response = NextResponse.json(data, { status: authResponse.status });

//     // if (setCookie) {
//     //   const cookieHeaders =
//     //     setCookie.match(/(?:^|, )[^;]+=[^;]+(?:;[^,]*)*/g) || [];
//     //   for (const cookieStr of cookieHeaders) {
//     //     const [pair, ...attributes] = cookieStr.split(";");
//     //     const [name, ...valueParts] = pair.split("=");
//     //     const value = valueParts.join("=");

//     //     if (name && typeof value !== "undefined") {
//     //       cookies().set(name.trim(), value.trim(), {
//     //         path: "/",
//     //       });
//     //     }
//     //   }
//     // }

//     if (setCookie) {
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

import { setBrowserCookie } from "@/lib/set_cookie";
import { NextResponse } from "next/server";
// import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    const AUTH_API = process.env.AUTH_API || "http://localhost:4000";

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

    const authResponse = await fetch(AUTH_API + "/login", {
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
          error: data?.error || "Failed to login user via external API",
        },
        { status: authResponse.status }
      );
    }

    const setCookie = authResponse.headers.get("set-cookie");
    const response = NextResponse.json(data, { status: authResponse.status });

    if (setCookie) {
      setBrowserCookie(setCookie);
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
