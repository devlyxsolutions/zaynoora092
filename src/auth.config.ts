import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const path = nextUrl.pathname;

      if (path === '/admin/login') {
        if (isLoggedIn) {
          return Response.redirect(new URL('/dashboard', nextUrl));
        }
        return true;
      }

      const isAdminRoute = path.startsWith('/admin') || path.startsWith('/dashboard');

      if (isAdminRoute) {
        if (!isLoggedIn) {
          return false; // Redirect unauthenticated users to login page
        }

        const role = auth.user?.role || "EMPLOYEE";
        if (role === "EMPLOYEE") {
          const allowedPaths = ['/dashboard/products', '/dashboard/orders'];
          const isAllowed = path === '/dashboard' || allowedPaths.some(p => path.startsWith(p));
          if (!isAllowed) {
            return Response.redirect(new URL('/dashboard', nextUrl));
          }
        } else if (role === "ADMIN") {
          if (path.startsWith('/dashboard/users')) {
            return Response.redirect(new URL('/dashboard', nextUrl));
          }
        }
        return true;
      }

      return true;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id || token.sub) as string;
        session.user.role = token.role as string;
      }
      return session;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id as string;
        token.role = user.role;
      }
      return token;
    }
  },
  providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;
