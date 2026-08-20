import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { IUser } from "./types";

const AuthRoutes = ["/login", "/register"];

const roleBasedPrivateRoutes: Record<string, RegExp[]> = {
  admin: [/^\/dashboard\/admin/],
  volunteer: [/^\/dashboard\/volunteer/],
  patient: [/^\/dashboard\/patient/],
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  // 1. If logged in and visiting /login or /register -> redirect to dashboard
  if (accessToken && AuthRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 2. Protect dashboard routes from unauthenticated access
  if (pathname.startsWith("/dashboard")) {
    if (!accessToken) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      const decodedData = jwtDecode<IUser>(accessToken);
      const role = decodedData?.role;

      if (pathname === "/dashboard") {
        // Handled by client redirect page
        return NextResponse.next();
      }

      if (role && roleBasedPrivateRoutes[role]) {
        const allowedPatterns = roleBasedPrivateRoutes[role];
        const isAllowed = allowedPatterns.some((pattern) => pattern.test(pathname));

        if (isAllowed) {
          return NextResponse.next();
        } else {
          // If trying to access another role's dashboard -> redirect to their own
          return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
        }
      }
    } catch {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/register", "/dashboard/:path*"],
};
