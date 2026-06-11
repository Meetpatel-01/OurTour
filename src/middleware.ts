import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { config as appConfig } from "@/services/Config/config";

export function middleware(request: NextRequest) {
  // Simple middleware example using the config
  const response = NextResponse.next();
  response.headers.set("x-default-locale", appConfig.defaultLocale);
  return response;
}

export const config = {
  matcher: "/api/:path*",
};
