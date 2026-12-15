import { NextResponse, type NextRequest } from "next/server";
import { locales } from "@/lib/i18n";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (
    pathname.startsWith("/admin") || pathname.startsWith("/api") ||
    pathname.startsWith("/app-icon") || pathname.startsWith("/manifest") ||
    pathname.includes(".") ||
    locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))
  ) return NextResponse.next();

  const saved = req.cookies.get("locale")?.value;
  const locale = saved === "ps" ? "ps" : "en";
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
