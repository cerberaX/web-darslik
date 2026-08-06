import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie, getSessionToken, recordAudit, requireAdmin, revokeSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const guard = await requireAdmin(request);
  if ("response" in guard) return guard.response;
  const token = getSessionToken(request);
  if (token) await revokeSession(token);
  await recordAudit(guard.session.userId, "auth.logout", request, "session", guard.session.id);
  const response = NextResponse.json({ ok: true });
  clearSessionCookie(response);
  return response;
}
