import assert from "node:assert/strict";
import test from "node:test";
import { decryptJson, encryptJson, hashesMatch, sha256 } from "../src/lib/crypto";
import { rateLimit } from "../src/lib/rate-limit";

process.env.DATA_ENCRYPTION_KEY = Buffer.alloc(32, 7).toString("base64");

test("encrypted contact payloads round-trip and do not expose plaintext", () => {
  const payload = { email: "client@example.com", message: "Confidential assessment request" };
  const encrypted = encryptJson(payload);
  assert.doesNotMatch(encrypted, /client@example\.com|Confidential/);
  assert.deepEqual(decryptJson<typeof payload>(encrypted), payload);
});

test("token comparisons require the matching SHA-256 value", () => {
  assert.equal(hashesMatch(sha256("correct-token"), "correct-token"), true);
  assert.equal(hashesMatch(sha256("correct-token"), "incorrect-token"), false);
});

test("rate limiter blocks attempts after its configured threshold", () => {
  const key = `test-${Date.now()}`;
  assert.equal(rateLimit(key, 2, 60_000).allowed, true);
  assert.equal(rateLimit(key, 2, 60_000).allowed, true);
  assert.equal(rateLimit(key, 2, 60_000).allowed, false);
});
