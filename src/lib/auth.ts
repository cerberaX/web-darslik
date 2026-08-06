import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { hashesMatch, randomToken, sha256 } from "@/lib/crypto";
import { query } from "@/lib/db";
import { hasTrustedOrigin, requestIp } from "@/lib/request";

const SESSION_COOKIE = "cerbera_admin_session";
const CSRF_COOKIE = "cerbera_admin_csrf";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;
const SESSION_IDLE_MS = 30 * 60 * 1000;

export const loginInput = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(1).max(256)
});

type SessionRow = {
  id: string;
  user_id: string;
  csrf_hash: string;
  expires_at: Date;
  last_seen_at: Date;
  email: string;
  display_name: string;
  role: "owner" | "editor" | "analyst";
};

export type AdminSession = {
  id: string;
  userId: string;
  csrfToken: string;
  email: string;
  displayName: string;
  role: "owner" | "editor" | "analyst";
  csrfHash: string;
};

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS
  };
}

export function setSessionCookie(response: NextResponse, token: string, csrfToken: string) {
  response.cookies.set(SESSION_COOKIE, token, cookieOptions());
  response.cookies.set(CSRF_COOKIE, csrfToken, {
    ...cookieOptions(),
    httpOnly: false
  });
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, "", { ...cookieOptions(), maxAge: 0 });
  response.cookies.set(CSRF_COOKIE, "", { ...cookieOptions(), httpOnly: false, maxAge: 0 });
}

export async function createSession(userId: string, ip: string, userAgent: string | null) {
  const token = randomToken();
  const csrfToken = randomToken();
  await query(
    `INSERT INTO sessions (id, user_id, token_hash, csrf_hash, ip_hash, user_agent_hash, expires_at)
     VALUES ($1, $2, $3, $4, $5, $6, NOW() + INTERVAL '8 hours')`,
    [randomUUID(), userId, sha256(token), sha256(csrfToken), sha256(ip), userAgent ? sha256(userAgent) : null]
  );
  return { token, csrfToken };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const csrfToken = cookieStore.get(CSRF_COOKIE)?.value;
  if (!token || !csrfToken) {
    return null;
  }

  const result = await query<SessionRow>(
    `SELECT s.id, s.user_id, s.csrf_hash, s.expires_at, s.last_seen_at, u.email, u.display_name, u.role
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.revoked_at IS NULL AND s.expires_at > NOW() AND u.active = TRUE`,
    [sha256(token)]
  );
  const session = result.rows[0];
  if (
    !session ||
    !hashesMatch(session.csrf_hash, csrfToken) ||
    Date.now() - new Date(session.last_seen_at).getTime() > SESSION_IDLE_MS
  ) {
    if (session) {
      await query("UPDATE sessions SET revoked_at = NOW() WHERE id = $1", [session.id]);
    }
    return null;
  }

  await query("UPDATE sessions SET last_seen_at = NOW() WHERE id = $1", [session.id]);
  return {
    id: session.id,
    userId: session.user_id,
    csrfToken,
    email: session.email,
    displayName: session.display_name,
    role: session.role,
    csrfHash: session.csrf_hash
  };
}

export async function revokeSession(token: string) {
  await query("UPDATE sessions SET revoked_at = NOW() WHERE token_hash = $1 AND revoked_at IS NULL", [sha256(token)]);
}

export async function requireAdmin(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return { response: NextResponse.json({ error: "Unauthorized." }, { status: 401 }) };
  }
  if (!hasTrustedOrigin(request)) {
    return { response: NextResponse.json({ error: "Invalid request origin." }, { status: 403 }) };
  }
  const csrfToken = request.headers.get("x-csrf-token");
  if (!csrfToken || !hashesMatch(session.csrfHash, csrfToken)) {
    return { response: NextResponse.json({ error: "Invalid request token." }, { status: 403 }) };
  }
  return { session };
}

export async function recordAudit(
  userId: string | null,
  action: string,
  request: NextRequest,
  resourceType?: string,
  resourceId?: string
) {
  await query(
    `INSERT INTO audit_logs (id, actor_user_id, action, resource_type, resource_id, ip_hash)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [randomUUID(), userId, action, resourceType ?? null, resourceId ?? null, sha256(requestIp(request))]
  );
}

export function getSessionToken(request: NextRequest) {
  return request.cookies.get(SESSION_COOKIE)?.value;
}
