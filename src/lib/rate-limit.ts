type Entry = { count: number; resetAt: number };

const attempts = new Map<string, Entry>();

export function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  current.count += 1;
  return {
    allowed: current.count <= max,
    retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000)
  };
}
