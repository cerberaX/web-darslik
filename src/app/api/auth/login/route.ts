import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { loginInput, createSession, recordAudit, setSessionCookie } from "@/lib/auth";
import { query } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { hasSafeJsonLength, hasTrustedOrigin, requestIp } from "@/lib/request";

type UserRow = {
  id: string;
  email: string;
  password_hash: string;
  active: boolean;
  failed_attempts: number;
  locked_until: Date | null;
};

const genericError = () => NextResponse.json({ error: "Invalid email or password." }, { status: 401 });

export async function POST(request: NextRequest) {
  if (!hasTrustedOrigin(request) || !hasSafeJsonLength(request, 4096)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const ip = requestIp(request);
  const limit = rateLimit(`login:${ip}`, 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Please try again later." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = loginInput.safeParse(body);
  if (!parsed.success) return genericError();

  const users = await query<UserRow>(
    "SELECT id, email, password_hash, active, failed_attempts, locked_until FROM users WHERE email = $1 LIMIT 1",
    [parsed.data.email]
  );
  const user = users.rows[0];
  const locked = user?.locked_until && new Date(user.locked_until).getTime() > Date.now();
  const passwordMatches = user ? await bcrypt.compare(parsed.data.password, user.password_hash) : await bcrypt.compare(parsed.data.password, await bcrypt.hash("invalid-password", 12));
  if (!user || !user.active || locked || !passwordMatches) {
    if (user && !locked) {
      await query(
        `UPDATE users
         SET failed_attempts = CASE WHEN failed_attempts >= 4 THEN 0 ELSE failed_attempts + 1 END,
             locked_until = CASE WHEN failed_attempts >= 4 THEN NOW() + INTERVAL '15 minutes' ELSE locked_until END,
             updated_at = NOW()
         WHERE id = $1`,
        [user.id]
      );
      await recordAudit(user.id, "auth.login_failed", request, "user", user.id);
    }
    return genericError();
  }

  await query("UPDATE users SET failed_attempts = 0, locked_until = NULL, last_login_at = NOW(), updated_at = NOW() WHERE id = $1", [user.id]);
  const session = await createSession(user.id, ip, request.headers.get("user-agent"));
  await recordAudit(user.id, "auth.login_succeeded", request, "user", user.id);
  const response = NextResponse.json({ ok: true });
  setSessionCookie(response, session.token, session.csrfToken);
  return response;
}
