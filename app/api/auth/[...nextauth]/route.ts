import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import type { NextAuthOptions } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      googleId?: string;
    };
  }

  interface JWT {
    googleId?: string;
    picture?: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          // TODO: Replace with your external API call for authentication
          // Example:
          // const response = await fetch('YOUR_API_ENDPOINT/auth/login', {
          //   method: 'POST',
          //   headers: { 'Content-Type': 'application/json' },
          //   body: JSON.stringify({
          //     email: credentials.email,
          //     password: credentials.password
          //   })
          // })
          //
          // if (!response.ok) return null
          // const user = await response.json()
          //
          // return {
          //   id: user.id,
          //   email: user.email,
          //   name: user.name,
          //   image: user.image
          // }

          // For demo purposes, accept any email/password combination
          return {
            id: "1",
            email: credentials.email,
            name: credentials.name,
            isVerified: credentials.isVerified,
            image: null,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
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
          // TODO: Replace with your external API call for Google authentication
          // Example:
          // const response = await fetch('YOUR_API_ENDPOINT/auth/google', {
          //   method: 'POST',
          //   headers: { 'Content-Type': 'application/json' },
          //   body: JSON.stringify({
          //     email: user.email,
          //     name: user.name,
          //     image: user.image,
          //     googleId: profile?.sub
          //   })
          // })
          //
          // if (!response.ok) return false
          // const userData = await response.json()
          //
          // // Update user object with data from your API
          // user.id = userData.id
          // user.name = userData.name
          // user.image = userData.image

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
    async jwt({ token, user, account, profile }) {
      if (user) {
        token.id = user.id;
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
        session.user.id = token.id as string;

        // Add Google profile data to session
        if (token.googleId) {
          session.user.googleId = token.googleId as string;
        }
        if (token.picture) {
          session.user.image = token.picture as string;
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
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
