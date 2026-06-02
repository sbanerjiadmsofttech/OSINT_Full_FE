import { getServerSession } from "next-auth/next";
import type { DefaultSession, NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { v4 as uuid } from "uuid";
import { cookies } from "next/headers";
import {
  parseBackendExpiryFromSetCookie,
  setBrowserCookie,
} from "./set_cookie";

// export { PUT, OPTIONS } from "next-auth";

// declare module "next-auth" {
//   interface JWT {
//     backendExp?: number; // seconds since epoch
//     userCookieExpires?: string; // ISO if you want to keep it too
//   }
// }

function toSeconds(dateIso: string) {
  return Math.floor(new Date(dateIso).getTime() / 1000);
}

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      googleId?: string;
      isVerified?: boolean;
      userType?: number;
      userCookieExpires?: string;
    };
    expires: string;
    error?: "SessionExpired";
  }

  interface User {
    id: string;
    googleId?: string;
    isVerified?: boolean;
    userCookieExpires?: string;
    userType?: number;
    backendExp?: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    email?: string;
    name?: string;
    googleId?: string;
    picture?: string;
    isVerified?: boolean;
    userCookieExpires?: string;
    backendExp?: number;
    error?: "SessionExpired";
  }
}

const AUTH_API = process.env.AUTH_API;

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        name: { label: "Name", type: "text" },
        isVerified: { label: "Is Verified", type: "boolean" },
        userType: { label: "User Type", type: "number" },
      },
      async authorize(credentials, _req) {
        if (!credentials?.name) {
          return null;
        }

        const accessToken = cookies().get("accessToken")?.value;
        const refreshToken = cookies().get("refreshToken")?.value;

        if (!accessToken) {
          throw new Error("Access token not found");
        }
        let expires: string | undefined = undefined;
        try {
          if (accessToken) {
            const payloadBase64 = accessToken.split(".")[1];
            if (payloadBase64) {
              const payloadJson = Buffer.from(payloadBase64, "base64").toString(
                "utf8",
              );
              const payload = JSON.parse(payloadJson);
              if (payload && typeof payload.exp === "number") {
                expires = new Date(payload.exp * 1000).toISOString();
              }
            }
          }
        } catch (err) {
          console.error("Failed to extract JWT expiry:", err);
          expires = undefined;
        }
        // const expiresMatch = accessToken?.match(/Expires=([^;]+)/i);
        // const expires = expiresMatch
        //   ? new Date(expiresMatch[1]).toISOString()
        //   : null;

        const isVerified =
          typeof credentials.isVerified === "string"
            ? credentials.isVerified === "true"
            : !!credentials.isVerified;

        const userType =
          typeof credentials.userType === "string"
            ? Number(credentials.userType)
            : credentials.userType;

        try {
          return {
            id: uuid(),
            name: credentials.name,
            isVerified: isVerified,
            userType: userType,
            userCookieExpires: expires,
          };
        } catch (error) {
          console.error("Auth error:", (error as Error).message);
          throw new Error((error as Error).message || "Internal server error");
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        try {
          const AUTH_API = process.env.AUTH_API || "http://localhost:4000";
          const payload = {
            provider: "Google",
            userToken: account?.access_token ?? "",
          };
          const socialAuthResponse = await fetch(AUTH_API + "/social-auth", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Origin: process.env.APP_URL || "http://localhost:3000",
            },
            body: JSON.stringify(payload),
            credentials: "include",
          });
          const data = await socialAuthResponse.json();
          if (!socialAuthResponse.ok) {
            throw new Error(
              data?.error || "Failed to login user via external API",
            );
          }
          const setCookie = socialAuthResponse.headers.get("set-cookie");
          if (setCookie) {
            setBrowserCookie(setCookie);
          }
          const backendExp = parseBackendExpiryFromSetCookie(setCookie ?? "");
          if (backendExp) {
            // stash both ISO (for session.expires) and seconds (for middleware)
            (user as any).userCookieExpires = new Date(
              (backendExp - 60) * 1000,
            ).toISOString(); // skew
            (user as any).backendExp = backendExp - 60;
          }

          user.isVerified = data?.isVerified;
          user.userType = data?.userType;
          // user.userType = data?.userType;

          // console.log("Google sign-in successful:", {
          //   email: user.email,
          //   name: user.name,
          //   googleId: profile?.sub,
          // });
          return true;
        } catch (error) {
          console.error("Google auth error:", error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user, account, profile, session, trigger }) {
      if (user) {
        token.id = user.id;
        token.email = user.email ?? undefined;
        token.name = user.name ?? undefined;
        token.picture = user.image ?? undefined;
        token.isVerified = user.isVerified;
        token.userType = user.userType;

        if (user?.userCookieExpires) {
          token.userCookieExpires = user.userCookieExpires;
          token.backendExp = toSeconds(user.userCookieExpires);
        }

        if ((user as any)?.backendExp) {
          token.backendExp = (user as any).backendExp;
          token.userCookieExpires = new Date(
            (user as any).backendExp * 1000,
          ).toISOString();
        }
      }

      if (trigger === "update" && session?.user) {
        token.isVerified = session.user.isVerified;
      }

      if (account?.provider === "google" && profile) {
        token.googleId = profile.sub;
        token.picture = (profile as { picture?: string }).picture;
      }

      if (
        typeof token.backendExp === "number" &&
        Math.floor(Date.now() / 1000) >= token.backendExp
      ) {
        token.error = "SessionExpired";
        token.userCookieExpires = new Date(
          Date.now() - 60 * 1000,
        ).toISOString();
      }

      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = (token.id as string) || (token.sub as string);
        session.user.name = (token.name as string) || session.user.name;
        session.user.email = (token.email as string) || session.user.email;
        session.user.isVerified = token.isVerified as boolean;
        session.user.userType = token.userType as number;
        if (token.userCookieExpires) {
          session.expires = token.userCookieExpires as string;
        }

        if (typeof token.backendExp === "number") {
          // Optional: keep both in sync even if client reads only session.expires
          session.expires = new Date(token.backendExp * 1000).toISOString();
        }

        // Add Google profile data to session
        if (token.googleId) {
          session.user.googleId = token.googleId as string;
        }
        if (token.picture) {
          session.user.image = token.picture as string;
        }
        if (token.isVerified !== undefined) {
          session.user.isVerified = token.isVerified as boolean;
        }
      }
      if (token.error) {
        session.error = token.error as "SessionExpired";
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
    newUser: "/signup",
    error: "/error",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export async function getSession() {
  return await getServerSession(authOptions);
}
