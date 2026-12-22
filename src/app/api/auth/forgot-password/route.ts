import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIp, rateLimit, rateLimitedResponse } from "@/server/rate-limit";
import { requestPasswordReset } from "@/server/password-reset";

const Schema = z.object({
  email: z.string().email(),
});

export async function POST(req: Request) {
  const ipRl = rateLimit(`forgot-password:${clientIp(req)}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });
  if (!ipRl.ok) {
    const { body, init } = rateLimitedResponse(ipRl.retryAfterSec);
    return NextResponse.json(body, init);
  }

  const json = await req.json().catch(() => null);
  const parsed = Schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  try {
    await requestPasswordReset(parsed.data.email);
  } catch (err) {
    console.error("password reset email failed", err);
    return NextResponse.json({ error: "internal" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
