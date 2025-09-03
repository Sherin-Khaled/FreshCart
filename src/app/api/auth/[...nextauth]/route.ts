import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { decodeToken } from "@/lib/auth";

// A type for the user object we return from authorize
type AuthUser = {
  id: string;
  name?: string | null;
  email?: string | null;
  accessToken: string;
};

// Type guard so we don't use `any`
function hasAccessToken(u: unknown): u is { accessToken: string } {
  return !!u && typeof (u as { accessToken?: unknown }).accessToken === "string";
}

const handler = NextAuth({
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: { email: {}, password: {} },
      async authorize(creds): Promise<AuthUser | null> {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/auth/signin`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: creds?.email, password: creds?.password }),
        });

        if (!res.ok) return null;

        const data = (await res.json()) ;
        const token: string | undefined = data?.token;
        if (!token) return null;

        const d = decodeToken(token);
        return {
          id: d?.id || "unknown",
          name: data.user?.name,
          email: data.user?.email,
          accessToken: token,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      // On sign-in, copy accessToken from user -> JWT
      if (hasAccessToken(user)) token.accessToken = user.accessToken;
      return token;
    },
    async session({ session, token }) {
      // Thanks to the type augmentation, these lines are now typed
      session.accessToken = token.accessToken as string | undefined;

      const dt = decodeToken(token.accessToken as string | undefined);
      if (dt) session.user = { ...session.user, id: dt.id };

      return session;
    },
  },
  pages: { signIn: "/signin" },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
