import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Country pages use lowercase URLs (/en-us/...). Old mixed-case URLs (/en-US/...) get a permanent 301 redirect.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const lower = pathname.toLowerCase()
  if (pathname === lower) return NextResponse.next()
  const url = request.nextUrl.clone()
  url.pathname = lower
  return NextResponse.redirect(url, 301)
}

export const config = {
  matcher: "/:locale/private-car-with-driver-delhi-india",
}
