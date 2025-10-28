import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // Access token from the request
    const userToken = (req as any).nextauth.token;

    // Check if user is verified
    const isVerified = (userToken as { isVerified?: boolean })?.isVerified;

    // If user is authenticated but not verified, redirect to verify-email page
    // if (userToken && isVerified === false) {
    //   return NextResponse.redirect(new URL("/verify-email", req.url));
    // }

    // Allow the request to proceed
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/search/:path*", "/scanning/:path*"],
};
