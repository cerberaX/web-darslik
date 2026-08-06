import { NextRequest } from "next/server";

export function requestIp(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export function hasTrustedOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!origin || !siteUrl) {
    return false;
  }
  try {
    return new URL(origin).origin === new URL(siteUrl).origin;
  } catch {
    return false;
  }
}

export function hasSafeJsonLength(request: NextRequest, limit = 16_384) {
  const length = request.headers.get("content-length");
  return !length || (Number.isSafeInteger(Number(length)) && Number(length) <= limit);
}
