
import { z } from "zod";
import { enforceRateLimit } from "@/lib/security/rate-limit";

const requestSchema = z.object({
  query: z.string().trim().min(1).max(120),
});

export async function POST(request: Request) {
  // First: rate-limit the request.
  const blocked = await enforceRateLimit(request, "write");

  if (blocked) return blocked;

  // Second: reject oversized bodies.
  const declaredLength = Number(
    request.headers.get("content-length") ?? "0"
  );

  if (declaredLength > 16 * 1024) {
    return Response.json(
      { error: "Payload too large" },
      { status: 413 }
    );
  }

  // Third: parse and validate.
  let body: unknown;

  try {
    const raw = await request.text();

    if (new TextEncoder().encode(raw).byteLength > 16 * 1024) {
      return Response.json(
        { error: "Payload too large" },
        { status: 413 }
      );
    }

    body = JSON.parse(raw);
  } catch {
    return Response.json(
      { error: "Invalid JSON" },
      { status: 400 }
    );
  }

  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid request data" },
      { status: 400 }
    );
  }

  // Replace with your actual application logic.
  return Response.json({
    success: true,
    query: parsed.data.query,
  });
}
