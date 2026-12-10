import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { SESSION_COOKIE_NAME, verifySessionToken } from "./lib/session";

const handleI18nRouting = createMiddleware(routing);

const NOINDEX_HEADER = "noindex, nofollow, noarchive";

function getPortalSlug(): string | null {
  const raw = process.env.ADMIN_PORTAL_SLUG?.trim().replace(/^\/+|\/+$/g, "");
  return raw ? raw : null;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const portalSlug = getPortalSlug();

  if (
    portalSlug &&
    (pathname === `/${portalSlug}` || pathname === `/${portalSlug}/`)
  ) {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = token ? await verifySessionToken(token) : null;

    if (session) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }

    const response = NextResponse.rewrite(new URL("/admin/login", request.url));
    response.headers.set("X-Robots-Tag", NOINDEX_HEADER);
    return response;
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = token ? await verifySessionToken(token) : null;

    if (pathname === "/admin/login" || !session) {
      return new NextResponse("Not Found", {
        status: 404,
        headers: { "X-Robots-Tag": NOINDEX_HEADER },
      });
    }

    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", NOINDEX_HEADER);
    return response;
  }

  return handleI18nRouting(request);
}

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|images|uploads|opengraph-image|twitter-image|.*\\..*).*)",
    "/admin/:path*",
  ],
};
