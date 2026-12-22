import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIp, rateLimit, rateLimitedResponse } from "@/server/rate-limit";
import { resetPassword } from "@/server/password-reset";

const Schema = z.object({
  token: z.string().min(32).max(128),
  password: z.string().min(8).max(128),
});

export async function POST(req: Request) {
  const ipRl = rateLimit(`reset-password:${clientIp(req)}`, {
    limit: 8,
    windowMs: 15 * 60 * 1000,
  });
  if (!ipRl.ok) {
    const { body, init } = rateLimitedResponse(ipRl.retryAfterSec);
    return NextResponse.json(body, init);
  }

  const json = await req.json().catch(() => null);
  const parsed = Schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const ok = await resetPassword(parsed.data.token, parsed.data.password);
  if (!ok) {
    return NextResponse.json(
      { error: "expired_or_missing", message: "El enlace venció o no es válido. Pedí uno nuevo." },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true });
}
