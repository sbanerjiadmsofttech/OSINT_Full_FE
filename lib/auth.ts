import { getServerSession } from "next-auth/next";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { v4 as uuid } from "uuid";
import { cookies } from "next/headers";
import { setBrowserCookie } from "./set_cookie";

// export { PUT, OPTIONS } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      googleId?: string;
      isVerified?: boolean;
    };
  }

  interface JWT {
    id?: string;
    email?: string;
    name?: string;
    googleId?: string;
    picture?: string;
    isVerified?: boolean;
  }
  interface User {
    isVerified?: boolean;
  }
}

const AUTH_API =
  process.env.NODE_ENV === "development"
    ? "http://localhost:4000"
    : process.env.AUTH_API;

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        name: { label: "Name", type: "text" },
        isVerified: { label: "Is Verified", type: "boolean" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        // throw new Error("Not implemented");

        try {
          // console.log("Credentials:", credentials);

          if (!AUTH_API) {
            throw new Error("AUTH_API is not configured");
          }

          const origin = process.env.APP_URL;
          if (!origin) {
            throw new Error("origin url is not set");
          }

          const authResponse = await fetch(origin + "/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json", Origin: origin },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          const data = await authResponse.json();
          if (!authResponse.ok) {
            throw new Error(
              data?.error || "Failed to login user via external API"
            );
          }

          const headerCookies = authResponse.headers.get("set-cookie");
          if (headerCookies) {
            setBrowserCookie(headerCookies);
          }
          // const cookiePairs =
          //   setCookie?.match(/(?:^|,\s*)([^=]+=[^;]+(?:;[^,]*)*)/g) || [];
          // const trueCookieStrings =
          //   setCookie
          //     ?.split(/,(?=\s*\w+=)/)
          //     .map((c) => c.trim())
          //     .filter(Boolean) || [];

          // for (const cookieStr of trueCookieStrings) {
          //   // Ignore cookies with names that look like dates (e.g. "29 Sep 2081 ...") by checking for space in the name
          //   const [cookiePair, ...attrParts] = cookieStr.split(";");
          //   const [name, ...valueParts] = cookiePair.trim().split("=");
          //   const value = valueParts.join("=");

          //   // Filter out pseudo-cookie name that are dates (contains space or ":")
          //   if (
          //     name &&
          //     value !== undefined &&
          //     !/\d{1,2} [A-Za-z]{3} \d{4}/.test(name) && // pattern like '29 Sep 2081'
          //     !/^\d{1,2}:\d{2}:\d{2}/.test(name)
          //   ) {
          //     // Always delete the existing cookie before setting the new one to ensure replacement
          //     cookies().delete(name.trim());
          //     cookies().set(name.trim(), value.trim(), {
          //       path: "/",
          //     });
          //   }
          // }

          // Ensure accessToken from API response is set if it exists
          // if (data.accessToken) {
          //   cookies().set("accessToken", data.accessToken, {
          //     path: "/",
          //     httpOnly: true,
          //     sameSite: "lax",
          //     // Optionally set secure based on NODE_ENV
          //   });
          // }
          return {
            id: uuid(),
            email: credentials.email,
            name: credentials.name,
            isVerified: data.isVerified,
            image: data.image,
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
          console.log("Google sign-in successful:", {
            user: user,
            account: account,
            profile: profile,
          });

          if (!AUTH_API) {
            throw new Error("AUTH_API is not configured");
          }

          const origin = process.env.APP_URL;
          if (!origin) {
            throw new Error("origin url is not set");
          }

          const authResponse = await fetch(AUTH_API + "/social-auth", {
            method: "POST",
            headers: { "Content-Type": "application/json", Origin: origin },
            body: JSON.stringify({
              provider: "Google",
              userToken: account?.access_token,
            }),
          });
          const data = await authResponse.json();
          if (!authResponse.ok) {
            throw new Error(
              data?.error || "Failed to login user via external API"
            );
          }
          const headerCookies = authResponse.headers.get("set-cookie");
          if (headerCookies) {
            setBrowserCookie(headerCookies);
          }
          // return {
          //   id: uuid(),
          //   email: profile?.email,
          //   name: profile?.name,
          //   isVerified: data.isVerified,
          //   image: profile?.picture,
          // };
          //
          // if (!response.ok) return false
          // const userData = await response.json()
          //
          user.isVerified = data?.isVerified;

          console.log("Google sign-in successful:", {
            email: user.email,
            name: user.name,
            googleId: profile?.sub,
          });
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
        token.email = user.email;
        token.name = user.name;
        token.picture = user.image;
        token.isVerified = user.isVerified;
      }
      if (trigger === "update" && session?.user) {
        token.isVerified = session.user.isVerified;
      }

      // Handle Google OAuth profile data
      if (account?.provider === "google" && profile) {
        token.googleId = profile.sub;
        token.picture = (profile as { picture?: string }).picture;
      }

      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = (token.id as string) || (token.sub as string);
        session.user.name = (token.name as string) || session.user.name;
        session.user.email = (token.email as string) || session.user.email;
        session.user.isVerified = token.isVerified as boolean;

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
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export async function getSession() {
  return await getServerSession(authOptions);
}
