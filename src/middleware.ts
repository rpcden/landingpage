
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const method = request.method.toUpperCase();

  // Reject unnecessary and dangerous HTTP methods.
  if (["TRACE", "TRACK", "CONNECT"].includes(method)) {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { Allow: "GET, POST, PUT, PATCH, DELETE, OPTIONS" },
    });
  }

  // General API request size limit: 1 MB.
  // Individual endpoints should enforce stricter limits too.
  const contentLength = Number(
    request.headers.get("content-length") ?? "0"
  );

  if (
    Number.isFinite(contentLength) &&
    contentLength > 1024 * 1024
  ) {
    return Response.json(
      { error: "Request too large" },
      { status: 413 }
    );
  }

  const response = NextResponse.next();

  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  return response;
}

export const config = {
  matcher: ["/api/:path*"],
};
