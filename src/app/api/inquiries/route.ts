import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { encryptJson } from "@/lib/crypto";
import { query } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { hasSafeJsonLength, hasTrustedOrigin, requestIp } from "@/lib/request";

const inquirySchema = z.object({
  kind: z.enum(["contact", "appointment"]),
  locale: z.enum(["uz", "ru", "en"]),
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  phone: z.string().trim().max(32).optional().default(""),
  preferredTime: z.string().trim().max(64).optional().default(""),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional()
});

export async function POST(request: NextRequest) {
  if (!hasTrustedOrigin(request) || !hasSafeJsonLength(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const limit = rateLimit(`inquiry:${requestIp(request)}`, 5, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Please try again later." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please review the form fields." }, { status: 400 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const { website: _, ...payload } = parsed.data;
  try {
    await query(
      "INSERT INTO contact_messages (id, kind, encrypted_payload) VALUES ($1, $2, $3)",
      [randomUUID(), payload.kind, encryptJson(payload)]
    );
  } catch (error) {
    console.error("Inquiry storage failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "We could not receive your request." }, { status: 503 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
