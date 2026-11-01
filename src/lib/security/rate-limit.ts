
import "server-only";

import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

type Bucket = "auth" | "write" | "read";

const redis = Redis.fromEnv();

const limiters = {
  auth: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "60 s"),
    prefix: "rpcden:rl:auth",
    analytics: false,
  }),

  write: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, "60 s"),
    prefix: "rpcden:rl:write",
    analytics: false,
  }),

  read: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(60, "60 s"),
    prefix: "rpcden:rl:read",
    analytics: false,
  }),
};

function getClientIp(request: Request): string | null {
  // On Vercel, use the platform-provided forwarding chain.
  const forwarded = request.headers.get("x-forwarded-for");

  const ip = forwarded
    ?.split(",")
    .at(-1)
    ?.trim();

  return ip || null;
}

export async function enforceRateLimit(
  request: Request,
  bucket: Bucket
): Promise<Response | null> {
  const ip = getClientIp(request);

  if (!ip) {
    return Response.json(
      { error: "Unable to identify request source" },
      { status: 503 }
    );
  }

  const pathname = new URL(request.url).pathname;
  const key = `${ip}:${pathname}`;

  try {
    const result = await limiters[bucket].limit(key);

    if (!result.success) {
      const retryAfter = Math.max(
        1,
        Math.ceil((result.reset - Date.now()) / 1000)
      );

      return Response.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
            "X-RateLimit-Limit": String(result.limit),
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    return null;
  } catch (error) {
    console.error("RPCDen rate-limit service error:", error);

    // Fail closed: do not silently bypass protection
    // when the rate-limit service is unavailable.
    return Response.json(
      { error: "Security service temporarily unavailable" },
      { status: 503 }
    );
  }
}
